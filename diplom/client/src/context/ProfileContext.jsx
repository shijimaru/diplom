import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const { user } = useAuth();

  const [bookingsActive, setBookingsActive] = useState([]);
  const [bookingsArchive, setBookingsArchive] = useState([]);
  const [loading, setLoading] = useState(false);

  // Следим за состоянием пользователя в AuthContext
  useEffect(() => {
    if (user?.id) {
      loadProfile();
    } else {
      setBookingsActive([]);
      setBookingsArchive([]);
      setLoading(false);
    }
  }, [user]);

  const loadProfile = async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/api/bookings/user/${user.id}`
      );

      const bookings = response.data || [];

      const activeStatuses = [
        'Ожидает оплаты',
        'Оплачено'
      ];

      // Фильтрация активных бронирований с безопасным маппингом полей Sequelize
      const active = bookings
        .filter((booking) =>
          activeStatuses.includes(booking.status)
        )
        .map((booking) => ({
          id: booking.id,
          date: booking.date,
          time: booking.time,
          status: booking.status,
          price: booking.Service?.price || 0,
          serviceName: booking.Service?.name || 'Услуга',
          specialistName: booking.Specialist?.name || 'Специалист'
        }));

      // Фильтрация архивных бронирований
      const archive = bookings
        .filter((booking) =>
          ['Завершен', 'Отменен'].includes(booking.status)
        )
        .map((booking) => ({
          id: booking.id,
          date: booking.date,
          time: booking.time,
          status: booking.status,
          price: booking.Service?.price || 0,
          serviceName: booking.Service?.name || 'Услуга',
          specialistName: booking.Specialist?.name || 'Специалист'
        }));

      setBookingsActive(active);
      setBookingsArchive(archive);
    } catch (error) {
      console.error('Ошибка загрузки профиля:', error);
      // Страховка интерфейса: если сервер выдал 404 или упал, очищаем списки
      setBookingsActive([]);
      setBookingsArchive([]);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingId) => {
    try {
      // Важно: на бэкенде должен быть обработчик PATCH или POST запроса для смены статуса
      await axios.patch(
        `http://localhost:5000/api/bookings/${bookingId}`,
        {
          status: 'Отменен'
        }
      );

      // Перезагружаем профиль для обновления списков на фронтенде
      await loadProfile();
    } catch (error) {
      console.error('Ошибка отмены записи:', error);
      alert('Не удалось отменить запись. Попробуйте позже.');
    }
  };

  return (
    <ProfileContext.Provider
      value={{
        loading,
        bookingsActive,
        bookingsArchive,
        cancelBooking,
        reloadProfile: loadProfile
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error(
      'useProfile должен использоваться внутри ProfileProvider'
    );
  }

  return context;
}
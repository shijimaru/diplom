import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Создаем контекст
const BookingContext = createContext(null);

// Начальное пустое состояние для бронирования
const initialBookingState = {
  service: null,
  specialist: null,
  date: '',
  time: '',
  clientData: {
  name: '',
  phone: '',
  userId: null
}
};

// 2. Создаем Провайдер компонент
export function BookingProvider({ children }) {
  // Инициализируем состояние. Пытаемся считать данные из localStorage, 
  // чтобы при случайном обновлении страницы (F5) пользователь не терял шаги записи.
  const [currentBooking, setCurrentBooking] = useState(() => {
    const saved = localStorage.getItem('youmi_current_booking');
    return saved ? JSON.parse(saved) : initialBookingState;
  });

  // Синхронизируем состояние с localStorage при каждом его изменении
  useEffect(() => {
    localStorage.setItem('youmi_current_booking', JSON.stringify(currentBooking));
  }, [currentBooking]);

  // Функция для обновления конкретных полей бронирования (услуга, дата, телефон и т.д.)
  const updateBookingFields = (fields) => {
    setCurrentBooking((prev) => ({
      ...prev,
      ...fields,
      // Глубокое слияние для данных клиента, если они переданы
      clientData: fields.clientData 
        ? { ...prev.clientData, ...fields.clientData } 
        : prev.clientData
    }));
  };

  // Функция полного сброса (вызывается после успешной оплаты)
  const clearCurrentBooking = () => {
    setCurrentBooking(initialBookingState);
    localStorage.removeItem('youmi_current_booking');
  };

  return (
    <BookingContext.Provider value={{ currentBooking, updateBookingFields, clearCurrentBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

// 3. Кастомный хук для использования в компонентах шагов записи и оплаты
export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking должен использоваться внутри BookingProvider');
  }
  return context;
}
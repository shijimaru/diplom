import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext'; // Импортируем контекст бронирования

export default function ServiceCard({ service, badge }) {
  const navigate = useNavigate();
  const { updateBookingFields } = useBooking();

  const handleBookingClick = () => {
    // Блокируем запись, если данные карточки являются заглушкой (mock)
    if (String(service.id).startsWith('mock_')) {
      alert('Данная демонстрационная услуга сейчас недоступна для записи.');
      return;
    }

    // Сохраняем полную информацию об услуге в контекст бронирования
    updateBookingFields({
      service: {
        id: service.id,
        name: service.name,
        price: service.price
      }
    });

    // Переходим на страницу мастера бронирования (согласно App.jsx путь /booking)
    navigate('/booking');
  };

  return (
    <div className="relative bg-[#eef4ff] rounded-3xl shadow-lg p-4 pb-16">
      
      {/* Декоративный бейдж (если передается сверху из каталога) */}
      {badge && (
        <span className="absolute -top-3 left-6 z-10 bg-[#7873BE] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {badge}
        </span>
      )}

      {/* Изображение */}
      <div className="overflow-hidden rounded-2xl">
        <img
          src={service.image || "https://ktonanovenkogo.ru/image/uslugi-chto-suchoe.jpg"}
          alt={service.name}
          className="w-full h-45 object-cover"
        />
      </div>

      {/* Контент */}
      <div className="mt-4">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-medium text-black">
            {service.name}
          </h3>

          {/* Рейтинг (Звезды) */}
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <img
                key={star}
                src={
                  star <= (service.rating || 5)
                    ? "/src/assets/images/star.svg"
                    : "/src/assets/images/star_empty.svg"
                }
                alt="star"
                className="w-4 h-4"
              />
            ))}
          </div>
        </div>

        <p className="mt-4 text-[#8c87d9] text-xl font-semibold">
          {service.price} РУБ
        </p>

        <div className="mt-3 border-b border-dotted border-gray-300"></div>
      </div>

      {/* Кнопка записи с абсолютным позиционированием */}
      <div className="absolute left-1/2 -bottom-5 -translate-x-1/2 w-max">
        <button
          onClick={handleBookingClick}
          className="
            bg-[#7873BE]
            hover:bg-[#6d68b3]
            text-white
            font-semibold
            text-xl
            px-10
            py-3
            rounded-2xl
            transition
            cursor-pointer
            shadow-md
          "
        >
          Записаться
        </button>
      </div>

    </div>
  );
}
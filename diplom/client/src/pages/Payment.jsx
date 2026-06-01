import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

export default function Payment() {
  const { currentBooking, clearCurrentBooking } = useBooking();
  const location = useLocation();
  const navigate = useNavigate();
  const [isPaying, setIsPaying] = useState(false);

  // Получаем id бронирования, переданный через navigate
  const bookingId = location.state?.bookingId;

  // Безопасная проверка: если в контексте нет даже выбранной услуги, значит зашли в обход визарда
  if (!currentBooking || !currentBooking.service) {
    return (
      <div className="max-w-md mx-auto my-20 text-center p-6 bg-white rounded-3xl border">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Данные бронирования не найдены</h2>
        <p className="text-sm text-gray-400 mb-6">Возможно, вы обновили страницу или не завершили запись.</p>
        <button onClick={() => navigate('/')} className="bg-[#7065C3] text-white px-6 py-3 rounded-xl text-sm font-medium">
          Начать сначала
        </button>
      </div>
    );
  }

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!bookingId) {
      alert('Критическая ошибка: отсутствует ID бронирования для оплаты.');
      return;
    }

    setIsPaying(true);
    try {
      // Отправляем запрос на эндпоинт оплаты вашего бэкенда
      const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.ok) {
        alert('Запись успешно оплачена!');
        clearCurrentBooking(); // Очищаем кэш визарда СТРОГО ПОСЛЕ успешной оплаты
        navigate('/'); // Возвращаем на главную или в профиль
      } else {
        const err = await response.json();
        alert(`Ошибка при оплате: ${err.error || 'Что-то пошло не так'}`);
      }
    } catch (error) {
      console.error(error);
      alert('Ошибка соединения с сервером при проведении транзакции');
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto my-12 px-4">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50">
        <h2 className="text-xl font-bold text-gray-800 text-center mb-6">Оплата бронирования</h2>
        
        {/* Чек с деталями заказа */}
        <div className="bg-[#F8F9FE] rounded-2xl p-4 mb-6 text-sm text-gray-600 space-y-2">
          <div className="flex justify-between">
            <span>Услуга:</span>
            <span className="font-semibold text-gray-800">{currentBooking.service.name}</span>
          </div>
          <div className="flex justify-between">
            <span>Мастер:</span>
            <span className="font-semibold text-gray-800">{currentBooking.specialist?.name || 'Любой мастер'}</span>
          </div>
          <div className="flex justify-between">
            <span>Дата и время:</span>
            <span className="font-semibold text-gray-800">{currentBooking.date} в {currentBooking.time}</span>
          </div>
          <hr className="border-gray-200 my-2" />
          <div className="flex justify-between text-base font-bold text-[#7065C3]">
            <span>К оплате:</span>
            <span>{currentBooking.service.price} ₽</span>
          </div>
        </div>

        {/* Имитация платежной формы */}
        <form onSubmit={handlePaymentSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Номер карты</label>
            <input 
              type="text" 
              required 
              placeholder="4276 4500 0000 0000"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#7065C3]" 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Срок действия</label>
              <input 
                type="text" 
                required 
                placeholder="MM/YY" 
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#7065C3]" 
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">CVC/CVV</label>
              <input 
                type="password" 
                required 
                maxLength="3" 
                placeholder="***" 
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#7065C3]" 
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isPaying}
            className="w-full mt-6 bg-[#7065C3] text-white py-3 rounded-xl font-medium text-sm hover:bg-[#5f54b3] transition-all disabled:opacity-50"
          >
            {isPaying ? 'Обработка платежа...' : `Оплатить ${currentBooking.service.price} ₽`}
          </button>
        </form>
      </div>
    </div>
  );
}
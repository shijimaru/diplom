import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCatalog } from '../context/CatalogContext';
import { useBooking } from '../context/BookingContext';

import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

export default function BookingWizard() {
  const navigate = useNavigate();
  const { specialists, loading } = useCatalog();
  const { currentBooking, updateBookingFields } = useBooking();
  const { date, time, clientData, specialist, service } = currentBooking;

  const [wizardStep, setWizardStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [showCalendar, setShowCalendar] = useState(false);
  const [timePreference, setTimePreference] = useState('any');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = ['12:00', '13:00', '15:00', '16:00', '17:00', '18:00', '20:00'];

  const handlePhoneMask = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    if (value.length > 0) {
      formatted = '+7';
      if (value.length > 1) formatted += ` (${value.substring(1, 4)}`;
      if (value.length >= 5) formatted += `) ${value.substring(4, 7)}`;
      if (value.length >= 8) formatted += `-${value.substring(7, 9)}`;
      if (value.length >= 10) formatted += `-${value.substring(9, 11)}`;
    }
    updateBookingFields({
      clientData: { ...clientData, phone: formatted }
    });
  };

  const markStepCompleted = (step) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps((prev) => [...prev, step]);
    }
  };

  const handleNextStep = async () => {
    if (wizardStep === 1) {
      if (!date || !time) {
        alert('Выберите дату и время');
        return;
      }
      markStepCompleted(1);
      setWizardStep(2);
      return;
    }

    if (wizardStep === 2) {
      const name = clientData?.name?.trim() || '';
      const phone = clientData?.phone?.trim() || '';
      const email = clientData?.email?.trim() || '';

      if (!name || !phone || !email) {
        alert('Заполните обязательные поля: Имя, Телефон и Email');
        return;
      }

      setIsSubmitting(true);
      try {
        const response = await fetch('http://localhost:5000/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, phone, email })
        });

        let userId = null;

        if (response.ok) {
          const user = await response.json();
          userId = user.id;
        } else {
          const errData = await response.json();
          
          // ЕСЛИ ЮЗЕР СУЩЕСТВУЕТ - НЕ ПАДАЕМ, А АВТОРИЗУЕМ
          if (errData.error === 'Пользователь с таким номером уже существует') {
            const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ phone, code: '1234' })
            });

            if (loginResponse.ok) {
              const existingUser = await loginResponse.json();
              userId = existingUser.id;
            } else {
              alert('Не удалось авторизовать профиль');
              setIsSubmitting(false);
              return;
            }
          } else {
            alert(`Ошибка валидации данных: ${errData.error}`);
            setIsSubmitting(false);
            return;
          }
        }

        updateBookingFields({
          clientData: { name, phone, email, userId }
        });

        markStepCompleted(2);
        setWizardStep(3);
      } catch (error) {
        console.error(error);
        alert('Сбой сети при отправке данных формы');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }
  };

  const handleFinalBooking = async (selectedMaster) => {
    if (!selectedMaster?.id) {
      alert('Специалист не выбран');
      return;
    }

    if (!clientData?.userId) {
      alert('Внутренняя ошибка сессии: ID клиента отсутствует. Вернитесь на Шаг 2.');
      return;
    }

    const targetServiceId = service?.id || 1;

    const bookingPayload = {
      userId: Number(clientData.userId),
      serviceId: Number(targetServiceId),
      specialistId: Number(selectedMaster.id),
      date: date,
      time: time,
      clientName: clientData.name,
      clientPhone: clientData.phone
    };

    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload)
      });

      if (response.ok) {
        const booking = await response.json();
        // Переходим на страницу оплаты, не очищая стейт раньше времени
        navigate('/payment', { state: { bookingId: booking.id } });
      } else {
        const errData = await response.json();
        alert(`Ошибка при формировании заказа: ${errData.error}`);
      }
    } catch (error) {
      console.error(error);
      alert('Сбой сети при создании записи');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="text-center py-20">Загрузка...</div>;

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 py-8">
      <div className="flex justify-center items-center gap-4 mb-12 flex-wrap">
        {[
          { id: 1, title: 'Сеанс' },
          { id: 2, title: 'Данные' },
          { id: 3, title: 'Выбор специалиста' }
        ].map((step) => (
          <button
            key={step.id}
            onClick={() => setWizardStep(step.id)}
            className={`px-8 py-3 rounded-full font-medium transition-all ${
              wizardStep === step.id || completedSteps.includes(step.id)
                ? 'bg-[#7065C3] text-white'
                : 'bg-[#D3D1EC] text-[#7065C3]'
            }`}
          >
            {step.title}
          </button>
        ))}
      </div>

      {wizardStep === 1 && (
        <div className="max-w-md mx-auto">
          <div className="mb-6">
            <h3 className="text-gray-700 font-medium mb-3 text-sm">Предпочтения по времени</h3>
            <div className="space-y-2 text-sm text-gray-600">
              {['any', 'soon', 'specific'].map((pref) => (
                <label key={pref} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={timePreference === pref}
                    onChange={() => setTimePreference(pref)}
                    className="rounded text-[#7065C3] focus:ring-[#7065C3]"
                  />
                  <span>{pref === 'any' ? 'Любое' : pref === 'soon' ? 'Ближайшее время' : 'Конкретное время'}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-[#F8F9FE] rounded-2xl p-4">
            <h4 className="text-center font-semibold text-gray-700 text-sm mb-4">Выберите дату и время</h4>
            <div className="bg-white rounded-2xl p-2 mb-4">
              <Calendar
                value={date ? new Date(date) : new Date()}
                onChange={(val) => updateBookingFields({ date: val.toISOString().split('T')[0] })}
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => updateBookingFields({ time: slot })}
                  className={`py-2 text-xs font-medium rounded-lg border transition-all ${
                    time === slot ? 'bg-[#7065C3] text-white border-[#7065C3]' : 'bg-white text-gray-600 border-gray-200'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
          <button onClick={handleNextStep} className="w-full mt-6 bg-[#7065C3] text-white py-3 rounded-xl font-medium shadow-sm">
            Далее
          </button>
        </div>
      )}

      {wizardStep === 2 && (
        <div className="max-w-md mx-auto bg-white rounded-3xl p-6 shadow-sm border">
          <h3 className="text-center font-semibold text-gray-800 mb-1">Расскажите о себе</h3>
          <p className="text-center text-xs text-gray-400 mb-6">Данные привязываются к вашему аккаунту</p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Имя</label>
              <input
                type="text"
                value={clientData?.name || ''}
                onChange={(e) => updateBookingFields({ clientData: { ...clientData, name: e.target.value } })}
                className="w-full border rounded-xl p-3 text-sm focus:border-[#7065C3] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Номер телефона</label>
              <input
                type="tel"
                placeholder="+7 (___) ___-__-__"
                value={clientData?.phone || ''}
                onChange={handlePhoneMask}
                className="w-full border rounded-xl p-3 text-sm focus:border-[#7065C3] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Электронная почта</label>
              <input
                type="email"
                value={clientData?.email || ''}
                onChange={(e) => updateBookingFields({ clientData: { ...clientData, email: e.target.value } })}
                className="w-full border rounded-xl p-3 text-sm focus:border-[#7065C3] outline-none"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button onClick={() => setWizardStep(1)} disabled={isSubmitting} className="flex-1 border py-3 rounded-xl text-sm font-medium">
              Назад
            </button>
            <button onClick={handleNextStep} disabled={isSubmitting} className="flex-1 bg-[#7065C3] text-white py-3 rounded-xl text-sm font-medium">
              {isSubmitting ? 'Проверка...' : 'Далее'}
            </button>
          </div>
        </div>
      )}

      {wizardStep === 3 && (
        <div className="max-w-4xl mx-auto">
          <Swiper modules={[Navigation]} navigation spaceBetween={20} slidesPerView={Math.min(specialists.length, 4)}>
            {specialists.map((master) => (
              <SwiperSlide key={master.id}>
                <div onClick={() => updateBookingFields({ specialist: master })} className="cursor-pointer flex justify-center py-2">
                  <img
                    src={master.avatar}
                    alt={master.name}
                    className={`w-20 h-20 rounded-full object-cover border-4 transition-all ${
                      specialist?.id === master.id ? 'border-[#7065C3] scale-105' : 'border-transparent'
                    }`}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {specialists.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8 items-start bg-white rounded-3xl p-8 shadow-sm border mt-6">
              <div className="flex flex-col items-center text-center p-4">
                <img src={specialist?.avatar || specialists[0].avatar} alt={specialist?.name || specialists[0].name} className="w-40 h-40 rounded-full object-cover mb-4" />
                <h3 className="text-xl font-bold text-gray-800">{specialist?.name || specialists[0].name}</h3>
                <p className="text-sm text-gray-400 mb-4">{specialist?.experience || specialists[0].experience}</p>
                <button onClick={() => setShowCalendar(true)} className="w-full mt-6 bg-[#7065C3] text-white py-3 rounded-xl font-medium text-sm">
                  Выбрать время сеанса
                </button>
              </div>

              {showCalendar && (
                <div className="bg-[#F8F9FE] rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-700 text-sm mb-4 text-center">Уточнение времени</h4>
                  <div className="bg-white rounded-2xl p-2 mb-4">
                    <Calendar value={date ? new Date(date) : new Date()} onChange={(val) => updateBookingFields({ date: val.toISOString().split('T')[0] })} />
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => updateBookingFields({ time: slot })}
                        className={`py-2 text-xs rounded-lg border ${time === slot ? 'bg-[#7065C3] text-white' : 'bg-white text-gray-600'}`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => handleFinalBooking(specialist || specialists[0])} disabled={isSubmitting} className="w-full mt-6 bg-[#7065C3] text-white py-3 rounded-xl font-medium text-sm">
                    {isSubmitting ? 'Сохранение...' : 'Закрепить время сеанса'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCatalog } from '../context/CatalogContext'; 
import { useBooking } from '../context/BookingContext'; // Подключаем контекст бронирования
import ServiceCard from '../components/ServiceCard';

export default function Services() {
  const { services, loading } = useCatalog();
  const { updateBookingFields } = useBooking();
  const navigate = useNavigate();

  // Заглушка, если база пустая. 
  const items = services.length > 0
    ? services
    : Array(9).fill(null).map((_, i) => ({ id: `mock_${i}`, name: 'Услуга категории', price: 1000, duration: 60 }));

  const getBadgeType = (index) => {
    if (index === 0) return 'Новинка';
    if (index === 2) return 'Популярный';
    return null;
  };

  // Централизованный обработчик клика по карточке
  const handleServiceSelect = (selectedService) => {
    if (String(selectedService.id).startsWith('mock_')) {
      alert('Вы не можете записаться на демонстрационную услугу');
      return;
    }

    // Сохраняем услугу в локальное хранилище контекста бронирования
    updateBookingFields({
      service: {
        id: selectedService.id,
        name: selectedService.name,
        price: selectedService.price
      }
    });

    // Уходим на визард
    navigate('/wizard');
  };

  return (
    <div className="space-y-16">
      {/* Шапка каталога */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-10 py-10">
        <h1 className="max-w-xl -mt-30 text-4xl font-black text-[#7873BE] leading-tight">
          Выберите услуги, которые вы хотите получить.
        </h1>

        <img
          src="/src/assets/images/services_first.svg"
          alt="Услуги"
          className="w-96 h-auto"
        />
      </section>

      {/* Сетка каталога услуг */}
      <section className="space-y-8">
        <h2 className="text-2xl font-extrabold text-indigo-950 text-center">Услуги</h2>

        {loading ? (
          <div className="text-center text-gray-400 text-sm">Сборка каталога...</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-20">
            {items.map((service, index) => (
              <ServiceCard
                key={service.id} 
                service={service}
                badge={getBadgeType(index)}
                // Если ваш ServiceCard принимает пропс клика, используйте строку ниже:
                onSelect={() => handleServiceSelect(service)} 
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
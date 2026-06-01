import React from 'react';
import { Link } from 'react-router-dom';
import { useCatalog } from '../context/CatalogContext'; // Подключаем контекст вместо Redux
import ServiceCard from '../components/ServiceCard';

export default function Home() {
  // Извлекаем данные, состояние загрузки и возможную ошибку напрямую из контекста
  const { services, loading, error } = useCatalog();

  // Берем первые 3 услуги из БД. Если данных нет или они еще грузятся, используем безопасный пустой массив
  const popularServices = services && services.length > 0 ? services.slice(0, 3) : [];

  return (
    <div className="space-y-24">
      {/* Главный баннер (УТП) */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-12 pt-4">
        <div className="flex-1 space-y-6 max-w-lg">
          <h1 className="text-4xl md:text-5xl font-black text-indigo-400 leading-tight">
            Попробуй сегодня
          </h1>
          <p className="text-4xl text-gray-600 font-medium leading-relaxed">
            Идеальная <br /> возможность для <br /> записи
          </p>
          <div className="relative inline-block">
            {/* Подложка */}
            <div className="absolute top-3 left-3 w-full h-full bg-blue-200 rounded-2xl"></div>

            {/* Кнопка */}
            <Link
              to="/services"
              className=" relative flex items-center justify-center w-75 h-13.5 bg-[#7873BE] hover:bg-[#6d68b3] text-white font-semibold text-xl rounded-2xl transition-colors"
            >
              Услуги
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center relative">
          <img src="/src/assets/images/home_first.svg" alt="Главная иллюстрация" />
        </div>
      </section>

      {/* Популярные услуги */}
      <section className="space-y-8">
        <h2 className="text-4xl font-black text-indigo-400 text-center">
          Популярные услуги на нашей платформе.
        </h2>

        {loading ? (
          <div className="text-center py-12 text-gray-400 font-medium">Синхронизация данных...</div>
        ) : error ? (
          <div className="text-center py-12 text-red-400 font-medium">Ошибка загрузки: {error}</div>
        ) : popularServices.length === 0 ? (
          <div className="text-center py-12 text-gray-400 font-medium">Нет доступных услуг в базе данных</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularServices.map((service, index) => (
              <ServiceCard
                key={service.id || service._id || index} // Поддерживаем как id (Sequelize), так и _id (MongoDB)
                service={service}
                badge={index === 0 ? 'Популярный' : null}
              />
            ))}
          </div>
        )}
      </section>

      {/* 3 шага для успешной записи */}
      <section className="space-y-20">
        <h2 className="text-5xl font-black text-indigo-400 text-center">
          Сделайте 3 шага для успешной записи
        </h2>

        <div className="max-w-6xl mx-auto space-y-28">

          {/* Шаг 1 */}
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="flex items-center gap-8">
              <div className="relative w-32 h-32 shrink-0">
                {/* Фоновое пятно */}
                <div className="absolute bottom-5 right-5 w-24 h-24 bg-blue-50 rounded-[45%_55%_60%_40%/50%_40%_60%_50%]"></div>

                {/* Цифра */}
                <span className="absolute top-0 left-0 text-8xl font-black text-indigo-500 leading-none">
                  1
                </span>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-gray-700 mb-3">
                  Выберите услугу
                </h4>

                <p className="text-xl text-gray-500 leading-relaxed">
                  На странице с услугами подберите
                  самую подходящую для вас
                </p>
              </div>
            </div>

            <div className="relative">
              {/* Задний лист */}
              <div className="absolute top-4 left-4 w-full h-full bg-[#bfd1ff] rounded-[30px]"></div>

              {/* Передний лист */}
              <div className="relative bg-white rounded-[30px] overflow-hidden">
                <img
                  src="/src/assets/images/step_1.svg"
                  alt="Шаг 1"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>

          {/* Шаг 2 */}
          <div className="grid md:grid-cols-2 gap-20 items-center">

            <div className="relative">
              {/* Задний лист */}
              <div className="absolute top-4 left-4 w-full h-full bg-[#bfd1ff] rounded-[30px]"></div>

              {/* Основная карточка */}
              <div className="relative bg-white rounded-[30px] overflow-hidden">
                <img
                  src="/src/assets/images/step_2.svg"
                  alt="Шаг 2"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            <div className="flex items-center gap-8 order-1 md:order-2">
              <div className="relative w-32 h-32 shrink-0">
                {/* Фоновое пятно */}
                <div className="absolute bottom-5 right-5 w-24 h-24 bg-blue-50 rounded-[45%_55%_60%_40%/50%_40%_60%_50%]"></div>

                {/* Цифра */}
                <span className="absolute top-0 left-0 text-8xl font-black text-indigo-500 leading-none">
                  2
                </span>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-gray-700 mb-3">
                  Ознакомьтесь с профилями
                </h4>

                <p className="text-xl text-gray-500 leading-relaxed">
                  Специалистов и посмотрите видео-визитки.
                  Выберите психолога, с которым вам будет комфортно.
                </p>
              </div>
            </div>
          </div>

          {/* Шаг 3 */}
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="flex items-center gap-8">
              <div className="relative w-32 h-32 shrink-0">
                {/* Фоновое пятно */}
                <div className="absolute bottom-5 right-5 w-24 h-24 bg-blue-50 rounded-[45%_55%_60%_40%/50%_40%_60%_50%]"></div>

                {/* Цифра */}
                <span className="absolute top-0 left-0 text-8xl font-black text-indigo-500 leading-none">
                  3
                </span>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-gray-700 mb-3">
                  Определите дату и время
                </h4>

                <p className="text-xl text-gray-500 leading-relaxed">
                  Первого сеанса. Если у вас поменяются планы,
                  вы сможете его отменить или перенести.
                </p>
              </div>
            </div>

            <div className="relative">
              {/* Задний лист */}
              <div className="absolute top-4 left-4 w-full h-full bg-[#bfd1ff] rounded-[30px]"></div>

              {/* Передний лист */}
              <div className="relative bg-white rounded-[30px] overflow-hidden">
                <img
                  src="/src/assets/images/step_3.svg"
                  alt="Шаг 3"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Нижний блок */}
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 pt-10">

          {/* Левая часть: изменен gap-6 на gap-12 для большего отступа */}
          <div className="flex items-center gap-20">
            {/* Иконка календаря */}
            <img
              src="/src/assets/images/calendar.svg"
              alt="Календарь"
              className="w-22 h-22 shrink-0" // Добавлен флаг против сжатия картинки
            />

            {/* Текст сдвинут правее благодаря gap у родителя */}
            <p className="text-xl text-gray-600 leading-relaxed">
              Мы напомним вам о сеансе
              <br />
              за сутки и за час до начала
            </p>
          </div>

          {/* Правая часть */}
          <div className="relative inline-block">
            <div className="absolute top-3 left-3 w-full h-full bg-blue-200 rounded-2xl"></div>

            <Link
              to="/booking"
              className="
        relative
        flex
        items-center
        justify-center
        w-[320px]
        h-13.5
        bg-[#7873BE]
        hover:bg-[#6d68b3]
        text-white
        text-xl
        font-semibold
        rounded-2xl
        transition-colors
      "
            >
              Сделать первый шаг
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
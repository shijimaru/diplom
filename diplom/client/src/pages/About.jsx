import React from 'react';
import { useCatalog } from '../context/CatalogContext'; // Импортируем уже готовый контекст
import { Link } from 'react-router-dom';

export default function About() {
  // Получаем список специалистов и статус загрузки напрямую из CatalogContext
  const { specialists, loading } = useCatalog();

  // Безопасная генерация моковых данных для сетки, если база данных временно пуста
  const items = specialists.length > 0
    ? specialists
    : [
      { id: 'mock_s1', name: 'Светлана', role: 'Эксперт направления', avatar: '👩‍⚕️' },
      { id: 'mock_s2', name: 'Александр', role: 'Ведущий специалист', avatar: '👨‍⚕️' },
      { id: 'mock_s3', name: 'Мария', role: 'Психолог', avatar: '👩' },
      { id: 'mock_s4', name: 'Елена', role: 'Консультант', avatar: '👩' }
    ];

  return (
    <div className="space-y-20">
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

      {/* Наши ценности */}
      <section className="py-10">
        <h2 className="text-5xl font-black text-[#7873BE] text-center mb-24">
          Наши ценности
        </h2>

        <div className="grid md:grid-cols-2 gap-20 max-w-5xl mx-auto">

          {/* Карточка 1 */}
          <div className="relative">
            {/* Иконка */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-10">
              <img
                src="/src/assets/images/message.svg"
                alt="Сообщения"
                className="w-36 h-36"
              />
            </div>

            {/* Карточка */}
            <div className="bg-[#EEF5FF] rounded-[20px] pt-24 pb-10 px-8 text-center min-h-90">
              <h3 className="text-[32px] font-bold text-gray-700 mb-6">
                Вместе мы справимся
              </h3>

              <p className="text-gray-500 text-xl leading-relaxed max-w-sm mx-auto">
                Мы всегда рядом.
                <br />
                Свяжитесь с специалистом
                <br />
                в любое время и получите
                <br />
                необходимую помощь.
              </p>
            </div>
          </div>

          {/* Карточка 2 */}
          <div className="relative">
            {/* Иконка */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-10">
              <img
                src="/src/assets/images/lamp.svg"
                alt="Лампочка"
                className="w-36 h-36"
              />
            </div>

            {/* Карточка */}
            <div className="bg-[#EEF5FF] rounded-[20px] pt-24 pb-10 px-8 text-center min-h-90">
              <h3 className="text-[32px] font-bold text-gray-700 mb-6">
                Думаем о важном
              </h3>

              <p className="text-gray-500 text-xl leading-relaxed max-w-sm mx-auto">
                Займитесь главным,
                <br />
                а напоминание о предстоящих
                <br />
                сеансах мы взяли на себя.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Специалисты со строгим отбором */}
      <section className="space-y-10 text-center">
        <div className="max-w mx-auto space-y-2">
          <p className="text-xs font-bold text-gray-600 uppercase tracking-wider text-left">Мы работаем только с</p>
          <h2 className="text-2xl font-black text-indigo-950 text-left">
            квалифицированными специалистами, <br /> которые прошли наш <span className="underline decoration-orange-400 decoration-2 underline-offset-4">строгий отбор</span>
          </h2>
        </div>

        {loading ? (
          <div className="text-gray-400 text-sm">Загрузка карточек специалистов...</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-4">
            {items.slice(0,4).map((spec) => (
              <div key={spec.id} className="space-y-3">
                <div className="w-32 h-32 rounded-full bg-gray-100 mx-auto border-2 border-indigo-100 flex items-center justify-center text-4xl shadow-sm overflow-hidden">
                  {spec.avatar?.startsWith('http') ? (
                    <img src={spec.avatar} className="object-cover w-full h-full" alt="" />
                  ) : (
                    spec.avatar
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{spec.name}</h4>
                  <p className="text-[11px] text-gray-400 font-medium">{spec.experience}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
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
            {items.map((spec) => (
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
// client/src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link to="/" className="text-xl font-black text-indigo-500 tracking-tight flex items-center">
            <img src="/src/assets/icons/logo.svg" alt="#" />
          </Link>
          <div className="flex space-x-3">
            <a href="#" className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 hover:bg-indigo-100 text-xs font-bold">
              <img src="/src/assets/icons/vk.svg" alt="VK" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 hover:bg-indigo-100 text-xs font-bold">
              <img src="/src/assets/icons/telegram.svg" alt="TG" />
            </a>
          </div>
        </div>
        
        <div className="flex flex-col space-y-2 text-xs font-medium text-indigo-500">
          <Link to="/about" className="hover:text-indigo-600">О нас</Link>
          <Link to="/services" className="hover:text-indigo-600">Услуги</Link>
          <Link to="/specialists" className="hover:text-indigo-600">Специалисты</Link>
        </div>

        <div className="flex flex-col space-y-2 text-xs font-medium text-indigo-500">
          <Link to="/profile" className="hover:text-indigo-600">Запланированные записи</Link>
          <Link to="/profile" className="hover:text-indigo-600">Архив записей</Link>
          <Link to="/contacts" className="hover:text-indigo-600">Контакты</Link>
        </div>

        <div className="flex flex-col space-y-2 text-xs text-gray-400">
          <a href="#" className="hover:text-indigo-500">Обработка персональных данных</a>
          <a href="#" className="hover:text-indigo-500">Пользовательское соглашение</a>
          <a href="#" className="hover:text-indigo-500">Юридический документ</a>
        </div>
      </div>
    </footer>
  );
}
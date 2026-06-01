// client/src/pages/Success.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Success() {
  return (
    <div className="max-w-md mx-auto bg-white border border-gray-100 rounded-3xl p-8 shadow-sm text-center space-y-6">
      {/* Иконка успеха */}
      <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner">
        ✓
      </div>
      
      <div className="space-y-2">
        <h1 className="text-2xl font-black text-indigo-950">Запись подтверждена!</h1>
        <p className="text-sm text-gray-400 leading-relaxed">
          Ваша запись успешно создана. Мы отправили детали на ваш номер телефона и напомним о сеансе заранее.
        </p>
      </div>

      <div className="pt-4 space-y-3">
        <Link 
          to="/profile" 
          className="block w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-4 rounded-xl shadow-sm transition"
        >
          Мои записи
        </Link>
        <Link 
          to="/" 
          className="block w-full text-indigo-500 font-semibold py-4 rounded-xl hover:bg-gray-50 transition"
        >
          На главную
        </Link>
      </div>
    </div>
  );
}
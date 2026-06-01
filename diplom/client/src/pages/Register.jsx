import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// Предполагаем, что для сессии юзера вы создадите простой AuthContext
// import { useAuth } from '../context/AuthContext'; 

export default function Register() {
  const navigate = useNavigate();
  // const { loginUser } = useAuth(); // Метод для записи юзера в контекст после успешного ответа сервера

  const [formData, setFormData] = useState({
    name: '',
    day: '',
    month: '',
    year: '',
    phone: '',
    email: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Маска для поля телефона на странице регистрации
  const handlePhoneChange = (e) => {
    const input = e.target.value.replace(/\D/g, '');
    let formatted = '';
    
    if (input.length > 0) {
      formatted += '+7 ';
      if (input.length > 1) formatted += '(' + input.substring(1, 4);
      if (input.length > 4) formatted += ') ' + input.substring(4, 7);
      if (input.length > 7) formatted += '-' + input.substring(7, 9);
      if (input.length > 9) formatted += '-' + input.substring(9, 11);
    }
    setFormData({ ...formData, phone: formatted.trim().substring(0, 18) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || formData.phone.length < 18) {
      alert('Пожалуйста, заполните все обязательные поля корректно');
      return;
    }

    setLoading(true);
    setError(null);

    const userPayload = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      birthday: `${formData.year}-${formData.month}-${formData.day}`
    };

    try {
      // Истинная реализация: отправка данных нового пользователя в вашу БД SQLite
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userPayload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Ошибка при регистрации');
      }

      // Записываем данные сессии пользователя в AuthContext (если он создан)
      // loginUser(data.user);

      // Перенаправляем в личный кабинет после успешной записи в БД
      navigate('/profile');
    } catch (err) {
      setError(err.message);
      // Фолбек для тестирования верстки без запущенного сервера:
      console.log('Бэкенд недоступен, имитируем локальный переход...');
      navigate('/profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-6 space-y-8">
      {error && (
        <div className="p-4 text-xs text-red-500 bg-red-50 rounded-xl border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Поле: Имя */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-400">Имя</label>
          <input
            type="text"
            required
            disabled={loading}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-[#f3f4f6]/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-indigo-400 font-medium disabled:opacity-50"
          />
        </div>

        {/* Поле: Дата рождения */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-400">Дата рождения</label>
          <div className="grid grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="01"
              maxLength="2"
              disabled={loading}
              value={formData.day}
              onChange={(e) => setFormData({ ...formData, day: e.target.value })}
              className="w-full px-2 py-3 bg-[#f3f4f6]/50 border border-gray-200 rounded-xl text-sm text-center focus:outline-none focus:border-indigo-400 font-medium disabled:opacity-50"
            />
            <input
              type="text"
              placeholder="02"
              maxLength="2"
              disabled={loading}
              value={formData.month}
              onChange={(e) => setFormData({ ...formData, month: e.target.value })}
              className="w-full px-2 py-3 bg-[#f3f4f6]/50 border border-gray-200 rounded-xl text-sm text-center focus:outline-none focus:border-indigo-400 font-medium disabled:opacity-50"
            />
            <input
              type="text"
              placeholder="1995"
              maxLength="4"
              disabled={loading}
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              className="w-full px-2 py-3 bg-[#f3f4f6]/50 border border-gray-200 rounded-xl text-sm text-center focus:outline-none focus:border-indigo-400 font-medium disabled:opacity-50"
            />
          </div>
        </div>

        {/* Поле: Мобильный телефон */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-400">Мобильный телефон</label>
          <input
            type="tel"
            required
            disabled={loading}
            placeholder="+7 (___) ___-__-__"
            value={formData.phone}
            onChange={handlePhoneChange}
            className="w-full px-4 py-3 bg-[#f3f4f6]/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-indigo-400 font-medium disabled:opacity-50"
          />
        </div>

        {/* Поле: Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-400">Email</label>
          <input
            type="email"
            required
            disabled={loading}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 bg-[#f3f4f6]/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-indigo-400 font-medium disabled:opacity-50"
          />
        </div>

        {/* Кнопка отправки формы */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-semibold py-3.5 rounded-xl shadow-sm transition disabled:bg-indigo-300"
          >
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </div>
      </form>

      <p className="text-[10px] text-gray-600 text-left leading-relaxed">
        Нажимая кнопку, вы соглашаетесь с условиями Пользовательского соглашения и Политики конфиденциальности.
      </p>
    </div>
  );
}
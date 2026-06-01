import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');

  const [step, setStep] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePhoneChange = (e) => {
    const input = e.target.value.replace(/\D/g, '');

    let formatted = '';

    if (input.length > 0) {
      formatted += '+7';

      if (input.length > 1) {
        formatted += ' (' + input.substring(1, 4);
      }

      if (input.length > 4) {
        formatted += ') ' + input.substring(4, 7);
      }

      if (input.length > 7) {
        formatted += '-' + input.substring(7, 9);
      }

      if (input.length > 9) {
        formatted += '-' + input.substring(9, 11);
      }
    }

    setPhone(formatted);
  };

  const requestCode = async (e) => {
    e.preventDefault();

    const digits = phone.replace(/\D/g, '');

    if (digits.length !== 11) {
      setError('Введите корректный номер телефона');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            phone
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const login = async (e) => {
    e.preventDefault();

    if (code.length !== 4) {
      setError('Введите 4 цифры кода');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            phone,
            code
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      loginUser(data);

      navigate('/profile');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-12 py-12 max-w-4xl mx-auto">

      <div className="flex-1 space-y-6 max-w-sm w-full">

        <div>
          <h1 className="text-3xl font-black text-indigo-950">
            Вход в YouMi
          </h1>

          <p className="text-lg text-gray-600 mt-2">
            Введите свой номер телефона с кодом страны, мы пришлём вам проверочный код.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-xs text-red-500">
            {error}
          </div>
        )}

        <form
          onSubmit={step === 1 ? requestCode : login}
          className="space-y-4"
        >

          <input
            type="tel"
            value={phone}
            disabled={step === 2}
            onChange={handlePhoneChange}
            placeholder="+7 (___) ___-__-__"
            className={`w-full px-4 py-3 border rounded-xl ${
              step === 2
                ? 'bg-gray-50 border-gray-100 text-gray-500'
                : 'border-gray-200'
            }`}
          />

          {/* Блок появляется сразу под номером */}
          {step === 2 && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
              <p className="text-xs text-gray-500">
                Для демонстрации используйте код:
              </p>

              <p className="text-2xl font-black text-indigo-500 tracking-widest mt-1">
                1234
              </p>
            </div>
          )}

          {step === 2 && (
            <input
              type="text"
              value={code}
              maxLength={4}
              onChange={(e) =>
                setCode(e.target.value.replace(/\D/g, ''))
              }
              placeholder="Введите код"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl"
            />
          )}

          {step === 1 ? (
            <>
              <Link
                to="/register"
                className="block text-sm text-indigo-500 hover:underline"
              >
                Зарегистрироваться
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition"
              >
                {loading ? 'Проверка...' : 'Получить код'}
              </button>
            </>
          ) : (
            <>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition"
              >
                {loading ? 'Проверка...' : 'Войти'}
              </button>
            </>
          )}

        </form>
      </div>

      <div className="flex-1 flex justify-center">
          <img src="/src/assets/images/services_first.svg" alt="#" />
      </div>

    </div>
  );
}
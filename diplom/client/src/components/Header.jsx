import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isRegisterPage = location.pathname === '/register';
  const isLoginPage = location.pathname === '/login';
  const isProfilePage = location.pathname.startsWith('/profile');

  const isActive = (path) =>
    location.pathname.startsWith(path)
      ? 'text-indigo-600 font-semibold'
      : 'text-gray-600 hover:text-indigo-500';

  // Закрытие дропдауна при клике вне его области
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    logoutUser();
    navigate('/');
  };

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">

        <Link to="/">
          <img src="/src/assets/icons/logo.svg" alt="YouMi" />
        </Link>

        {!isRegisterPage && !isProfilePage && (
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link to="/about" className={isActive('/about')}>О нас</Link>
            <Link to="/services" className={isActive('/services')}>Услуги</Link>
            <Link to="/specialists" className={isActive('/specialists')}>Специалисты</Link>
            <Link to="/contacts" className={isActive('/contacts')}>Контакты</Link>
            {user && (
              <Link to="/profile/scheduled" className={isActive('/profile')}>
                Мои записи
              </Link>
            )}
          </nav>
        )}

        <div className="flex items-center relative" ref={dropdownRef}>
          {user ? (
            <div>
              {/* Кнопка-триггер выпадающего списка в стиле макета */}
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-3 hover:opacity-90 transition focus:outline-none"
              >
                <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-200">
                  <img
                    src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-sm font-bold text-indigo-950 leading-tight">{user.name?.split(' ')[0]}</p>
                  <p className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                    Личный кабинет
                    <svg className={`w-2.5 h-2.5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </p>
                </div>
              </button>

              {/* Выпадающий список */}
              {dropdownOpen && (
                <div className="absolute left-10 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-2 border-b border-gray-50 mb-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Разделы</p>
                  </div>
                  <Link
                    to="/profile/scheduled"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50/60 transition"
                  >
                    <span>Запланированные</span>
                  </Link>
                  <Link
                    to="/profile/archive"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50/60 transition"
                  >
                    <span>Архив записей</span>
                  </Link>
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition font-medium"
                    >
                      Выйти из аккаунта
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to={isLoginPage ? "/register" : "/login"}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-semibold transition shadow-sm"
            >
              {isLoginPage ? "Зарегистрироваться" : "Войти"}
            </Link>
          )}
        </div>

      </div>
    </header>
  );
}
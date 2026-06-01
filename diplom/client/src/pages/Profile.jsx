import React, { useEffect } from 'react';
import { Navigate, useParams, useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { tab = 'scheduled' } = useParams();
  const navigate = useNavigate();

  const {
    loading,
    bookingsActive,
    bookingsArchive,
    cancelBooking
  } = useProfile();

  const {
    user,
    loading: authLoading
  } = useAuth();

  useEffect(() => {
    if (
      !loading &&
      tab === 'scheduled' &&
      (!bookingsActive || bookingsActive.length === 0)
    ) {
      navigate('/profile/info', { replace: true });
    }
  }, [loading, bookingsActive, tab, navigate]);

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <div className="text-gray-400 font-medium">
          Загрузка личного кабинета...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-12 pt-8 pb-20">

      {/* Навигационные табы */}
      <div className="flex items-center gap-10 mb-14">
        <button
          onClick={() => navigate('/profile/scheduled')}
          className={`text-[16px] font-medium transition-all px-7 py-2.5 rounded-full ${
            tab === 'scheduled'
              ? 'bg-[#7873BE] text-white'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Запланированные
        </button>

        <button
          onClick={() => navigate('/profile/archive')}
          className={`text-[16px] font-medium transition-all px-7 py-2.5 rounded-full ${
            tab === 'archive'
              ? 'bg-[#7873BE] text-white'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Архив
        </button>
      </div>

      {/* Контентная зона */}
      <div>

        {/* ТАБ: ЗАПЛАНИРОВАННЫЕ */}
        {tab === 'scheduled' && (
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full">

            {/* Карточка ближайшей записи */}
            <div className="bg-[#edf3f8] rounded-[24px] p-10 w-full max-w-[460px] min-h-[260px] flex flex-col justify-between">
              <div>
                <h3 className="text-[18px] font-bold text-[#2D2A4B] mb-6">
                  Ближайший сеанс:
                </h3>

                <div className="flex items-center gap-4 mb-8">
                  <div className="w-11 h-11 flex items-center justify-center bg-white rounded-xl shadow-sm border border-gray-100/60">
                    <span className="text-xl">📅</span>
                  </div>

                  <span className="text-[15px] font-medium text-[#2D2A4B]/90">
                    {bookingsActive?.[0]
                      ? `${bookingsActive[0].date} в ${bookingsActive[0].time}`
                      : 'Нет активных записей'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigate('/profile/info')}
                  className="bg-[#7873BE] text-white text-[15px] font-medium px-7 py-3 rounded-xl hover:bg-[#6762af] transition shadow-sm"
                >
                  Перенести
                </button>

                <button
                  onClick={async () => {
                    if (bookingsActive?.[0]) {
                      await cancelBooking(bookingsActive[0].id);
                    }

                    navigate('/profile/info');
                  }}
                  className="bg-white border border-[#7873BE] text-[#7873BE] text-[15px] font-medium px-7 py-3 rounded-xl hover:bg-gray-50 transition"
                >
                  Отменить
                </button>
              </div>
            </div>

            {/* Иллюстрация */}
            <div className="flex-1 flex justify-center lg:justify-end w-full">
              <img
                src="/src/assets/images/account_first.svg"
                alt="Иллюстрация"
                className="max-w-md w-full object-contain"
              />
            </div>

          </div>
        )}

        {/* ТАБ: АРХИВ */}
        {tab === 'archive' && (
          <div className="space-y-4 max-w-5xl">

            {!bookingsArchive || bookingsArchive.length === 0 ? (
              <div className="text-gray-400 text-center py-12">
                История сеансов пуста
              </div>
            ) : (
              bookingsArchive.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-[#edf3f8] rounded-[20px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src="/src/assets/images/calendar_second.svg"
                      alt="Календарь"
                    />

                    <div>
                      <p className="text-[15px] font-medium text-[#2D2A4B]">
                        Время сеанса:
                      </p>

                      <p className="text-[14px] text-gray-500 mt-0.5">
                        {booking.date} в {booking.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={
                        booking.specialistAvatar ||
                        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
                      }
                      alt={booking.specialistName}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <div>
                      <p className="text-[15px] font-medium text-[#2D2A4B]">
                        Ваш специалист:
                      </p>

                      <p className="text-[14px] text-gray-500 mt-0.5">
                        {booking.specialistName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center sm:justify-end">
                    <button className="text-gray-500 text-[14px] font-medium">
                      Открыть комментарии
                    </button>
                  </div>
                </div>
              ))
            )}

          </div>
        )}

      </div>
    </div>
  );
}
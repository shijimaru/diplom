// client/src/context/CatalogContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Создаем сам контекст
const CatalogContext = createContext(null);

// 2. Создаем провайдер, который будет хранить состояние и функции запросов к БД
export function CatalogProvider({ children }) {
  const [services, setServices] = useState([]);
  const [specialists, setSpecialists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Функция загрузки услуг из БД
  const fetchServices = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/services');
      if (!response.ok) throw new Error('Ошибка при загрузке услуг');
      const data = await response.json();
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Функция загрузки мастеров из БД
  const fetchSpecialists = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/specialists');
      if (!response.ok) throw new Error('Ошибка при загрузке специалистов');
      const data = await response.json();
      setSpecialists(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Автоматически загружаем данные при монтировании приложения
  useEffect(() => {
    fetchServices();
    fetchSpecialists();
  }, []);

  return (
    <CatalogContext.Provider value={{ services, specialists, loading, error, refreshServices: fetchServices }}>
      {children}
    </CatalogContext.Provider>
  );
}

// 3. Создаем кастомный хук для удобного использования в компонентах
export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog должен использоваться внутри CatalogProvider');
  }
  return context;
}
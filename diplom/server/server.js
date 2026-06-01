import express from 'express';
import cors from 'cors';
import apiRouter from './routes.js';
import { sequelize, seedDatabase } from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api', apiRouter);

app.get('/', (req, res) => {
  res.send('API сервер YouMi на Sequelize/SQLite готов к работе.');
});

// Инициализация БД и запуск сервера
async function startServer() {
  try {
    // Включение alter: true автоматически добавляет новые поля в таблицы без удаления старых записей
    await sequelize.sync({ alter: true }); 
    console.log('-> Структура базы данных успешно синхронизирована.');
    
    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 Сервер запущен на порту: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Ошибка при запуске сервера или БД:', error);
  }
}

startServer();
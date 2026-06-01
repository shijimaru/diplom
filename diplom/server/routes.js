import { Router } from 'express';
import { User, Service, Specialist, Booking } from './db.js';

const router = Router();

router.get('/services', async (req, res) => {
  try {
    const services = await Service.findAll();
    res.json(services);
  } catch (error) {
    console.error('Критическая ошибка в GET /api/services:', error);
    res.status(500).json({ error: 'Ошибка сервера при получении списка услуг', details: error.message });
  }
});

router.get('/specialists', async (req, res) => {
  try {
    const specialists = await Specialist.findAll();
    res.json(specialists);
  } catch (error) {
    console.error('Критическая ошибка в GET /api/specialists:', error);
    res.status(500).json({ error: 'Ошибка сервера при получении списка специалистов' });
  }
});

router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
    res.json(user);
  } catch (error) {
    console.error('Ошибка получения пользователя:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// МОДЕРНИЗИРОВАННЫЙ РОУТ РЕГИСТРАЦИИ
router.post('/auth/register', async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    if (!name || !phone || !email) {
      return res.status(400).json({ error: 'Имя, телефон и email обязательны' });
    }

    const existingUser = await User.findOne({ where: { phone: phone.trim() } });
    if (existingUser) {
      return res.status(400).json({ error: 'Пользователь с таким номером уже существует' });
    }

    const newUser = await User.create({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase()
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error('Критический сбой сохранения User в БД:', error);
    res.status(400).json({ error: 'Ошибка валидации базы данных', details: error.message });
  }
});

router.post('/auth/login', async (req, res) => {
  try {
    const { phone, code } = req.body;
    if (!phone) return res.status(400).json({ error: 'Укажите номер телефона' });

    const user = await User.findOne({ where: { phone: phone.trim() } });
    if (!user) return res.status(404).json({ error: 'Пользователь не найден' });

    if (!code) return res.json({ success: true, message: 'Код отправлен' });

    if (code !== '1234') return res.status(400).json({ error: 'Неверный код' });

    res.json(user);
  } catch (error) {
    console.error('Ошибка авторизации:', error);
    res.status(500).json({ error: 'Ошибка авторизации' });
  }
});

router.post('/bookings', async (req, res) => {
  try {
    const { userId, serviceId, specialistId, date, time, clientName, clientPhone } = req.body;

    // Логируем входящие типы данных для контроля во время отправки формы
    console.log('--- ВХОДЯЩИЙ PAYLOAD БРОНИРОВАНИЯ ---', {
      userId: `${userId} (${typeof userId})`,
      serviceId: `${serviceId} (${typeof serviceId})`,
      specialistId: `${specialistId} (${typeof specialistId})`,
      date, time, clientName, clientPhone
    });

    if (!userId || !serviceId || !specialistId || !date || !time || !clientName || !clientPhone) {
      return res.status(400).json({ error: 'Заполнены не все обязательные поля' });
    }

    // Проверяем существование записей по внешним ключам (Foreign Keys)
    const user = await User.findByPk(Number(userId));
    const service = await Service.findByPk(Number(serviceId));
    const specialist = await Specialist.findByPk(Number(specialistId));

    const missingEntities = [];
    if (!user) missingEntities.push(`Пользователь (ID: ${userId})`);
    if (!service) missingEntities.push(`Услуга (ID: ${serviceId})`);
    if (!specialist) missingEntities.push(`Специалист (ID: ${specialistId})`);

    if (missingEntities.length > 0) {
      const errorMsg = `Ошибка внешнего ключа: В базе данных отсутствуют: ${missingEntities.join(', ')}`;
      console.warn(`[⚠️ БЛОКИРОВКА ЗАПИСИ]: ${errorMsg}`);
      return res.status(400).json({ error: errorMsg });
    }

    // Если всё существует, выполняем безопасную запись
    const newBooking = await Booking.create({
      userId: Number(userId),
      serviceId: Number(serviceId),
      specialistId: Number(specialistId),
      date,
      time,
      clientName,
      clientPhone,
      status: 'Ожидает оплаты'
    });

    res.status(201).json(newBooking);
  } catch (error) {
    console.error('КРИТИЧЕСКАЯ ОШИБКА НА ПРЯМОМ insert В BOOKINGS:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера при сохранении брони' });
  }
});

router.post('/bookings/:id/pay', async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ error: "Запись не найдена" });

    booking.status = "Оплачено";
    await booking.save();
    res.json({ success: true, booking });
  } catch (error) {
    console.error('Ошибка оплаты бронирования:', error);
    res.status(500).json({ error: 'Ошибка при проведении оплаты' });
  }
});

// ПОЛУЧЕНИЕ ВСЕХ БРОНИРОВАНИЙ КОНКРЕТНОГО ПОЛЬЗОВАТЕЛЯ
router.get('/bookings/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    // Проверяем, существует ли вообще такой пользователь
    const userExists = await User.findByPk(userId);
    if (!userExists) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    // Ищем все записи пользователя и подтягиваем связанные данные услуг и мастеров
    const userBookings = await Booking.findAll({
      where: { userId: Number(userId) },
      include: [
        { model: Service, attributes: ['name', 'price', 'duration'] },
        { model: Specialist, attributes: ['name', 'role', 'avatar'] }
      ],
      order: [['createdAt', 'DESC']] // Сначала новые записи
    });

    res.json(userBookings);
  } catch (error) {
    console.error('Ошибка при получении бронирований пользователя:', error);
    res.status(500).json({ error: 'Ошибка сервера при получении истории записей' });
  }
});

export default router;
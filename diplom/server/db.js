import { Sequelize, DataTypes } from 'sequelize';

// Инициализация Sequelize с подключением к файлу SQLite
export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './youmi.sqlite',
  logging: false // Отключаем лишний спам логов в консоли
});

export const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  date: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }, 
  phone: { type: DataTypes.STRING, allowNull: false, unique: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false }
});

export const Service = sequelize.define('Service', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.INTEGER, allowNull: false },
  duration: { type: DataTypes.INTEGER, allowNull: false },
  rating: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 5 }, 
  count: { type: DataTypes.INTEGER, defaultValue: 0 },
  image: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING },
  tag: { type: DataTypes.STRING }
});

export const Specialist = sequelize.define('Specialist', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, allowNull: false },
  avatar: DataTypes.STRING,
  experience: DataTypes.STRING,
  rating: { type: DataTypes.FLOAT, defaultValue: 5 },
  description: DataTypes.TEXT,
  email: DataTypes.STRING,
  workStart: { type: DataTypes.STRING, defaultValue: '09:00' },
  workEnd: { type: DataTypes.STRING, defaultValue: '18:00' }
});

export const Booking = sequelize.define('Booking', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  date: { type: DataTypes.STRING, allowNull: false },
  time: { type: DataTypes.STRING, allowNull: false },
  clientName: { type: DataTypes.STRING, allowNull: false },
  clientPhone: { type: DataTypes.STRING, allowNull: false },
  clientEmail: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING, defaultValue: 'Ожидает оплаты' }
});

// --- НАСТРОЙКА СВЯЗЕЙ (ASSOCIATIONS) ---
User.hasMany(Booking, { foreignKey: 'userId' });
Booking.belongsTo(User, { foreignKey: 'userId' });

Service.hasMany(Booking, { foreignKey: 'serviceId' });
Booking.belongsTo(Service, { foreignKey: 'serviceId' });

Specialist.hasMany(Booking, { foreignKey: 'specialistId' });
Booking.belongsTo(Specialist, { foreignKey: 'specialistId' });

Specialist.belongsToMany(Service, { through: 'SpecialistServices' });
Service.belongsToMany(Specialist, { through: 'SpecialistServices' });

// --- ФУНКЦИЯ СИДИРОВАНИЯ ---
export async function seedDatabase() {
  const servicesCount = await Service.count();
  if (servicesCount > 0) return;

  await Service.bulkCreate([
    { name: "Услуга 1", price: 1500, duration: 60, rating: 5, count: 10, category: "Маникюр", tag: "Популярное", image: "https://ktonanovenkogo.ru/image/uslugi-chto-suchoe.jpg" },
    { name: "Услуга 2", price: 2500, duration: 90, rating: 4, count: 5, category: "Педикюр", tag: "Premium", image: "https://ktonanovenkogo.ru/image/uslugi-chto-suchoe.jpg" },
    { name: "Услуга 3", price: 1800, duration: 45, rating: 5, count: 12, category: "Волосы", tag: "Популярное", image: "https://ktonanovenkogo.ru/image/uslugi-chto-suchoe.jpg" },
    { name: "Услуга 4", price: 4500, duration: 120, rating: 5, count: 2, category: "Волосы", tag: "Новинка", image: "https://ktonanovenkogo.ru/image/uslugi-chto-suchoe.jpg" },
    { name: "Услуга 5", price: 2000, duration: 40, rating: 4, count: 8, category: "Уход", tag: "Релакс", image: "https://ktonanovenkogo.ru/image/uslugi-chto-suchoe.jpg" }
  ]);

  await Specialist.bulkCreate([
    { name: "Алена Иванова", role: "Топ-мастер маникюра", rating: 4.9, avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face", experience: "10 лет опыта" },
    { name: "Игорь Петров", role: "Барбер / Стилист", rating: 4.8, avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face", experience: "5 лет опыта" },
    { name: "Екатерина Смирнова", role: "Косметолог-эстетист", rating: 5.0, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face", experience: "7 лет опыта" },
    { name: "Илья Наумов", role: "Косметолог-эстетист", rating: 5.0, avatar: "https://img.magnific.com/free-photo/portrait-handsome-young-man-closeup_176420-15568.jpg?semt=ais_hybrid&w=740&q=80", experience: "6 лет опыта" }
  ]);

  await User.create({
    date: new Date(),
    phone: "+7 (999) 111-22-33",
    name: "Захар Емельянов",
    email: "zahar@example.com"
  });

  await Booking.bulkCreate([
    { userId: 1, serviceId: 1, specialistId: 1, date: "2026-06-05", time: "14:00", clientName: "Захар Емельянов", clientPhone: "+7 (999) 111-22-33", status: "Оплачено" },
    { userId: 1, serviceId: 3, specialistId: 2, date: "2026-06-12", time: "11:30", clientName: "Захар Емельянов", clientPhone: "+7 (999) 111-22-33", status: "Ожидает оплаты" }
  ]);

  console.log("-> База данных SQLite успешно наполнена стартовыми данными.");
}
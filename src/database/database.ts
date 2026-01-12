import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

export interface Product {
  id: number;
  name: string;
  calories: number; // на 100г
  protein: number; // на 100г
  carbs: number; // на 100г
  fats: number; // на 100г
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // В реальном приложении должен быть хеширован
  avatar?: string;
  createdAt: string;
}

let db: SQLite.SQLiteDatabase | null = null;

// Инициализация базы данных для веб-версии (localStorage)
const initWebDatabase = async (): Promise<void> => {
  const productsKey = 'diet_app_products';
  const existing = localStorage.getItem(productsKey);
  if (existing) return; // База уже инициализирована

  const initialProducts: Product[] = [
    // Сыры
    { id: 1, name: 'parme сыр пармезан', calories: 431, protein: 38, carbs: 4.1, fats: 29 },
    { id: 2, name: 'сыр пормезан', calories: 431, protein: 38, carbs: 4.1, fats: 29 },
    { id: 3, name: 'сыр президент', calories: 350, protein: 25, carbs: 2, fats: 27 },
    { id: 4, name: 'president сыр', calories: 350, protein: 25, carbs: 2, fats: 27 },
    { id: 5, name: 'сыр моцарелла', calories: 280, protein: 18, carbs: 3, fats: 22 },
    { id: 6, name: 'сыр чеддер', calories: 402, protein: 25, carbs: 1.3, fats: 33 },
    { id: 7, name: 'сыр фета', calories: 264, protein: 14, carbs: 4, fats: 21 },
    { id: 8, name: 'творожный сыр', calories: 342, protein: 6, carbs: 4, fats: 34 },
    
    // Мясо и птица
    { id: 9, name: 'куриное мясо (обжиг, жареное, вареное)', calories: 239, protein: 27, carbs: 0, fats: 14 },
    { id: 10, name: 'филе куриное жареное с маслом', calories: 239, protein: 27, carbs: 0, fats: 14 },
    { id: 11, name: 'куриное филе', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { id: 12, name: 'куриная грудка вареная', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { id: 13, name: 'куриное бедро', calories: 209, protein: 26, carbs: 0, fats: 10 },
    { id: 14, name: 'говядина', calories: 250, protein: 26, carbs: 0, fats: 15 },
    { id: 15, name: 'говядина жареная', calories: 250, protein: 26, carbs: 0, fats: 15 },
    { id: 16, name: 'свинина', calories: 242, protein: 27, carbs: 0, fats: 14 },
    { id: 17, name: 'индейка', calories: 189, protein: 29, carbs: 0, fats: 7 },
    { id: 18, name: 'индейка филе', calories: 135, protein: 30, carbs: 0, fats: 1 },
    { id: 19, name: 'бекон', calories: 541, protein: 37, carbs: 1.4, fats: 42 },
    { id: 20, name: 'колбаса вареная', calories: 257, protein: 12, carbs: 1.5, fats: 22 },
    { id: 21, name: 'сосиски', calories: 301, protein: 10, carbs: 1.5, fats: 28 },
    
    // Рыба и морепродукты
    { id: 22, name: 'лосось', calories: 208, protein: 20, carbs: 0, fats: 13 },
    { id: 23, name: 'лосось жареный', calories: 231, protein: 25, carbs: 0, fats: 12 },
    { id: 24, name: 'тунец консервированный', calories: 184, protein: 30, carbs: 0, fats: 6 },
    { id: 25, name: 'тунец свежий', calories: 144, protein: 30, carbs: 0, fats: 1 },
    { id: 26, name: 'треска', calories: 82, protein: 18, carbs: 0, fats: 0.7 },
    { id: 27, name: 'минтай', calories: 72, protein: 16, carbs: 0, fats: 0.9 },
    { id: 28, name: 'селедка', calories: 217, protein: 19, carbs: 0, fats: 15 },
    { id: 29, name: 'креветки', calories: 99, protein: 24, carbs: 0, fats: 0.3 },
    { id: 30, name: 'кальмары', calories: 92, protein: 18, carbs: 0, fats: 1.4 },
    
    // Яйца
    { id: 31, name: 'яйцо куриное', calories: 157, protein: 13, carbs: 0.7, fats: 11 },
    { id: 32, name: 'яйцо вареное', calories: 155, protein: 13, carbs: 1.1, fats: 11 },
    { id: 33, name: 'яйцо жареное', calories: 196, protein: 14, carbs: 0.8, fats: 15 },
    { id: 34, name: 'белок яичный', calories: 52, protein: 11, carbs: 0.7, fats: 0.2 },
    { id: 35, name: 'желток яичный', calories: 322, protein: 16, carbs: 3.6, fats: 27 },
    
    // Молочные продукты
    { id: 36, name: 'молоко 2.5%', calories: 52, protein: 2.8, carbs: 4.7, fats: 2.5 },
    { id: 37, name: 'молоко 3.2%', calories: 60, protein: 3, carbs: 4.7, fats: 3.2 },
    { id: 38, name: 'молоко обезжиренное', calories: 34, protein: 3.4, carbs: 5, fats: 0.1 },
    { id: 39, name: 'творог 5%', calories: 121, protein: 16, carbs: 3, fats: 5 },
    { id: 40, name: 'творог 9%', calories: 159, protein: 16, carbs: 3, fats: 9 },
    { id: 41, name: 'творог обезжиренный', calories: 71, protein: 16, carbs: 1.3, fats: 0.6 },
    { id: 42, name: 'йогурт греческий', calories: 59, protein: 10, carbs: 3.6, fats: 0.4 },
    { id: 43, name: 'йогурт натуральный', calories: 59, protein: 4, carbs: 6, fats: 3.3 },
    { id: 44, name: 'кефир', calories: 41, protein: 3, carbs: 4, fats: 1 },
    { id: 45, name: 'сметана 20%', calories: 206, protein: 2.8, carbs: 3.2, fats: 20 },
    { id: 46, name: 'сметана 15%', calories: 162, protein: 2.6, carbs: 3, fats: 15 },
    { id: 47, name: 'сливки 10%', calories: 118, protein: 2.8, carbs: 4, fats: 10 },
    { id: 48, name: 'сливочное масло', calories: 748, protein: 0.5, carbs: 0.8, fats: 82.5 },
    
    // Крупы и макароны
    { id: 49, name: 'овсянка', calories: 389, protein: 17, carbs: 66, fats: 7 },
    { id: 50, name: 'овсянка вареная', calories: 88, protein: 3, carbs: 15, fats: 1.5 },
    { id: 51, name: 'рис белый вареный', calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
    { id: 52, name: 'рис белый сухой', calories: 365, protein: 7, carbs: 80, fats: 0.6 },
    { id: 53, name: 'рис бурый вареный', calories: 111, protein: 2.6, carbs: 23, fats: 0.9 },
    { id: 54, name: 'гречка вареная', calories: 101, protein: 4, carbs: 20, fats: 1 },
    { id: 55, name: 'гречка сухая', calories: 343, protein: 13, carbs: 72, fats: 3.4 },
    { id: 56, name: 'перловка вареная', calories: 109, protein: 3.1, carbs: 22, fats: 0.4 },
    { id: 57, name: 'пшено вареное', calories: 90, protein: 3, carbs: 17, fats: 1 },
    { id: 58, name: 'булгур вареный', calories: 83, protein: 3.1, carbs: 18.6, fats: 0.2 },
    { id: 59, name: 'киноа вареная', calories: 120, protein: 4.4, carbs: 22, fats: 1.9 },
    { id: 60, name: 'barilla спагетти', calories: 351, protein: 12, carbs: 71, fats: 1.5 },
    { id: 61, name: 'barilla макароны спагетти', calories: 351, protein: 12, carbs: 71, fats: 1.5 },
    { id: 62, name: 'макароны вареные', calories: 112, protein: 4, carbs: 23, fats: 0.5 },
    { id: 63, name: 'хлеб белый', calories: 266, protein: 8, carbs: 51, fats: 3.2 },
    { id: 64, name: 'хлеб черный', calories: 214, protein: 6.6, carbs: 41, fats: 1.2 },
    { id: 65, name: 'хлеб цельнозерновой', calories: 247, protein: 13, carbs: 41, fats: 4.2 },
    
    // Овощи
    { id: 66, name: 'помидор', calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2 },
    { id: 67, name: 'огурец', calories: 16, protein: 0.8, carbs: 2.8, fats: 0.1 },
    { id: 68, name: 'морковь', calories: 35, protein: 1.3, carbs: 7, fats: 0.1 },
    { id: 69, name: 'капуста белокочанная', calories: 27, protein: 1.8, carbs: 4.7, fats: 0.1 },
    { id: 70, name: 'капуста цветная', calories: 25, protein: 2, carbs: 5, fats: 0.3 },
    { id: 71, name: 'брокколи', calories: 34, protein: 2.8, carbs: 7, fats: 0.4 },
    { id: 72, name: 'перец болгарский', calories: 27, protein: 1, carbs: 5.3, fats: 0.3 },
    { id: 73, name: 'лук репчатый', calories: 47, protein: 1.4, carbs: 10, fats: 0 },
    { id: 74, name: 'чеснок', calories: 149, protein: 6.5, carbs: 30, fats: 0.5 },
    { id: 75, name: 'кабачок', calories: 24, protein: 0.6, carbs: 4.6, fats: 0.3 },
    { id: 76, name: 'баклажан', calories: 24, protein: 1, carbs: 4.5, fats: 0.2 },
    { id: 77, name: 'тыква', calories: 26, protein: 1, carbs: 4.4, fats: 0.1 },
    { id: 78, name: 'свекла', calories: 43, protein: 1.5, carbs: 8.8, fats: 0.1 },
    { id: 79, name: 'картофель вареный', calories: 82, protein: 2, carbs: 17, fats: 0.4 },
    { id: 80, name: 'картофель жареный', calories: 192, protein: 2.8, carbs: 24, fats: 9.5 },
    { id: 81, name: 'картофель фри', calories: 312, protein: 3.4, carbs: 38, fats: 15 },
    { id: 82, name: 'шпинат', calories: 23, protein: 2.9, carbs: 2, fats: 0.4 },
    { id: 83, name: 'салат листовой', calories: 15, protein: 1.4, carbs: 2, fats: 0.2 },
    { id: 84, name: 'петрушка', calories: 47, protein: 3.7, carbs: 7.6, fats: 0.4 },
    { id: 85, name: 'укроп', calories: 40, protein: 2.5, carbs: 6.3, fats: 0.5 },
    
    // Фрукты и ягоды
    { id: 86, name: 'банан', calories: 89, protein: 1.1, carbs: 23, fats: 0.3 },
    { id: 87, name: 'яблоко', calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
    { id: 88, name: 'груша', calories: 57, protein: 0.4, carbs: 15, fats: 0.3 },
    { id: 89, name: 'апельсин', calories: 47, protein: 0.9, carbs: 12, fats: 0.2 },
    { id: 90, name: 'мандарин', calories: 53, protein: 0.8, carbs: 13, fats: 0.3 },
    { id: 91, name: 'лимон', calories: 34, protein: 1, carbs: 3, fats: 0.3 },
    { id: 92, name: 'грейпфрут', calories: 42, protein: 0.8, carbs: 11, fats: 0.1 },
    { id: 93, name: 'киви', calories: 61, protein: 1, carbs: 15, fats: 0.5 },
    { id: 94, name: 'ананас', calories: 50, protein: 0.5, carbs: 13, fats: 0.2 },
    { id: 95, name: 'клубника', calories: 32, protein: 0.7, carbs: 7.7, fats: 0.3 },
    { id: 96, name: 'малина', calories: 52, protein: 0.8, carbs: 11.9, fats: 0.3 },
    { id: 97, name: 'черника', calories: 44, protein: 1, carbs: 11, fats: 0.6 },
    { id: 98, name: 'виноград', calories: 69, protein: 0.6, carbs: 17, fats: 0.2 },
    { id: 99, name: 'персик', calories: 39, protein: 0.9, carbs: 9.5, fats: 0.3 },
    { id: 100, name: 'абрикос', calories: 48, protein: 1.4, carbs: 11, fats: 0.4 },
    { id: 101, name: 'слива', calories: 46, protein: 0.7, carbs: 11, fats: 0.3 },
    { id: 102, name: 'вишня', calories: 52, protein: 0.8, carbs: 12, fats: 0.2 },
    { id: 103, name: 'авокадо', calories: 160, protein: 2, carbs: 9, fats: 15 },
    { id: 104, name: 'гранат', calories: 83, protein: 1.7, carbs: 19, fats: 1.2 },
    { id: 105, name: 'дыня', calories: 34, protein: 0.6, carbs: 8, fats: 0.2 },
    { id: 106, name: 'арбуз', calories: 30, protein: 0.6, carbs: 7.5, fats: 0.1 },
    
    // Орехи и семена
    { id: 107, name: 'сухой жареный соленый арахис', calories: 585, protein: 24, carbs: 22, fats: 50 },
    { id: 108, name: 'арахис', calories: 567, protein: 26, carbs: 16, fats: 49 },
    { id: 109, name: 'фундук', calories: 628, protein: 15, carbs: 17, fats: 61 },
    { id: 110, name: 'миндаль', calories: 579, protein: 21, carbs: 22, fats: 50 },
    { id: 111, name: 'грецкий орех', calories: 654, protein: 15, carbs: 14, fats: 65 },
    { id: 112, name: 'кешью', calories: 553, protein: 18, carbs: 30, fats: 44 },
    { id: 113, name: 'фисташки', calories: 560, protein: 20, carbs: 18, fats: 45 },
    { id: 114, name: 'семена подсолнечника', calories: 584, protein: 21, carbs: 20, fats: 51 },
    { id: 115, name: 'семена тыквы', calories: 559, protein: 30, carbs: 10, fats: 49 },
    { id: 116, name: 'семена льна', calories: 534, protein: 18, carbs: 29, fats: 42 },
    { id: 117, name: 'семена чиа', calories: 486, protein: 17, carbs: 42, fats: 31 },
    
    // Бобовые
    { id: 118, name: 'фасоль вареная', calories: 127, protein: 8.7, carbs: 22, fats: 0.5 },
    { id: 119, name: 'горох вареный', calories: 118, protein: 8, carbs: 20, fats: 0.4 },
    { id: 120, name: 'чечевица вареная', calories: 116, protein: 9, carbs: 20, fats: 0.4 },
    { id: 121, name: 'нут вареный', calories: 164, protein: 8.9, carbs: 27, fats: 2.6 },
    { id: 122, name: 'соя вареная', calories: 173, protein: 17, carbs: 10, fats: 9 },
    
    // Масла
    { id: 123, name: 'масло подсолнечное', calories: 884, protein: 0, carbs: 0, fats: 100 },
    { id: 124, name: 'масло оливковое', calories: 884, protein: 0, carbs: 0, fats: 100 },
    { id: 125, name: 'масло кокосовое', calories: 862, protein: 0, carbs: 0, fats: 100 },
    { id: 126, name: 'масло льняное', calories: 884, protein: 0, carbs: 0, fats: 100 },
    
    // Сладости и десерты
    { id: 127, name: 'шоколад молочный', calories: 535, protein: 6, carbs: 59, fats: 30 },
    { id: 128, name: 'шоколад темный 70%', calories: 539, protein: 6, carbs: 45, fats: 35 },
    { id: 129, name: 'мед', calories: 304, protein: 0.3, carbs: 82, fats: 0 },
    { id: 130, name: 'сахар', calories: 387, protein: 0, carbs: 100, fats: 0 },
    { id: 131, name: 'варенье', calories: 265, protein: 0.3, carbs: 68, fats: 0 },
    { id: 132, name: 'печенье', calories: 417, protein: 7, carbs: 75, fats: 11 },
    { id: 133, name: 'торт', calories: 407, protein: 4.4, carbs: 67, fats: 15 },
    
    // Напитки
    { id: 134, name: 'кофе черный', calories: 2, protein: 0.2, carbs: 0, fats: 0 },
    { id: 135, name: 'чай черный', calories: 0, protein: 0, carbs: 0, fats: 0 },
    { id: 136, name: 'чай зеленый', calories: 0, protein: 0, carbs: 0, fats: 0 },
    { id: 137, name: 'сок апельсиновый', calories: 45, protein: 0.7, carbs: 11, fats: 0.2 },
    { id: 138, name: 'сок яблочный', calories: 46, protein: 0.1, carbs: 11, fats: 0.1 },
    { id: 139, name: 'кола', calories: 42, protein: 0, carbs: 10.6, fats: 0 },
    { id: 140, name: 'вода', calories: 0, protein: 0, carbs: 0, fats: 0 },
    
    // Готовые блюда
    { id: 141, name: 'омлет', calories: 154, protein: 10.6, carbs: 0.7, fats: 11.5 },
    { id: 142, name: 'яичница', calories: 196, protein: 14, carbs: 0.8, fats: 15 },
    { id: 143, name: 'салат цезарь', calories: 250, protein: 12, carbs: 15, fats: 16 },
    { id: 144, name: 'салат оливье', calories: 200, protein: 5, carbs: 12, fats: 14 },
    { id: 145, name: 'борщ', calories: 49, protein: 1.1, carbs: 5.8, fats: 2.2 },
    { id: 146, name: 'щи', calories: 50, protein: 1.6, carbs: 5.4, fats: 2.1 },
  ];

  localStorage.setItem(productsKey, JSON.stringify(initialProducts));
};

export const initDatabase = async (): Promise<void> => {
  try {
    // Для веб-версии используем localStorage
    if (Platform.OS === 'web') {
      await initWebDatabase();
      return Promise.resolve();
    }
    db = await SQLite.openDatabaseAsync('diet_app.db');
    if (!db) {
      throw new Error('Не удалось открыть базу данных');
    }
    
    // Создаем таблицу пользователей
    await db.execSQLAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        avatar TEXT,
        createdAt TEXT NOT NULL
      );
    `);

    // Создаем таблицу продуктов
    await db.execSQLAsync(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        calories REAL NOT NULL,
        protein REAL NOT NULL,
        carbs REAL NOT NULL,
        fats REAL NOT NULL
      );
    `);

    // Проверяем, есть ли данные
    const result = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM products'
    );

    // Если база пустая, добавляем начальные данные
    if (result && result.count === 0) {
      await seedDatabase();
    }
  } catch (error) {
    console.error('Ошибка инициализации базы данных:', error);
    throw error;
  }
};

const seedDatabase = async (): Promise<void> => {
  if (!db) return;

  const initialProducts: Omit<Product, 'id'>[] = [
    // Сыры
    { name: 'parme сыр пармезан', calories: 431, protein: 38, carbs: 4.1, fats: 29 },
    { name: 'сыр пормезан', calories: 431, protein: 38, carbs: 4.1, fats: 29 },
    { name: 'сыр президент', calories: 350, protein: 25, carbs: 2, fats: 27 },
    { name: 'president сыр', calories: 350, protein: 25, carbs: 2, fats: 27 },
    { name: 'сыр моцарелла', calories: 280, protein: 18, carbs: 3, fats: 22 },
    { name: 'сыр чеддер', calories: 402, protein: 25, carbs: 1.3, fats: 33 },
    { name: 'сыр фета', calories: 264, protein: 14, carbs: 4, fats: 21 },
    { name: 'творожный сыр', calories: 342, protein: 6, carbs: 4, fats: 34 },
    
    // Мясо и птица
    { name: 'куриное мясо (обжиг, жареное, вареное)', calories: 239, protein: 27, carbs: 0, fats: 14 },
    { name: 'филе куриное жареное с маслом', calories: 239, protein: 27, carbs: 0, fats: 14 },
    { name: 'куриное филе', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { name: 'куриная грудка вареная', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { name: 'куриное бедро', calories: 209, protein: 26, carbs: 0, fats: 10 },
    { name: 'говядина', calories: 250, protein: 26, carbs: 0, fats: 15 },
    { name: 'говядина жареная', calories: 250, protein: 26, carbs: 0, fats: 15 },
    { name: 'свинина', calories: 242, protein: 27, carbs: 0, fats: 14 },
    { name: 'индейка', calories: 189, protein: 29, carbs: 0, fats: 7 },
    { name: 'индейка филе', calories: 135, protein: 30, carbs: 0, fats: 1 },
    { name: 'бекон', calories: 541, protein: 37, carbs: 1.4, fats: 42 },
    { name: 'колбаса вареная', calories: 257, protein: 12, carbs: 1.5, fats: 22 },
    { name: 'сосиски', calories: 301, protein: 10, carbs: 1.5, fats: 28 },
    
    // Рыба и морепродукты
    { name: 'лосось', calories: 208, protein: 20, carbs: 0, fats: 13 },
    { name: 'лосось жареный', calories: 231, protein: 25, carbs: 0, fats: 12 },
    { name: 'тунец консервированный', calories: 184, protein: 30, carbs: 0, fats: 6 },
    { name: 'тунец свежий', calories: 144, protein: 30, carbs: 0, fats: 1 },
    { name: 'треска', calories: 82, protein: 18, carbs: 0, fats: 0.7 },
    { name: 'минтай', calories: 72, protein: 16, carbs: 0, fats: 0.9 },
    { name: 'селедка', calories: 217, protein: 19, carbs: 0, fats: 15 },
    { name: 'креветки', calories: 99, protein: 24, carbs: 0, fats: 0.3 },
    { name: 'кальмары', calories: 92, protein: 18, carbs: 0, fats: 1.4 },
    
    // Яйца
    { name: 'яйцо куриное', calories: 157, protein: 13, carbs: 0.7, fats: 11 },
    { name: 'яйцо вареное', calories: 155, protein: 13, carbs: 1.1, fats: 11 },
    { name: 'яйцо жареное', calories: 196, protein: 14, carbs: 0.8, fats: 15 },
    { name: 'белок яичный', calories: 52, protein: 11, carbs: 0.7, fats: 0.2 },
    { name: 'желток яичный', calories: 322, protein: 16, carbs: 3.6, fats: 27 },
    
    // Молочные продукты
    { name: 'молоко 2.5%', calories: 52, protein: 2.8, carbs: 4.7, fats: 2.5 },
    { name: 'молоко 3.2%', calories: 60, protein: 3, carbs: 4.7, fats: 3.2 },
    { name: 'молоко обезжиренное', calories: 34, protein: 3.4, carbs: 5, fats: 0.1 },
    { name: 'творог 5%', calories: 121, protein: 16, carbs: 3, fats: 5 },
    { name: 'творог 9%', calories: 159, protein: 16, carbs: 3, fats: 9 },
    { name: 'творог обезжиренный', calories: 71, protein: 16, carbs: 1.3, fats: 0.6 },
    { name: 'йогурт греческий', calories: 59, protein: 10, carbs: 3.6, fats: 0.4 },
    { name: 'йогурт натуральный', calories: 59, protein: 4, carbs: 6, fats: 3.3 },
    { name: 'кефир', calories: 41, protein: 3, carbs: 4, fats: 1 },
    { name: 'сметана 20%', calories: 206, protein: 2.8, carbs: 3.2, fats: 20 },
    { name: 'сметана 15%', calories: 162, protein: 2.6, carbs: 3, fats: 15 },
    { name: 'сливки 10%', calories: 118, protein: 2.8, carbs: 4, fats: 10 },
    { name: 'сливочное масло', calories: 748, protein: 0.5, carbs: 0.8, fats: 82.5 },
    
    // Крупы и макароны
    { name: 'овсянка', calories: 389, protein: 17, carbs: 66, fats: 7 },
    { name: 'овсянка вареная', calories: 88, protein: 3, carbs: 15, fats: 1.5 },
    { name: 'рис белый вареный', calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
    { name: 'рис белый сухой', calories: 365, protein: 7, carbs: 80, fats: 0.6 },
    { name: 'рис бурый вареный', calories: 111, protein: 2.6, carbs: 23, fats: 0.9 },
    { name: 'гречка вареная', calories: 101, protein: 4, carbs: 20, fats: 1 },
    { name: 'гречка сухая', calories: 343, protein: 13, carbs: 72, fats: 3.4 },
    { name: 'перловка вареная', calories: 109, protein: 3.1, carbs: 22, fats: 0.4 },
    { name: 'пшено вареное', calories: 90, protein: 3, carbs: 17, fats: 1 },
    { name: 'булгур вареный', calories: 83, protein: 3.1, carbs: 18.6, fats: 0.2 },
    { name: 'киноа вареная', calories: 120, protein: 4.4, carbs: 22, fats: 1.9 },
    { name: 'barilla спагетти', calories: 351, protein: 12, carbs: 71, fats: 1.5 },
    { name: 'barilla макароны спагетти', calories: 351, protein: 12, carbs: 71, fats: 1.5 },
    { name: 'макароны вареные', calories: 112, protein: 4, carbs: 23, fats: 0.5 },
    { name: 'хлеб белый', calories: 266, protein: 8, carbs: 51, fats: 3.2 },
    { name: 'хлеб черный', calories: 214, protein: 6.6, carbs: 41, fats: 1.2 },
    { name: 'хлеб цельнозерновой', calories: 247, protein: 13, carbs: 41, fats: 4.2 },
    
    // Овощи
    { name: 'помидор', calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2 },
    { name: 'огурец', calories: 16, protein: 0.8, carbs: 2.8, fats: 0.1 },
    { name: 'морковь', calories: 35, protein: 1.3, carbs: 7, fats: 0.1 },
    { name: 'капуста белокочанная', calories: 27, protein: 1.8, carbs: 4.7, fats: 0.1 },
    { name: 'капуста цветная', calories: 25, protein: 2, carbs: 5, fats: 0.3 },
    { name: 'брокколи', calories: 34, protein: 2.8, carbs: 7, fats: 0.4 },
    { name: 'перец болгарский', calories: 27, protein: 1, carbs: 5.3, fats: 0.3 },
    { name: 'лук репчатый', calories: 47, protein: 1.4, carbs: 10, fats: 0 },
    { name: 'чеснок', calories: 149, protein: 6.5, carbs: 30, fats: 0.5 },
    { name: 'кабачок', calories: 24, protein: 0.6, carbs: 4.6, fats: 0.3 },
    { name: 'баклажан', calories: 24, protein: 1, carbs: 4.5, fats: 0.2 },
    { name: 'тыква', calories: 26, protein: 1, carbs: 4.4, fats: 0.1 },
    { name: 'свекла', calories: 43, protein: 1.5, carbs: 8.8, fats: 0.1 },
    { name: 'картофель вареный', calories: 82, protein: 2, carbs: 17, fats: 0.4 },
    { name: 'картофель жареный', calories: 192, protein: 2.8, carbs: 24, fats: 9.5 },
    { name: 'картофель фри', calories: 312, protein: 3.4, carbs: 38, fats: 15 },
    { name: 'шпинат', calories: 23, protein: 2.9, carbs: 2, fats: 0.4 },
    { name: 'салат листовой', calories: 15, protein: 1.4, carbs: 2, fats: 0.2 },
    { name: 'петрушка', calories: 47, protein: 3.7, carbs: 7.6, fats: 0.4 },
    { name: 'укроп', calories: 40, protein: 2.5, carbs: 6.3, fats: 0.5 },
    
    // Фрукты и ягоды
    { name: 'банан', calories: 89, protein: 1.1, carbs: 23, fats: 0.3 },
    { name: 'яблоко', calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
    { name: 'груша', calories: 57, protein: 0.4, carbs: 15, fats: 0.3 },
    { name: 'апельсин', calories: 47, protein: 0.9, carbs: 12, fats: 0.2 },
    { name: 'мандарин', calories: 53, protein: 0.8, carbs: 13, fats: 0.3 },
    { name: 'лимон', calories: 34, protein: 1, carbs: 3, fats: 0.3 },
    { name: 'грейпфрут', calories: 42, protein: 0.8, carbs: 11, fats: 0.1 },
    { name: 'киви', calories: 61, protein: 1, carbs: 15, fats: 0.5 },
    { name: 'ананас', calories: 50, protein: 0.5, carbs: 13, fats: 0.2 },
    { name: 'клубника', calories: 32, protein: 0.7, carbs: 7.7, fats: 0.3 },
    { name: 'малина', calories: 52, protein: 0.8, carbs: 11.9, fats: 0.3 },
    { name: 'черника', calories: 44, protein: 1, carbs: 11, fats: 0.6 },
    { name: 'виноград', calories: 69, protein: 0.6, carbs: 17, fats: 0.2 },
    { name: 'персик', calories: 39, protein: 0.9, carbs: 9.5, fats: 0.3 },
    { name: 'абрикос', calories: 48, protein: 1.4, carbs: 11, fats: 0.4 },
    { name: 'слива', calories: 46, protein: 0.7, carbs: 11, fats: 0.3 },
    { name: 'вишня', calories: 52, protein: 0.8, carbs: 12, fats: 0.2 },
    { name: 'авокадо', calories: 160, protein: 2, carbs: 9, fats: 15 },
    { name: 'гранат', calories: 83, protein: 1.7, carbs: 19, fats: 1.2 },
    { name: 'дыня', calories: 34, protein: 0.6, carbs: 8, fats: 0.2 },
    { name: 'арбуз', calories: 30, protein: 0.6, carbs: 7.5, fats: 0.1 },
    
    // Орехи и семена
    { name: 'сухой жареный соленый арахис', calories: 585, protein: 24, carbs: 22, fats: 50 },
    { name: 'арахис', calories: 567, protein: 26, carbs: 16, fats: 49 },
    { name: 'фундук', calories: 628, protein: 15, carbs: 17, fats: 61 },
    { name: 'миндаль', calories: 579, protein: 21, carbs: 22, fats: 50 },
    { name: 'грецкий орех', calories: 654, protein: 15, carbs: 14, fats: 65 },
    { name: 'кешью', calories: 553, protein: 18, carbs: 30, fats: 44 },
    { name: 'фисташки', calories: 560, protein: 20, carbs: 18, fats: 45 },
    { name: 'семена подсолнечника', calories: 584, protein: 21, carbs: 20, fats: 51 },
    { name: 'семена тыквы', calories: 559, protein: 30, carbs: 10, fats: 49 },
    { name: 'семена льна', calories: 534, protein: 18, carbs: 29, fats: 42 },
    { name: 'семена чиа', calories: 486, protein: 17, carbs: 42, fats: 31 },
    
    // Бобовые
    { name: 'фасоль вареная', calories: 127, protein: 8.7, carbs: 22, fats: 0.5 },
    { name: 'горох вареный', calories: 118, protein: 8, carbs: 20, fats: 0.4 },
    { name: 'чечевица вареная', calories: 116, protein: 9, carbs: 20, fats: 0.4 },
    { name: 'нут вареный', calories: 164, protein: 8.9, carbs: 27, fats: 2.6 },
    { name: 'соя вареная', calories: 173, protein: 17, carbs: 10, fats: 9 },
    
    // Масла
    { name: 'масло подсолнечное', calories: 884, protein: 0, carbs: 0, fats: 100 },
    { name: 'масло оливковое', calories: 884, protein: 0, carbs: 0, fats: 100 },
    { name: 'масло кокосовое', calories: 862, protein: 0, carbs: 0, fats: 100 },
    { name: 'масло льняное', calories: 884, protein: 0, carbs: 0, fats: 100 },
    
    // Сладости и десерты
    { name: 'шоколад молочный', calories: 535, protein: 6, carbs: 59, fats: 30 },
    { name: 'шоколад темный 70%', calories: 539, protein: 6, carbs: 45, fats: 35 },
    { name: 'мед', calories: 304, protein: 0.3, carbs: 82, fats: 0 },
    { name: 'сахар', calories: 387, protein: 0, carbs: 100, fats: 0 },
    { name: 'варенье', calories: 265, protein: 0.3, carbs: 68, fats: 0 },
    { name: 'печенье', calories: 417, protein: 7, carbs: 75, fats: 11 },
    { name: 'торт', calories: 407, protein: 4.4, carbs: 67, fats: 15 },
    
    // Напитки
    { name: 'кофе черный', calories: 2, protein: 0.2, carbs: 0, fats: 0 },
    { name: 'чай черный', calories: 0, protein: 0, carbs: 0, fats: 0 },
    { name: 'чай зеленый', calories: 0, protein: 0, carbs: 0, fats: 0 },
    { name: 'сок апельсиновый', calories: 45, protein: 0.7, carbs: 11, fats: 0.2 },
    { name: 'сок яблочный', calories: 46, protein: 0.1, carbs: 11, fats: 0.1 },
    { name: 'кола', calories: 42, protein: 0, carbs: 10.6, fats: 0 },
    { name: 'вода', calories: 0, protein: 0, carbs: 0, fats: 0 },
    
    // Готовые блюда
    { name: 'омлет', calories: 154, protein: 10.6, carbs: 0.7, fats: 11.5 },
    { name: 'яичница', calories: 196, protein: 14, carbs: 0.8, fats: 15 },
    { name: 'салат цезарь', calories: 250, protein: 12, carbs: 15, fats: 16 },
    { name: 'салат оливье', calories: 200, protein: 5, carbs: 12, fats: 14 },
    { name: 'борщ', calories: 49, protein: 1.1, carbs: 5.8, fats: 2.2 },
    { name: 'щи', calories: 50, protein: 1.6, carbs: 5.4, fats: 2.1 },
  ];

  const insertQuery = `
    INSERT INTO products (name, calories, protein, carbs, fats)
    VALUES (?, ?, ?, ?, ?)
  `;

  for (const product of initialProducts) {
    try {
      await db.runSQLAsync(
        insertQuery,
        [product.name, product.calories, product.protein, product.carbs, product.fats]
      );
    } catch (error) {
      // Игнорируем ошибки дубликатов
      console.log(`Продукт ${product.name} уже существует`);
    }
  }
};

export const searchProducts = async (query: string): Promise<Product[]> => {
  // Для веб-версии используем localStorage
  if (Platform.OS === 'web') {
    try {
      const productsKey = 'diet_app_products';
      const productsJson = localStorage.getItem(productsKey);
      const products: Product[] = productsJson ? JSON.parse(productsJson) : [];
      
      const queryLower = query.toLowerCase();
      return products.filter(p => 
        p.name.toLowerCase().includes(queryLower)
      ).slice(0, 50);
    } catch (error) {
      console.error('Ошибка поиска продуктов (web):', error);
      return [];
    }
  }

  if (!db) {
    await initDatabase();
  }
  if (!db) return [];

  try {
    const results = await db.getAllAsync<Product>(
      `SELECT * FROM products WHERE name LIKE ? ORDER BY name LIMIT 50`,
      [`%${query}%`]
    );
    return results || [];
  } catch (error) {
    console.error('Ошибка поиска продуктов:', error);
    return [];
  }
};

export const getAllProducts = async (): Promise<Product[]> => {
  // Для веб-версии используем localStorage
  if (Platform.OS === 'web') {
    try {
      const productsKey = 'diet_app_products';
      const productsJson = localStorage.getItem(productsKey);
      const products: Product[] = productsJson ? JSON.parse(productsJson) : [];
      
      // Если продуктов нет, инициализируем базу
      if (products.length === 0) {
        await initWebDatabase();
        const updatedJson = localStorage.getItem(productsKey);
        return updatedJson ? JSON.parse(updatedJson) : [];
      }
      
      return products.slice(0, 100);
    } catch (error) {
      console.error('Ошибка получения продуктов (web):', error);
      return [];
    }
  }

  if (!db) {
    await initDatabase();
  }
  if (!db) return [];

  try {
    const results = await db.getAllAsync<Product>(
      'SELECT * FROM products ORDER BY name LIMIT 100',
      []
    );
    return results || [];
  } catch (error) {
    console.error('Ошибка получения продуктов:', error);
    return [];
  }
};

export const getProductById = async (id: number): Promise<Product | null> => {
  // Для веб-версии используем localStorage
  if (Platform.OS === 'web') {
    try {
      const productsKey = 'diet_app_products';
      const productsJson = localStorage.getItem(productsKey);
      const products: Product[] = productsJson ? JSON.parse(productsJson) : [];
      
      const product = products.find(p => p.id === id);
      return product || null;
    } catch (error) {
      console.error('Ошибка получения продукта (web):', error);
      return null;
    }
  }

  if (!db) {
    await initDatabase();
  }
  if (!db) return null;

  try {
    const result = await db.getFirstAsync<Product>(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );
    return result || null;
  } catch (error) {
    console.error('Ошибка получения продукта:', error);
    return null;
  }
};

export const addProduct = async (product: Omit<Product, 'id'>): Promise<number | null> => {
  if (!db) {
    await initDatabase();
  }
  if (!db) return null;

  try {
    const result = await db.runSQLAsync(
      'INSERT INTO products (name, calories, protein, carbs, fats) VALUES (?, ?, ?, ?, ?)',
      [product.name, product.calories, product.protein, product.carbs, product.fats]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Ошибка добавления продукта:', error);
    return null;
  }
};

export const deleteProduct = async (id: number): Promise<boolean> => {
  if (!db) {
    await initDatabase();
  }
  if (!db) return false;

  try {
    await db.runSQLAsync('DELETE FROM products WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('Ошибка удаления продукта:', error);
    return false;
  }
};

// Функции для работы с пользователями
export const registerUser = async (name: string, email: string, password: string): Promise<number | null> => {
  // Для веб-версии используем localStorage
  if (Platform.OS === 'web') {
    try {
      const usersKey = 'diet_app_users';
      const usersJson = localStorage.getItem(usersKey);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];

      // Проверяем, существует ли пользователь с таким email
      const existing = users.find(u => u.email === email);
      if (existing) {
        return null; // Пользователь уже существует
      }

      // Создаем нового пользователя
      const newUser: User = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email,
        password, // В реальном приложении здесь должен быть хеш пароля
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem(usersKey, JSON.stringify(users));
      return newUser.id;
    } catch (error) {
      console.error('Ошибка регистрации пользователя (web):', error);
      return null;
    }
  }

  if (!db) {
    await initDatabase();
  }
  if (!db) return null;

  try {
    // Проверяем, существует ли пользователь с таким email
    const existing = await db.getFirstAsync<User>(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (existing) {
      return null; // Пользователь уже существует
    }

    const result = await db.runSQLAsync(
      'INSERT INTO users (name, email, password, createdAt) VALUES (?, ?, ?, ?)',
      [name, email, password, new Date().toISOString()]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Ошибка регистрации пользователя:', error);
    return null;
  }
};

export const loginUser = async (email: string, password: string): Promise<User | null> => {
  // Для веб-версии используем localStorage
  if (Platform.OS === 'web') {
    try {
      const usersKey = 'diet_app_users';
      const usersJson = localStorage.getItem(usersKey);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];

      const user = users.find(u => u.email === email && u.password === password);
      return user || null;
    } catch (error) {
      console.error('Ошибка входа (web):', error);
      return null;
    }
  }

  if (!db) {
    await initDatabase();
  }
  if (!db) return null;

  try {
    const user = await db.getFirstAsync<User>(
      'SELECT * FROM users WHERE email = ? AND password = ?',
      [email, password]
    );
    return user || null;
  } catch (error) {
    console.error('Ошибка входа:', error);
    return null;
  }
};

export const getUserById = async (id: number): Promise<User | null> => {
  // Для веб-версии используем localStorage
  if (Platform.OS === 'web') {
    try {
      const usersKey = 'diet_app_users';
      const usersJson = localStorage.getItem(usersKey);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];

      const user = users.find(u => u.id === id);
      return user || null;
    } catch (error) {
      console.error('Ошибка получения пользователя (web):', error);
      return null;
    }
  }

  if (!db) {
    await initDatabase();
  }
  if (!db) return null;

  try {
    const user = await db.getFirstAsync<User>(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );
    return user || null;
  } catch (error) {
    console.error('Ошибка получения пользователя:', error);
    return null;
  }
};

export const updateUser = async (id: number, updates: Partial<User>): Promise<boolean> => {
  // Для веб-версии используем localStorage
  if (Platform.OS === 'web') {
    try {
      const usersKey = 'diet_app_users';
      const usersJson = localStorage.getItem(usersKey);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];

      const userIndex = users.findIndex(u => u.id === id);
      if (userIndex === -1) return false;

      users[userIndex] = { ...users[userIndex], ...updates };
      localStorage.setItem(usersKey, JSON.stringify(users));
      return true;
    } catch (error) {
      console.error('Ошибка обновления пользователя (web):', error);
      return false;
    }
  }

  if (!db) {
    await initDatabase();
  }
  if (!db) return false;

  try {
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.email !== undefined) {
      fields.push('email = ?');
      values.push(updates.email);
    }
    if (updates.avatar !== undefined) {
      fields.push('avatar = ?');
      values.push(updates.avatar);
    }
    if (updates.password !== undefined) {
      fields.push('password = ?');
      values.push(updates.password);
    }

    if (fields.length === 0) return false;

    values.push(id);
    await db.runSQLAsync(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return true;
  } catch (error) {
    console.error('Ошибка обновления пользователя:', error);
    return false;
  }
};

// Функция для сброса регистрации (удаление всех пользователей)
export const clearAllUsers = async (): Promise<boolean> => {
  // Для веб-версии используем localStorage
  if (Platform.OS === 'web') {
    try {
      localStorage.removeItem('diet_app_users');
      return true;
    } catch (error) {
      console.error('Ошибка очистки пользователей (web):', error);
      return false;
    }
  }

  if (!db) {
    await initDatabase();
  }
  if (!db) return false;  try {
    await db.runSQLAsync('DELETE FROM users', []);
    return true;
  } catch (error) {
    console.error('Ошибка очистки пользователей:', error);
    return false;
  }
};

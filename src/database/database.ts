import * as SQLite from 'expo-sqlite';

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

export const initDatabase = async (): Promise<void> => {
  try {
    db = await SQLite.openDatabaseAsync('diet_app.db');
    
    // Создаем таблицу пользователей
    await db.execAsync(`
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
    await db.execAsync(`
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
    { name: 'parme сыр пармезан', calories: 431, protein: 38, carbs: 4.1, fats: 29 },
    { name: 'сыр пормезан', calories: 431, protein: 38, carbs: 4.1, fats: 29 },
    { name: 'сыр президент', calories: 350, protein: 25, carbs: 2, fats: 27 },
    { name: 'president сыр', calories: 350, protein: 25, carbs: 2, fats: 27 },
    { name: 'куриное мясо (обжиг, жареное, вареное)', calories: 239, protein: 27, carbs: 0, fats: 14 },
    { name: 'сухой жареный соленый арахис', calories: 585, protein: 24, carbs: 22, fats: 50 },
    { name: 'арахис', calories: 567, protein: 26, carbs: 16, fats: 49 },
    { name: 'barilla спагетти', calories: 351, protein: 12, carbs: 71, fats: 1.5 },
    { name: 'barilla макароны спагетти', calories: 351, protein: 12, carbs: 71, fats: 1.5 },
    { name: 'филе куриное жареное с маслом', calories: 239, protein: 27, carbs: 0, fats: 14 },
    { name: 'куриное филе', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { name: 'фундук', calories: 628, protein: 15, carbs: 17, fats: 61 },
    { name: 'миндаль', calories: 579, protein: 21, carbs: 22, fats: 50 },
    { name: 'яйцо куриное', calories: 157, protein: 13, carbs: 0.7, fats: 11 },
    { name: 'молоко 2.5%', calories: 52, protein: 2.8, carbs: 4.7, fats: 2.5 },
    { name: 'овсянка', calories: 389, protein: 17, carbs: 66, fats: 7 },
    { name: 'банан', calories: 89, protein: 1.1, carbs: 23, fats: 0.3 },
    { name: 'яблоко', calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
    { name: 'рис белый вареный', calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
    { name: 'гречка вареная', calories: 101, protein: 4, carbs: 20, fats: 1 },
    { name: 'лосось', calories: 208, protein: 20, carbs: 0, fats: 13 },
    { name: 'тунец консервированный', calories: 184, protein: 30, carbs: 0, fats: 6 },
    { name: 'творог 5%', calories: 121, protein: 16, carbs: 3, fats: 5 },
    { name: 'йогурт греческий', calories: 59, protein: 10, carbs: 3.6, fats: 0.4 },
    { name: 'авокадо', calories: 160, protein: 2, carbs: 9, fats: 15 },
  ];

  const insertQuery = `
    INSERT INTO products (name, calories, protein, carbs, fats)
    VALUES (?, ?, ?, ?, ?)
  `;

  for (const product of initialProducts) {
    try {
      await db.runAsync(
        insertQuery,
        product.name,
        product.calories,
        product.protein,
        product.carbs,
        product.fats
      );
    } catch (error) {
      // Игнорируем ошибки дубликатов
      console.log(`Продукт ${product.name} уже существует`);
    }
  }
};

export const searchProducts = async (query: string): Promise<Product[]> => {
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
  if (!db) {
    await initDatabase();
  }
  if (!db) return [];

  try {
    const results = await db.getAllAsync<Product>(
      'SELECT * FROM products ORDER BY name LIMIT 100'
    );
    return results || [];
  } catch (error) {
    console.error('Ошибка получения продуктов:', error);
    return [];
  }
};

export const getProductById = async (id: number): Promise<Product | null> => {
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
    const result = await db.runAsync(
      'INSERT INTO products (name, calories, protein, carbs, fats) VALUES (?, ?, ?, ?, ?)',
      product.name,
      product.calories,
      product.protein,
      product.carbs,
      product.fats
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
    await db.runAsync('DELETE FROM products WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('Ошибка удаления продукта:', error);
    return false;
  }
};

// Функции для работы с пользователями
export const registerUser = async (name: string, email: string, password: string): Promise<number | null> => {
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

    const result = await db.runAsync(
      'INSERT INTO users (name, email, password, createdAt) VALUES (?, ?, ?, ?)',
      name,
      email,
      password, // В реальном приложении здесь должен быть хеш пароля
      new Date().toISOString()
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Ошибка регистрации пользователя:', error);
    return null;
  }
};

export const loginUser = async (email: string, password: string): Promise<User | null> => {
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
    await db.runAsync(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      ...values
    );
    return true;
  } catch (error) {
    console.error('Ошибка обновления пользователя:', error);
    return false;
  }
};


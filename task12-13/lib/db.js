import path from 'path';
import Database from 'better-sqlite3';

// на Vercel писать можно только в /tmp
const file = process.env.VERCEL ? '/tmp/database.sqlite' : path.join(process.cwd(), 'database.sqlite');

function open() {
  const db = new Database(file);
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
    );
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      category_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      comment TEXT,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `);
  if (db.prepare('SELECT COUNT(*) AS total FROM categories').get().total === 0) {
    const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
    insert.run('Еда', 'expense');
    insert.run('Транспорт', 'expense');
    insert.run('Зарплата', 'income');
  }
  return db;
}

// одно соединение на приложение (globalThis переживает перезагрузку кода в dev)
const db = globalThis.zenDb ?? (globalThis.zenDb = open());
export default db;

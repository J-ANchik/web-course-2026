const path = require('path');
const Database = require('better-sqlite3');

// SQLite — это просто файл. Если его нет, он создастся сам
const db = new Database(path.join(__dirname, 'database.sqlite'));
db.pragma('foreign_keys = ON'); // в SQLite проверка внешних ключей по умолчанию выключена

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

const { total } = db.prepare('SELECT COUNT(*) AS total FROM categories').get();
if (total === 0) {
  const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
  insert.run('Еда', 'expense');
  insert.run('Транспорт', 'expense');
  insert.run('Зарплата', 'income');
}

module.exports = db;

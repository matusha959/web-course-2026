const Database = require('better-sqlite3');
const db = new Database('database.sqlite');

// Создание таблиц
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

// Добавление стартовых категорий, если их нет
const categoryCount = db.prepare('SELECT COUNT(*) as count FROM categories').get().count;
if (categoryCount === 0) {
  const insertCategory = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
  insertCategory.run('Зарплата', 'income');
  insertCategory.run('Еда', 'expense');
  insertCategory.run('Транспорт', 'expense');
}

module.exports = db;
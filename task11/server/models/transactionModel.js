const db = require('../db');

exports.getAll = (filters) => {
  let query = `
    SELECT t.id, t.amount, t.category_id, t.date, t.comment, c.name as category_name, c.type as category_type 
    FROM transactions t
    JOIN categories c ON t.category_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (filters.category_id) {
    query += ' AND t.category_id = ?';
    params.push(filters.category_id);
  }
  if (filters.type) {
    query += ' AND c.type = ?';
    params.push(filters.type);
  }
  if (filters.from) {
    query += ' AND t.date >= ?';
    params.push(filters.from);
  }
  if (filters.to) {
    query += ' AND t.date <= ?';
    params.push(filters.to);
  }

  query += ' ORDER BY t.date DESC';
  return db.prepare(query).all(params);
};

exports.create = (data) => {
  const stmt = db.prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)');
  return stmt.run(data.amount, data.category_id, data.date, data.comment);
};

exports.update = (id, data) => {
  const stmt = db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?');
  return stmt.run(data.amount, data.category_id, data.date, data.comment, id);
};

exports.delete = (id) => {
  return db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
};
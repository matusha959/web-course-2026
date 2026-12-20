const transactionModel = require('../models/transactionModel');
const db = require('../db');

exports.getTransactions = (req, res) => {
  try {
    const transactions = transactionModel.getAll(req.query);
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: "Ошибка при получении транзакций" });
  }
};

exports.createTransaction = (req, res) => {
  try {
    const { amount, category_id, date, comment } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Сумма должна быть больше 0" });
    }
    
    const category = db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
    if (!category) {
      return res.status(400).json({ error: "Указанная категория не существует" });
    }

    const result = transactionModel.create({ amount, category_id, date, comment });
    res.status(201).json({ id: result.lastInsertRowid, message: "Создано" });
  } catch (error) {
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
};

exports.updateTransaction = (req, res) => {
  try {
    const { id } = req.params;
    const { amount, category_id, date, comment } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Сумма должна быть больше 0" });
    }

    const result = transactionModel.update(id, { amount, category_id, date, comment });
    if (result.changes === 0) {
      return res.status(404).json({ error: "Транзакция не найдена" });
    }
    res.json({ message: "Обновлено" });
  } catch (error) {
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
};

exports.deleteTransaction = (req, res) => {
  try {
    const { id } = req.params;
    const result = transactionModel.delete(id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Транзакция не найдена" });
    }
    res.json({ message: "Удалено" });
  } catch (error) {
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
};
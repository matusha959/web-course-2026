const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const db = require('../db');

// Роуты для категорий (простая логика, можно оставить тут)
router.get('/categories', (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM categories').all());
  } catch (e) {
    res.status(500).json({ error: "Ошибка сервера" });
  }
});


router.get('/categories/:id', (req, res) => {
  try {
    const { id } = req.params;
    const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(id);

    if (!category) {
      return res.status(404).json({ error: "Категория не найдена" });
    }

    res.json(category);
  } catch (e) {
    res.status(500).json({ error: "Ошибка сервера" });
  }
});


router.post('/categories', (req, res) => {
  try {
    const { name, type } = req.body;
    if (!name || !['income', 'expense'].includes(type)) {
      return res.status(400).json({ error: "Неверные данные категории" });
    }
    const result = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name, type);
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (e) {
    res.status(500).json({ error: "Ошибка сервера" });
  }
});

// Роуты для транзакций (по id получать категорию)
router.get('/transactions', transactionController.getTransactions);
router.post('/transactions', transactionController.createTransaction);
router.put('/transactions/:id', transactionController.updateTransaction);
router.delete('/transactions/:id', transactionController.deleteTransaction);


module.exports = router;
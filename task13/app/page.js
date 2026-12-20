
"use client";

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({ type: '', from: '', to: '' });
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.body.className = savedTheme;
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
  };

  const loadData = useCallback(async () => {
    try {
      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      );
      const data = await api.getTransactions(activeFilters);
      setTransactions(data);
    } catch (err) {
      alert(err.message);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async (id) => {
    if (confirm('Удалить операцию?')) {
      try {
        await api.deleteTransaction(id);
        loadData();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleEdit = async (t) => {
    const newAmount = prompt('Введите новую сумму:', t.amount);
    if (newAmount === null) return;
    const newComment = prompt('Введите новый комментарий:', t.comment || '');
    if (newComment === null) return;

    try {
      await api.updateTransaction(t.id, {
        amount: parseFloat(newAmount),
        category_id: t.category_id,
        date: t.date,
        comment: newComment,
      });
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  let income = 0;
  let expense = 0;
  transactions.forEach((t) => {
    if (t.category_type === 'income') income += t.amount;
    if (t.category_type === 'expense') expense += t.amount;
  });

  return (
    <main>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <h1>Zen-Money (Next.js)</h1>
        <button id="theme-toggle" onClick={toggleTheme}>
          Сменить тему
        </button>
      </header>

      <section id="summary">
        <div>Доходы: <span>{income} BYN</span></div>
        <div>Расходы: <span>{expense} BYN</span></div>
        <div>Баланс: <span>{income - expense} BYN</span></div>
      </section>

      <section id="filters">
        <h3>Фильтры</h3>
        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="">Все типы</option>
          <option value="income">Доходы</option>
          <option value="expense">Расходы</option>
        </select>
        <input
          type="date"
          value={filters.from}
          onChange={(e) => setFilters({ ...filters, from: e.target.value })}
        />
        <input
          type="date"
          value={filters.to}
          onChange={(e) => setFilters({ ...filters, to: e.target.value })}
        />
      </section>

      <section id="transactions-list">
        {transactions.map((t) => (
          <div key={t.id} className={`transaction-card ${t.category_type}`}>
            <div>
              <strong>{t.amount} BYN</strong> - {t.category_name}
              <p>{t.date} | {t.comment || 'Без комментария'}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Link
                href={`/transaction/${t.id}`}
                style={{ marginRight: '10px', color: '#007bff' }}
              >
                Подробнее
              </Link>
              <button className="edit-btn" onClick={() => handleEdit(t)}>
                Изменить
              </button>
              <button className="delete-btn" onClick={() => handleDelete(t.id)}>
                Удалить
              </button>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
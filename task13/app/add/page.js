"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function AddPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  
  const [transactionData, setTransactionData] = useState({ amount: '', category_id: '', date: '', comment: '' });
  const [categoryData, setCategoryData] = useState({ name: '', type: 'expense' });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await api.getCategories();
      setCategories(data);
    } catch (err) { alert(err.message); }
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    if (!transactionData.category_id || transactionData.amount <= 0) {
      return alert('Заполните поля корректно');
    }
    try {
      await api.addTransaction({
        ...transactionData,
        amount: parseFloat(transactionData.amount),
        category_id: parseInt(transactionData.category_id)
      });
      router.push('/'); // Возвращаемся на главную
    } catch (err) { alert(err.message); }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await api.addCategory(categoryData);
      setCategoryData({ name: '', type: 'expense' });
      loadCategories();
      alert('Категория добавлена');
    } catch (err) { alert(err.message); }
  };

  return (
    <main>
      <h1>Добавление данных</h1>
      <section id="forms">
        
        <form onSubmit={handleAddTransaction}>
          <h3>Добавить операцию</h3>
          <input type="number" placeholder="Сумма" step="0.01" required 
            value={transactionData.amount} onChange={e => setTransactionData({...transactionData, amount: e.target.value})} />
          <select required value={transactionData.category_id} onChange={e => setTransactionData({...transactionData, category_id: e.target.value})}>
            <option value="">Выберите категорию</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.type === 'income' ? 'Доход' : 'Расход'})</option>
            ))}
          </select>
          <input type="date" required value={transactionData.date} onChange={e => setTransactionData({...transactionData, date: e.target.value})} />
          <input type="text" placeholder="Комментарий" value={transactionData.comment} onChange={e => setTransactionData({...transactionData, comment: e.target.value})} />
          <button type="submit">Добавить</button>
        </form>

        <form onSubmit={handleAddCategory}>
          <h3>Новая категория</h3>
          <input type="text" placeholder="Название" required value={categoryData.name} onChange={e => setCategoryData({...categoryData, name: e.target.value})} />
          <select required value={categoryData.type} onChange={e => setCategoryData({...categoryData, type: e.target.value})}>
            <option value="income">Доход</option>
            <option value="expense">Расход</option>
          </select>
          <button type="submit">Создать</button>
        </form>

      </section>
    </main>
  );
}
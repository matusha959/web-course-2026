const BASE_URL = '/api';

export const api = {
  getCategories: async () => {
    const res = await fetch(`${BASE_URL}/categories`);
    if (!res.ok) throw new Error('Ошибка загрузки категорий');
    return res.json();
  },
  
  addCategory: async (data) => {
    const res = await fetch(`${BASE_URL}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Ошибка создания категории');
    return res.json();
  },

  getTransactions: async (filters = {}) => {
    const query = new URLSearchParams(filters).toString();
    const res = await fetch(`${BASE_URL}/transactions?${query}`);
    if (!res.ok) throw new Error('Ошибка загрузки транзакций');
    return res.json();
  },

  getTransactionById: async (id) => {
    const res = await fetch(`${BASE_URL}/transactions/${id}`);
    if (!res.ok) throw new Error('Ошибка загрузки транзакции');
    return res.json();
  },

  addTransaction: async (data) => {
    const res = await fetch(`${BASE_URL}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Ошибка создания');
    }
    return res.json();
  },

  updateTransaction: async (id, data) => {
    const res = await fetch(`${BASE_URL}/transactions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Ошибка обновления');
    }
    return res.json();
  },

  deleteTransaction: async (id) => {
    const res = await fetch(`${BASE_URL}/transactions/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Ошибка удаления');
    return res.json();
  }
};
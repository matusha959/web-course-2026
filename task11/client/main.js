import { api } from './api.js';
import { ui } from './ui.js';

let currentFilters = JSON.parse(localStorage.getItem('filters')) || {};

document.addEventListener('DOMContentLoaded', async () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  ui.applyTheme(savedTheme);
  
  if (currentFilters.type) document.getElementById('filter-type').value = currentFilters.type;
  if (currentFilters.from) document.getElementById('filter-from').value = currentFilters.from;
  if (currentFilters.to) document.getElementById('filter-to').value = currentFilters.to;

  await loadData();

  document.getElementById('transaction-form').addEventListener('submit', handleAddTransaction);
  document.getElementById('category-form').addEventListener('submit', handleAddCategory);
  document.getElementById('apply-filters').addEventListener('click', handleFilter);
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  
  // Обработчик кликов по списку транзакций (делегирование событий)
  document.getElementById('transactions-list').addEventListener('click', async (e) => {
    
    // Обработка УДАЛЕНИЯ
    if (e.target.classList.contains('delete-btn')) {
      const id = e.target.dataset.id;
      if (confirm('Удалить операцию?')) {
        try {
          await api.deleteTransaction(id);
          await loadData();
        } catch (err) { ui.showError(err.message); }
      }
    }

    // Обработка РЕДАКТИРОВАНИЯ
    if (e.target.classList.contains('edit-btn')) {
      const btn = e.target;
      const id = btn.dataset.id;
      
      const newAmount = prompt('Введите новую сумму:', btn.dataset.amount);
      if (newAmount === null) return; // Если нажали "Отмена"
      
      const newComment = prompt('Введите новый комментарий:', btn.dataset.comment);
      if (newComment === null) return; // Если нажали "Отмена"

      // Собираем объект данных. Категорию и дату оставляем старыми.
      const data = {
        amount: parseFloat(newAmount),
        category_id: parseInt(btn.dataset.category), 
        date: btn.dataset.date,
        comment: newComment
      };

      try {
        await api.updateTransaction(id, data); // Вызываем метод PUT
        await loadData(); // Перерисовываем список с новыми данными
      } catch (err) { 
        ui.showError(err.message); 
      }
    }
  });
});

async function loadData() {
  try {
    const categories = await api.getCategories();
    ui.renderCategories(categories, 'category-id');

    const transactions = await api.getTransactions(currentFilters);
    ui.renderTransactions(transactions);
    ui.renderSummary(transactions);
  } catch (err) {
    ui.showError(err.message);
  }
}

async function handleAddTransaction(e) {
  e.preventDefault();
  const data = {
    amount: parseFloat(document.getElementById('amount').value),
    category_id: parseInt(document.getElementById('category-id').value),
    date: document.getElementById('date').value,
    comment: document.getElementById('comment').value
  };

  if (!data.category_id || data.amount <= 0) {
    return ui.showError('Заполните поля корректно');
  }

  try {
    await api.addTransaction(data);
    e.target.reset();
    await loadData();
  } catch (err) {
    ui.showError(err.message);
  }
}

async function handleAddCategory(e) {
  e.preventDefault();
  const data = {
    name: document.getElementById('category-name').value,
    type: document.getElementById('category-type').value
  };
  try {
    await api.addCategory(data);
    e.target.reset();
    await loadData();
  } catch (err) {
    ui.showError(err.message);
  }
}

function handleFilter() {
  currentFilters = {
    type: document.getElementById('filter-type').value,
    from: document.getElementById('filter-from').value,
    to: document.getElementById('filter-to').value
  };
  Object.keys(currentFilters).forEach(key => !currentFilters[key] && delete currentFilters[key]);
  
  localStorage.setItem('filters', JSON.stringify(currentFilters));
  loadData();
}

function toggleTheme() {
  const newTheme = document.body.className === 'dark' ? 'light' : 'dark';
  ui.applyTheme(newTheme);
  localStorage.setItem('theme', newTheme);
}
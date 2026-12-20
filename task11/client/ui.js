export const ui = {
  renderCategories: (categories, selectId) => {
    const select = document.getElementById(selectId);
    select.innerHTML = '<option value="">Выберите категорию</option>' + 
      categories.map(c => `<option value="${c.id}">${c.name} (${c.type === 'income' ? 'Доход' : 'Расход'})</option>`).join('');
  },

  renderTransactions: (transactions) => {
    const container = document.getElementById('transactions-list');
    
    container.innerHTML = transactions.map(t => `
      <div class="transaction-card ${t.category_type}">
        <div>
          <!-- Заменили на BYN -->
          <strong>${t.amount} BYN</strong> - ${t.category_name}
          <p>${t.date} | ${t.comment || 'Без комментария'}</p>
        </div>
        <div>
          <button class="edit-btn" 
                  data-id="${t.id}" 
                  data-amount="${t.amount}" 
                  data-category="${t.category_id}" 
                  data-date="${t.date}" 
                  data-comment="${t.comment || ''}">Изменить</button>
          <button class="delete-btn" data-id="${t.id}">Удалить</button>
        </div>
      </div>
    `).join('');
  },

  renderSummary: (transactions) => {
    let income = 0;
    let expense = 0;
    
    transactions.forEach(t => {
      if (t.category_type === 'income') income += t.amount;
      if (t.category_type === 'expense') expense += t.amount;
    });

    document.getElementById('total-income').textContent = `${income} BYN`;
    document.getElementById('total-expense').textContent = `${expense} BYN`;
    document.getElementById('total-balance').textContent = `${income - expense} BYN`;
  },

  showError: (msg) => alert(msg),

  applyTheme: (theme) => {
    document.body.className = theme;
  }
};
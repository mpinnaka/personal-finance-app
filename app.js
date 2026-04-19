const CATEGORIES = {
  income:  ['Salary', 'Freelance', 'Gift', 'Other Income'],
  expense: ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other'],
};

const typeEl     = document.getElementById('type');
const categoryEl = document.getElementById('category');

function populateCategories(type) {
  categoryEl.innerHTML = '<option value="">Select category</option>';
  if (!type) return;
  CATEGORIES[type].forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    categoryEl.appendChild(opt);
  });
}

typeEl.addEventListener('change', () => populateCategories(typeEl.value));

// ── Storage ──────────────────────────────────────────
const STORAGE_KEY = 'pf_transactions';

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    // localStorage unavailable (e.g. file:// in strict browsers)
  }
}

// ── Data ─────────────────────────────────────────────
let transactions = load();

// ── Form ─────────────────────────────────────────────
const form     = document.getElementById('transaction-form');
const amountEl = document.getElementById('amount');
const dateEl   = document.getElementById('date');
const noteEl   = document.getElementById('note');

// Default date to today
dateEl.value = new Date().toISOString().slice(0, 10);

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm()) return;

  const transaction = {
    id:       crypto.randomUUID(),
    type:     typeEl.value,
    amount:   parseFloat(amountEl.value),
    category: categoryEl.value,
    date:     dateEl.value,
    note:     noteEl.value.trim(),
  };

  transactions.unshift(transaction);
  save();
  resetForm();
  render();
});

function validateForm() {
  let valid = true;
  [typeEl, amountEl, categoryEl, dateEl].forEach(el => el.classList.remove('error'));

  if (!typeEl.value)                          { typeEl.classList.add('error');     valid = false; }
  if (!amountEl.value || +amountEl.value <= 0){ amountEl.classList.add('error');   valid = false; }
  if (!categoryEl.value)                      { categoryEl.classList.add('error'); valid = false; }
  if (!dateEl.value)                          { dateEl.classList.add('error');     valid = false; }

  return valid;
}

function resetForm() {
  form.reset();
  populateCategories('');
  dateEl.value = new Date().toISOString().slice(0, 10);
  [typeEl, amountEl, categoryEl, dateEl].forEach(el => el.classList.remove('error'));
}

// ── Render ───────────────────────────────────────────
const listEl = document.getElementById('transaction-list');

const incomeEl  = document.getElementById('total-income');
const expenseEl = document.getElementById('total-expenses');
const balanceEl = document.getElementById('total-balance');
const balanceCard = document.querySelector('.card--balance');

function render() {
  renderList();
  renderSummary();
}

function renderSummary() {
  const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance      = totalIncome - totalExpense;

  incomeEl.textContent  = `$${totalIncome.toFixed(2)}`;
  expenseEl.textContent = `$${totalExpense.toFixed(2)}`;
  balanceEl.textContent = `$${Math.abs(balance).toFixed(2)}${balance < 0 ? ' (-)' : ''}`;

  balanceCard.classList.toggle('negative', balance < 0);
}

function renderList() {
  if (transactions.length === 0) {
    listEl.innerHTML = '<p class="empty-state">No transactions yet. Add one above.</p>';
    return;
  }

  listEl.innerHTML = transactions.map(t => `
    <div class="transaction-item" data-id="${t.id}">
      <span class="transaction-date">${formatDate(t.date)}</span>
      <span class="badge badge--${t.type}">${t.type}</span>
      <span class="transaction-category">${t.category}</span>
      <span class="transaction-note">${t.note || '—'}</span>
      <span class="transaction-amount transaction-amount--${t.type}">
        ${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)}
      </span>
      <span class="transaction-actions">
        <button class="btn btn--delete" data-id="${t.id}">Delete</button>
      </span>
    </div>
  `).join('');
}

// ── Delete ───────────────────────────────────────────
listEl.addEventListener('click', e => {
  const btn = e.target.closest('.btn--delete');
  if (!btn) return;
  if (!confirm('Delete this transaction?')) return;
  transactions = transactions.filter(t => t.id !== btn.dataset.id);
  save();
  render();
});

function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return new Date(+y, +m - 1, +d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ── Init ─────────────────────────────────────────────
render();

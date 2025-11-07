const balanceEl = document.getElementById('balance');
const descriptionEl = document.getElementById('description');
const amountEl = document.getElementById('amount');
const typeEl = document.getElementById('type');
const addBtn = document.getElementById('addBtn');
const transactionListEl = document.getElementById('transaction-list');

const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const incomeBar = document.getElementById('income-bar');
const expenseBar = document.getElementById('expense-bar');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function updateBalance() {
  let income = 0;
  let expense = 0;

  transactions.forEach(tx => {
    if (tx.type === 'income') income += tx.amount;
    else expense += tx.amount;
  });

  const balance = income - expense;
  balanceEl.textContent = `${balance.toFixed(2)} so'm`;
  totalIncomeEl.textContent = `${income.toFixed(2)} so'm`;
  totalExpenseEl.textContent = `${expense.toFixed(2)} so'm`;

  const total = income + expense;
  const incomePercent = total ? (income / total) * 100 : 0;
  const expensePercent = total ? (expense / total) * 100 : 0;

  incomeBar.style.setProperty('--progress', `${incomePercent}%`);
  expenseBar.style.setProperty('--progress', `${expensePercent}%`);
}

function renderTransaction(tx) {
  const li = document.createElement('li');
  li.classList.add(tx.type);
  li.innerHTML = `
    <span>${tx.desc}</span>
    <span>${tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)} so'm</span>
    <button class="delete-btn">❌</button>
  `;

  li.querySelector('.delete-btn').addEventListener('click', () => {
    transactions = transactions.filter(t => t !== tx);
    saveAndRender();
  });

  transactionListEl.appendChild(li);
}

function addTransaction(e) {
  e.preventDefault();
  const desc = descriptionEl.value.trim();
  const amount = parseFloat(amountEl.value);
  const type = typeEl.value;

  if (desc === '' || isNaN(amount) || amount <= 0) return;

  const transaction = { desc, amount, type };
  transactions.push(transaction);

  saveAndRender();

  descriptionEl.value = '';
  amountEl.value = '';
}

function saveAndRender() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
  transactionListEl.innerHTML = '';
  transactions.forEach(renderTransaction);
  updateBalance();
}

addBtn.addEventListener('click', addTransaction);

saveAndRender();

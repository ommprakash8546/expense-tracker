import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
  const savedTransactions = localStorage.getItem('expenseTrackerTransactions')

  if (savedTransactions) {
    setTransactions(JSON.parse(savedTransactions))
  }
}, [])

useEffect(() => {
  if (transactions.length > 0) {
    localStorage.setItem(
      'expenseTrackerTransactions',
      JSON.stringify(transactions)
    )
  }
}, [transactions])

  const addTransaction = () => {
  if (description.trim() === '' || amount === '') {
    return
  }

  const numericAmount = Number(amount)

  const finalAmount =
    type === 'expense'
      ? -Math.abs(numericAmount)
      : Math.abs(numericAmount)

  const newTransaction = {
    id: Date.now(),
    description: description,
    amount: finalAmount,
    type: type
  }

  setTransactions([...transactions, newTransaction])

  setDescription('')
  setAmount('')
}
  const income = transactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((total, transaction) => total + transaction.amount, 0)

const expense = transactions
  .filter((transaction) => transaction.amount < 0)
  .reduce((total, transaction) => total + Math.abs(transaction.amount), 0)

const balance = income - expense

  return (
    <div className="app">

      <div className="app-header">
  <div className="header-icon">₹</div>

  <div>
    <h1>Expense Tracker</h1>
    <p className="subtitle">
      Track your income and expenses
    </p>
  </div>
</div>

     <div className="balance-card">
  <p>YOUR BALANCE</p>
  <h2>₹{balance.toFixed(2)}</h2>
</div>

      <div className="summary-card income-summary">
  <p>INCOME</p>
  <h3>₹{income.toFixed(2)}</h3>
</div>

<div className="summary-card expense-summary">
  <p>EXPENSE</p>
  <h3>₹{expense.toFixed(2)}</h3>
</div>

      <div className="transaction-form">

        <h2>Add New Transaction</h2>

        <label>Description</label>

<input
  type="text"
  placeholder="e.g. Salary, Food, Rent"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
/>

<label>Amount</label>

<input
  type="number"
  placeholder="Enter amount"
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
/>

<label>Transaction Type</label>

<select
  value={type}
  onChange={(e) => setType(e.target.value)}
>
  <option value="expense">Expense</option>
  <option value="income">Income</option>
</select>

        <button onClick={addTransaction}>
          Add Transaction
        </button>

      </div>

      <div className="history">

        <h2>Transaction History</h2>

        {transactions.length === 0 ? (

          <p className="empty-message">
            No transactions yet.
          </p>

        ) : (

          <div className="transaction-list">

            {transactions.map((transaction) => (

              <div
  className={`transaction-item ${
    transaction.type === 'income'
      ? 'income-item'
      : 'expense-item'
  }`}
  key={transaction.id}
>

                <span>
                  {transaction.description}
                </span>

                <div className="transaction-right">

  <strong>
  {transaction.type === 'income' ? '+' : '-'}
  ₹{Math.abs(transaction.amount).toFixed(2)}
</strong>

  <button
    className="delete-button"
    onClick={() => {
      setTransactions(
        transactions.filter(
          (item) => item.id !== transaction.id
        )
      )
    }}
  >
    Delete
  </button>

</div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}

export default App
import { useState } from 'react'

import './App.css'
import ExpenseForm from './components/ExpenseForm'
import TableExpense from './components/TableExpense'
import Expensedata from './Expensedata'
import axios from 'axios'
function App() {
  const [expense, setExpense] = useState({
    title: '',
    category: '',
    amount: '',
    _id:""
  })
  const [expenses, setExpenses] = useState([]);
  let getAllExpenses = () => {
      axios.get("http://localhost:8000/User/get")
        .then((res) => {
          return res.data
        })
        .then((finalData) => {
          if (finalData.status) {
            setExpenses(finalData.objtores)
          }
        })
    }
  let totalAmount = 0;

  for (let i = 0; i < Expensedata.length; i++) {
    totalAmount += Expensedata[i].amount;
  }
  const [total, setTotal] = useState(totalAmount);


  return (

    <main>

      <h1>Track Your Expense</h1>
      <div className="expense-tracker">
        <ExpenseForm setExpenses={setExpenses} setTotal={setTotal} total={total} getAllExpenses={getAllExpenses}
        expense={expense} setExpense={setExpense} />
        <TableExpense expenses={expenses} total={total} setExpenses={setExpenses} getAllExpenses={getAllExpenses} setExpense={setExpense} />

      </div>
    </main>

  )
}

export default App

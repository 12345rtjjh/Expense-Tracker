import axios from 'axios';
import { useEffect} from 'react'
import { useState } from 'react';

export default function ({ setExpenses,getAllExpenses,expense,setExpense }) {
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(expense._id){
      await axios.put(`http://localhost:8000/update/${expense._id}`,expense)
      getAllExpenses()

      .then((res)=>{
        
      }).catch((error)=>{
        alert("error",error)
        })
    }
    else{


    await axios.post("http://localhost:8000/User/send", expense);
    setExpenses((prevState) => [
      ...prevState,
      { ...expense }

    ])
    // to reload the data or recall the data
    getAllExpenses()

    setExpense({
      title: '',
      category: '',
      amount: ''
    })


  }
}
  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense((prevState) => (
      {
        ...prevState,
        [name]: value
      }))
  }
  useEffect(() => {
    getAllExpenses();
  }, [])
  return (
    <>

      <form className="expense-form" onSubmit={handleSubmit}>
        <div className="input-container">
          <label htmlFor="title">Title</label>

          <input className="title-input" id="title"
            name="title"
            value={expense.title}
            onChange={handleChange}
            required

          />
        
        </div>
        <div className="input-container">
          <label htmlFor="category">Category</label>

          <select className="category-input" id='category'
            name="category"
            value={expense.category}
            onChange={handleChange}
            required
          >
            <option value="" hidden>Select category</option>
            <option value="Grocery">Grocery</option>
            <option value="Clothes">Clothes</option>
            <option value="Bills">Bills</option>
            <option value="Education">Education</option>
            <option value="Medicine">Medicine</option>

          </select>
        </div>
        <div className="input-container">
          <label htmlFor="amount">Amount</label>
          <input className="amount-input"id="amount" type='number'
            name="amount"
            value={expense.amount}
            onChange={handleChange}
            required
          />
        </div>
        <button className="add-btn">
          {expense._id ? 'update': 'Add'}
        </button>
      </form>
    </>
  )
}

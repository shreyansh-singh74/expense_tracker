import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddExpense({ onAdd, getAuthHeaders }) {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const headers = getAuthHeaders ? getAuthHeaders() : { 'Content-Type': 'application/json' };
      const response = await fetch('/api/expenses', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        onAdd();
        navigate('/');
      } else {
        const error = await response.json();
        alert('Error adding expense: ' + error.error);
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Error adding expense');
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <h1>Add New Expense</h1>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          name="title"
          id="title"
          placeholder="Enter expense title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label htmlFor="amount">Amount (₹)</label>
        <input
          type="number"
          name="amount"
          id="amount"
          placeholder="0.00"
          value={formData.amount}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
        />

        <label htmlFor="category">Category</label>
        <select
          name="category"
          id="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="category-select-input"
        >
          <option value="">Select a category</option>
          <option value="Food">Food</option>
          <option value="Transportation">Transportation</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Education">Education</option>
          <option value="Other">Other</option>
        </select>

        <label htmlFor="date">Date</label>
        <input
          type="date"
          name="date"
          id="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
}

export default AddExpense;


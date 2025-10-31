import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditExpense({ onUpdate, getAuthHeaders }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const headers = getAuthHeaders ? getAuthHeaders() : {};
        const response = await fetch(`/api/expenses/${id}`, {
          headers: headers
        });
        if (response.ok) {
          const expense = await response.json();
          setFormData({
            title: expense.title,
            amount: expense.amount,
            category: expense.category,
            date: new Date(expense.date).toISOString().split('T')[0],
          });
        } else {
          alert('Error loading expense');
          navigate('/');
        }
      } catch (error) {
        console.error('Error fetching expense:', error);
        alert('Error loading expense');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchExpense();
  }, [id, navigate, getAuthHeaders]);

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
      const response = await fetch(`/api/expenses/${id}`, {
        method: 'PUT',
        headers: headers,
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        onUpdate();
        navigate('/');
      } else {
        const error = await response.json();
        alert('Error updating expense: ' + error.error);
      }
    } catch (error) {
      console.error('Error updating expense:', error);
      alert('Error updating expense');
    }
  };

  if (loading) {
    return (
      <div className="form-container">
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading expense...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <h1>Edit Expense</h1>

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

        <button type="submit">Update Expense</button>
      </form>
    </div>
  );
}

export default EditExpense;


import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Wallet, 
  Utensils, 
  Car, 
  Film, 
  ShoppingBag, 
  CreditCard, 
  Heart, 
  GraduationCap, 
  Package,
  Edit,
  Trash2,
  Plus,
  Inbox
} from 'lucide-react';

function ExpenseList({ expenses, total, onDelete, getAuthHeaders }) {
  // Safety check: ensure expenses is always an array
  const safeExpenses = Array.isArray(expenses) ? expenses : [];
  
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        const headers = getAuthHeaders ? getAuthHeaders() : {};
        const response = await fetch(`/api/expenses/${id}`, {
          method: 'DELETE',
          headers: headers
        });
        if (response.ok) {
          onDelete();
        } else {
          alert('Error deleting expense');
        }
      } catch (error) {
        console.error('Error deleting expense:', error);
        alert('Error deleting expense');
      }
    }
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      Food: <Utensils size={24} />,
      Transportation: <Car size={24} />,
      Entertainment: <Film size={24} />,
      Shopping: <ShoppingBag size={24} />,
      Bills: <CreditCard size={24} />,
      Healthcare: <Heart size={24} />,
      Education: <GraduationCap size={24} />,
      Other: <Package size={24} />,
    };
    return iconMap[category] || <Package size={24} />;
  };

  return (
    <div className="container">
      <div className="section-header">
        <Wallet size={32} className="section-header-icon" />
        <h1>Expense Tracker</h1>
      </div>
      
      <div className="total-display">
        <span className="total-label">Total Spent</span>
        <span className="total-amount">₹{(total || 0).toFixed(2)}</span>
      </div>

      <Link to="/add" className="add-btn">
        <Plus size={20} />
        <span>Add New Expense</span>
      </Link>

      <hr className="divider" />

      <ul className="expense-list">
        {safeExpenses.map((exp) => (
          <li key={exp._id} className="expense-item">
            <div className="expense-card">
              <div className="expense-icon">{getCategoryIcon(exp.category)}</div>
              <div className="info">
                <strong className="expense-title">{exp.title}</strong>
                <div className="expense-details">
                  <span className="expense-amount">₹{exp.amount}</span>
                  <span className="expense-category">{exp.category}</span>
                  <span className="expense-date">{new Date(exp.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}</span>
                </div>
              </div>
              <div className="actions">
                <Link to={`/edit/${exp._id}`} className="edit-btn" title="Edit">
                  <Edit size={18} />
                </Link>
                <button
                  onClick={() => handleDelete(exp._id)}
                  className="delete-btn"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </li>
        ))}
        {safeExpenses.length === 0 && (
          <li className="empty-state">
            <Inbox size={64} className="empty-icon" />
            <p>No expenses found. Add your first expense!</p>
          </li>
        )}
      </ul>
    </div>
  );
}

export default ExpenseList;


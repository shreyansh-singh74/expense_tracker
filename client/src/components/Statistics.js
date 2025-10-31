import React from 'react';
import { BarChart3, Wallet, FileText, TrendingUp, Award } from 'lucide-react';

function Statistics({ expenses, total }) {
  // Safety check: ensure expenses is always an array
  const safeExpenses = Array.isArray(expenses) ? expenses : [];
  
  // Calculate statistics
  const categoryTotals = safeExpenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const categoryCounts = safeExpenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + 1;
    return acc;
  }, {});

  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const avgExpense = safeExpenses.length > 0 ? total / safeExpenses.length : 0;

  return (
    <div className="statistics-container">
      <h3 className="statistics-title">
        <BarChart3 size={24} />
        <span>Statistics</span>
      </h3>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Wallet size={32} />
          </div>
          <div className="stat-value">₹{total ? total.toFixed(2) : '0.00'}</div>
          <div className="stat-label">Total Expenses</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FileText size={32} />
          </div>
          <div className="stat-value">{safeExpenses.length}</div>
          <div className="stat-label">Total Entries</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <TrendingUp size={32} />
          </div>
          <div className="stat-value">₹{avgExpense.toFixed(2)}</div>
          <div className="stat-label">Average Expense</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Award size={32} />
          </div>
          <div className="stat-value">{topCategory ? topCategory[0] : 'N/A'}</div>
          <div className="stat-label">Top Category</div>
        </div>
      </div>

      {Object.keys(categoryTotals).length > 0 && (
        <div className="category-breakdown">
          <h4>Category Breakdown</h4>
          <div className="category-list">
            {Object.entries(categoryTotals)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => (
                <div key={category} className="category-item">
                  <div className="category-info">
                    <span className="category-name">{category}</span>
                    <span className="category-count">{categoryCounts[category]} items</span>
                  </div>
                  <div className="category-amount">₹{amount.toFixed(2)}</div>
                  <div className="category-bar">
                    <div
                      className="category-bar-fill"
                      style={{
                        width: `${total > 0 ? (amount / total) * 100 : 0}%`,
                        backgroundColor: getCategoryColor(category),
                      }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

function getCategoryColor(category) {
  const colors = {
    Food: '#FF6B6B',
    Transportation: '#4ECDC4',
    Entertainment: '#95E1D3',
    Shopping: '#F38181',
    Bills: '#AA96DA',
    Healthcare: '#FCBAD3',
    Education: '#A8E6CF',
    Other: '#FFD93D',
  };
  return colors[category] || '#95A5A6';
}

export default Statistics;

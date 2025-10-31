import React, { useState } from 'react';
import { Search, Filter as FilterIcon, X } from 'lucide-react';

function Filter({ onFilter, expenses }) {
  const [filters, setFilters] = useState({
    category: '',
    month: '',
    search: '',
    sortBy: 'date',
  });

  const handleChange = (e) => {
    const newFilters = {
      ...filters,
      [e.target.name]: e.target.value,
    };
    setFilters(newFilters);
    // Auto-filter when category or sort changes
    if (e.target.name === 'category' || e.target.name === 'sortBy') {
      onFilter(newFilters);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleClear = () => {
    const clearedFilters = { category: '', month: '', search: '', sortBy: 'date' };
    setFilters(clearedFilters);
    onFilter(clearedFilters);
  };

  // Get unique categories from expenses
  const availableCategories = expenses && expenses.length > 0 
    ? [...new Set(expenses.map(exp => exp.category))].sort()
    : [];

  return (
    <div className="filter-container">
      <div className="section-title">
        <FilterIcon size={20} />
        <span>Filter & Search</span>
      </div>
      <form onSubmit={handleSubmit} className="filter-form">
        <div className="filter-group">
          <div className="input-wrapper">
            <Search size={18} className="input-icon" />
            <input
              type="text"
              name="search"
              placeholder="Search expenses..."
              value={filters.search}
              onChange={handleChange}
              className="search-input"
            />
          </div>
        </div>
        <div className="filter-group">
          <select
            name="category"
            value={filters.category}
            onChange={handleChange}
            className="category-select"
          >
            <option value="">All Categories</option>
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <input
            type="month"
            name="month"
            value={filters.month}
            onChange={handleChange}
            className="month-input"
          />
        </div>
        <div className="filter-group">
          <select
            name="sortBy"
            value={filters.sortBy}
            onChange={handleChange}
            className="category-select"
          >
            <option value="date">Sort by Date (Newest)</option>
            <option value="name">Sort by Name (A-Z)</option>
            <option value="amount">Sort by Amount (High-Low)</option>
            <option value="category">Sort by Category</option>
          </select>
        </div>
        <div className="filter-actions">
          <button type="submit" className="filter-btn">
            <FilterIcon size={18} />
            <span>Filter</span>
          </button>
          <button type="button" onClick={handleClear} className="clear-btn">
            <X size={18} />
            <span>Clear</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default Filter;

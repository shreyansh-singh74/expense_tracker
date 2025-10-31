import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Sun, Moon, LogOut } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import ExpenseList from './components/ExpenseList';
import AddExpense from './components/AddExpense';
import EditExpense from './components/EditExpense';
import Filter from './components/Filter';
import Statistics from './components/Statistics';
import Login from './components/Login';
import Signup from './components/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function AppContent() {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, logout, getAuthHeaders } = useAuth();
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('mode') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('mode', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const fetchExpenses = async (filters = {}) => {
    if (!isAuthenticated) return;
    
    setLoading(true);
    try {
      let url = '/api/expenses';
      const params = new URLSearchParams();
      
      if (filters.category) params.append('category', filters.category);
      if (filters.month) params.append('month', filters.month);
      if (filters.search) params.append('search', filters.search);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      
      if (params.toString()) {
        url = `/api/expenses/filter?${params.toString()}`;
      }

      const response = await fetch(url, {
        headers: getAuthHeaders()
      });
      
      if (response.status === 401) {
        logout();
        return;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setExpenses(Array.isArray(data.expenses) ? data.expenses : []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      setExpenses([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchExpenses();
    }
  }, [isAuthenticated]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="app">
      {isAuthenticated && (
        <>
          <button onClick={toggleDarkMode} className="dark-toggle">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={handleLogout} className="logout-btn" title="Logout">
            <LogOut size={20} />
          </button>
        </>
      )}
      
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <>
                <Filter onFilter={fetchExpenses} expenses={expenses} />
                <Statistics expenses={expenses} total={total} />
                {loading ? (
                  <div className="loading-container">
                    <div className="loader"></div>
                    <p>Loading expenses...</p>
                  </div>
                ) : (
                  <ExpenseList
                    expenses={expenses}
                    total={total}
                    onDelete={fetchExpenses}
                    getAuthHeaders={getAuthHeaders}
                  />
                )}
              </>
            </ProtectedRoute>
          }
        />
        <Route
          path="/add"
          element={
            <ProtectedRoute>
              <AddExpense onAdd={fetchExpenses} getAuthHeaders={getAuthHeaders} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <ProtectedRoute>
              <EditExpense onUpdate={fetchExpenses} getAuthHeaders={getAuthHeaders} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;


import React, { useState, useEffect, useMemo } from 'react';
import { User, Expense, AuthState } from './types';
import { CATEGORIES, INITIAL_EXPENSES } from './constants';
import Navbar from './components/Navbar';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authState, setAuthState] = useState<AuthState>('login');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [currentView, setCurrentView] = useState<'dashboard' | 'list' | 'add'>('dashboard');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  // Initialize data from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('tracker_user');
    const savedExpenses = localStorage.getItem('tracker_expenses');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setAuthState('authenticated');
    }

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    } else {
      setExpenses(INITIAL_EXPENSES);
    }
  }, []);

  // Persist expenses
  useEffect(() => {
    localStorage.setItem('tracker_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setAuthState('authenticated');
    localStorage.setItem('tracker_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setAuthState('login');
    localStorage.removeItem('tracker_user');
  };

  const addExpense = (newExpense: Omit<Expense, 'id' | 'createdAt' | 'userId'>) => {
    if (!user) return;
    const expense: Expense = {
      ...newExpense,
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      createdAt: new Date().toISOString(),
    };
    setExpenses(prev => [expense, ...prev]);
    setCurrentView('dashboard');
  };

  const updateExpense = (updatedData: Partial<Expense>) => {
    if (!editingExpense) return;
    setExpenses(prev => prev.map(exp => exp.id === editingExpense.id ? { ...exp, ...updatedData } : exp));
    setEditingExpense(null);
    setCurrentView('list');
  };

  const deleteExpense = (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      setExpenses(prev => prev.filter(exp => exp.id !== id));
    }
  };

  const startEditing = (expense: Expense) => {
    setEditingExpense(expense);
    setCurrentView('add');
  };

  if (authState !== 'authenticated') {
    return (
      <Auth 
        state={authState} 
        onSwitch={(s) => setAuthState(s)} 
        onLogin={handleLogin} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar 
        username={user?.username || ''} 
        onLogout={handleLogout} 
        activeView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          if (view !== 'add') setEditingExpense(null);
        }}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && (
          <Dashboard expenses={expenses} onAddClick={() => setCurrentView('add')} />
        )}

        {currentView === 'add' && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              {editingExpense ? 'Edit Expense' : 'Add New Expense'}
            </h2>
            <ExpenseForm 
              onSubmit={editingExpense ? updateExpense : addExpense} 
              onCancel={() => {
                setEditingExpense(null);
                setCurrentView(editingExpense ? 'list' : 'dashboard');
              }}
              initialData={editingExpense || undefined}
            />
          </div>
        )}

        {currentView === 'list' && (
          <ExpenseList 
            expenses={expenses} 
            onEdit={startEditing} 
            onDelete={deleteExpense} 
          />
        )}
      </main>

      {/* Persistent Floating Action Button for Mobile */}
      {currentView !== 'add' && (
        <button
          onClick={() => setCurrentView('add')}
          className="fixed bottom-6 right-6 md:hidden bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:bg-emerald-700 transition-colors z-50"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default App;

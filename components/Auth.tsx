
import React, { useState, useEffect } from 'react';
import { AuthState, User } from '../types';

interface AuthProps {
  state: AuthState;
  onSwitch: (s: AuthState) => void;
  onLogin: (u: User) => void;
}

const STORAGE_KEY = 'spendwise_users_db';

const Auth: React.FC<AuthProps> = ({ state, onSwitch, onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Clear messages when switching states
  useEffect(() => {
    setError('');
    setSuccess('');
  }, [state]);

  const getStoredUsers = (): any[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const users = getStoredUsers();

    if (state === 'register') {
      // Registration Logic
      if (!formData.username || !formData.password || !formData.email) {
        setError('All fields are required for registration.');
        return;
      }

      const userExists = users.some(u => u.username === formData.username || u.email === formData.email);
      if (userExists) {
        setError('Username or email already exists.');
        return;
      }

      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        username: formData.username,
        email: formData.email,
        password: formData.password // Note: In a real app, this would be hashed on a server
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify([...users, newUser]));
      
      setSuccess('Account created successfully! Logging you in...');
      setTimeout(() => {
        onLogin({ id: newUser.id, username: newUser.username, email: newUser.email });
      }, 1000);

    } else {
      // Login Logic
      if (!formData.username || !formData.password) {
        setError('Please enter both username and password.');
        return;
      }

      const user = users.find(u => u.username === formData.username && u.password === formData.password);
      
      if (user) {
        onLogin({ id: user.id, username: user.username, email: user.email });
      } else {
        setError('Invalid username or password.');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-100">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <h2 className="text-center text-3xl font-extrabold text-slate-900">
          {state === 'login' ? 'Sign in to SpendWise' : 'Create your account'}
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          {state === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
          <button
            onClick={() => onSwitch(state === 'login' ? 'register' : 'login')}
            className="font-medium text-emerald-600 hover:text-emerald-500 focus:outline-none transition-colors"
          >
            {state === 'login' ? 'Sign up for free' : 'Sign in here'}
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 shadow-xl rounded-2xl sm:px-10 border border-slate-200">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0 text-red-400">
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {success && (
              <div className="bg-emerald-50 border-l-4 border-emerald-400 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0 text-emerald-400">
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM13.707 7.707a1 1 0 00-1.414-1.414L9 9.586 7.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-emerald-700 font-medium">{success}</p>
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700">Username</label>
              <div className="mt-1">
                <input
                  type="text"
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all"
                  placeholder="johndoe"
                />
              </div>
            </div>

            {state === 'register' && (
              <div>
                <label className="block text-sm font-medium text-slate-700">Email address</label>
                <div className="mt-1">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <div className="mt-1">
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all active:scale-95"
              >
                {state === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-400 italic font-medium">Minor Project Prototype</span>
              </div>
            </div>
            <p className="mt-4 text-[10px] text-center text-slate-400 leading-tight">
              Note: This is a local-only demo. Your "account" is stored in your browser's local storage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;

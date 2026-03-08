
import React, { useState, useEffect } from 'react';
import { Expense } from '../types';
import { CATEGORIES } from '../constants';

interface ExpenseFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  initialData?: Expense;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const [formData, setFormData] = useState({
    amount: '',
    categoryId: CATEGORIES[0].id,
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        amount: initialData.amount.toString(),
        categoryId: initialData.categoryId,
        date: initialData.date,
        description: initialData.description
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.categoryId || !formData.date) return;

    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Amount ($)</label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-slate-400 font-medium">$</span>
            <input
              type="number"
              step="0.01"
              required
              className="pl-8 block w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
          <input
            type="date"
            required
            className="block w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 transition-all"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFormData({ ...formData, categoryId: cat.id })}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                formData.categoryId === cat.id
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
              }`}
            >
              <div 
                className="w-4 h-4 rounded-full mb-1" 
                style={{ backgroundColor: cat.color }} 
              />
              <span className="text-[10px] font-bold uppercase tracking-wider text-center">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
        <textarea
          rows={3}
          className="block w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 transition-all"
          placeholder="What was this expense for?"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 px-4 border border-slate-300 rounded-xl text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-3 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition-all active:scale-95"
        >
          {initialData ? 'Update Record' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;

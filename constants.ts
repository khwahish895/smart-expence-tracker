
import { Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Food & Dining', color: '#10b981' }, // Emerald-500
  { id: '2', name: 'Transportation', color: '#3b82f6' }, // Blue-500
  { id: '3', name: 'Shopping', color: '#f59e0b' }, // Amber-500
  { id: '4', name: 'Entertainment', color: '#8b5cf6' }, // Violet-500
  { id: '5', name: 'Bills & Utilities', color: '#ef4444' }, // Red-500
  { id: '6', name: 'Health', color: '#ec4899' }, // Pink-500
  { id: '7', name: 'Education', color: '#06b6d4' }, // Cyan-500
  { id: '8', name: 'Others', color: '#64748b' }, // Slate-500
];

export const INITIAL_EXPENSES = [
  {
    id: 'e1',
    userId: 'u1',
    categoryId: '1',
    amount: 45.50,
    date: new Date().toISOString().split('T')[0],
    description: 'Dinner with friends',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'e2',
    userId: 'u1',
    categoryId: '2',
    amount: 20.00,
    date: new Date().toISOString().split('T')[0],
    description: 'Gas refill',
    createdAt: new Date().toISOString(),
  }
];

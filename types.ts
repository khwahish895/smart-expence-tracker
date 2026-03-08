
export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Expense {
  id: string;
  userId: string;
  categoryId: string;
  amount: number;
  date: string;
  description: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export type AuthState = 'login' | 'register' | 'authenticated';

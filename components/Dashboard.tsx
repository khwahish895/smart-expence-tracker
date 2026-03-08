
import React, { useMemo } from 'react';
import { Expense } from '../types';
import { CATEGORIES } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface DashboardProps {
  expenses: Expense[];
  onAddClick: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ expenses, onAddClick }) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const stats = useMemo(() => {
    const monthlyExpenses = expenses.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const total = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);
    
    // Category Breakdown
    const categoryTotals: Record<string, number> = {};
    monthlyExpenses.forEach(e => {
      categoryTotals[e.categoryId] = (categoryTotals[e.categoryId] || 0) + e.amount;
    });

    const categoryData = CATEGORIES.map(c => ({
      name: c.name,
      value: categoryTotals[c.id] || 0,
      color: c.color
    })).filter(d => d.value > 0);

    // Highest category
    let maxCat = { name: 'None', amount: 0 };
    Object.entries(categoryTotals).forEach(([id, amt]) => {
      if (amt > maxCat.amount) {
        const cat = CATEGORIES.find(c => c.id === id);
        maxCat = { name: cat?.name || 'Unknown', amount: amt };
      }
    });

    // Last 6 months bar chart data
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const m = d.getMonth();
      const y = d.getFullYear();
      const mTotal = expenses
        .filter(e => new Date(e.date).getMonth() === m && new Date(e.date).getFullYear() === y)
        .reduce((sum, e) => sum + e.amount, 0);
      
      last6Months.push({
        month: d.toLocaleString('default', { month: 'short' }),
        amount: mTotal
      });
    }

    return {
      total,
      count: monthlyExpenses.length,
      maxCat,
      categoryData,
      last6Months
    };
  }, [expenses, currentMonth, currentYear]);

  return (
    <div className="space-y-8 pb-10">
      {/* Header with quick action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Financial Overview</h1>
          <p className="text-slate-500">Track your spending for {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
        </div>
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md transition-all active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Quick Add
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth="2"/></svg>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Monthly Spending</p>
            <h3 className="text-2xl font-bold text-slate-800">${stats.total.toFixed(2)}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" strokeWidth="2"/></svg>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Highest Category</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.maxCat.name}</h3>
            <p className="text-xs text-blue-500 font-medium">${stats.maxCat.amount.toFixed(2)} spent</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" strokeWidth="2"/></svg>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Transactions</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.count}</h3>
            <p className="text-xs text-purple-500 font-medium">this month</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart: Category Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
             <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
             Category Distribution
          </h3>
          <div className="h-80 w-full">
            {stats.categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {stats.categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeWidth="1.5"/></svg>
                <p>No data for current month</p>
              </div>
            )}
          </div>
        </div>

        {/* Bar Chart: Monthly Trends */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
             <div className="w-2 h-6 bg-blue-500 rounded-full"></div>
             Spending Trend (Last 6 Months)
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.last6Months}>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, 'Spent']}
                />
                <Bar dataKey="amount" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Transactions Snippet */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
           <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
           <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full uppercase">Live Update</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {expenses.slice(0, 5).map((expense) => {
                const category = CATEGORIES.find(c => c.id === expense.categoryId);
                return (
                  <tr key={expense.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{expense.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      <span 
                        className="px-2 py-1 rounded-full text-xs font-medium border"
                        style={{ borderColor: `${category?.color}44`, backgroundColor: `${category?.color}11`, color: category?.color }}
                      >
                        {category?.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{expense.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-slate-900">${expense.amount.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

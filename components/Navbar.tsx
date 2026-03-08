
import React from 'react';

interface NavbarProps {
  username: string;
  onLogout: () => void;
  onNavigate: (view: 'dashboard' | 'list' | 'add') => void;
  activeView: string;
}

const Navbar: React.FC<NavbarProps> = ({ username, onLogout, onNavigate, activeView }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                SpendWise
              </span>
            </div>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-4">
              <button
                onClick={() => onNavigate('dashboard')}
                className={`${activeView === 'dashboard' ? 'border-emerald-500 text-slate-900' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
              >
                Dashboard
              </button>
              <button
                onClick={() => onNavigate('list')}
                className={`${activeView === 'list' ? 'border-emerald-500 text-slate-900' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
              >
                All Expenses
              </button>
              <button
                onClick={() => onNavigate('add')}
                className={`${activeView === 'add' ? 'border-emerald-500 text-slate-900' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
              >
                Add Expense
              </button>
            </div>
          </div>
          <div className="flex items-center">
            <div className="hidden sm:flex sm:items-center sm:ml-6">
              <span className="text-sm text-slate-500 mr-4">Hi, <span className="font-semibold text-slate-700">{username}</span></span>
              <button
                onClick={onLogout}
                className="text-sm font-medium text-slate-500 hover:text-red-600 transition-colors"
              >
                Sign out
              </button>
            </div>
            {/* Mobile nav indicator */}
            <div className="sm:hidden flex items-center">
               <span className="text-xs text-slate-400 mr-2">{username}</span>
               <button onClick={onLogout} className="p-2 text-slate-400 hover:text-red-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
               </button>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Nav Bottom Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around py-3">
        <button onClick={() => onNavigate('dashboard')} className={`flex flex-col items-center ${activeView === 'dashboard' ? 'text-emerald-600' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-[10px] mt-1">Home</span>
        </button>
        <button onClick={() => onNavigate('list')} className={`flex flex-col items-center ${activeView === 'list' ? 'text-emerald-600' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 10h16M4 14h16M4 18h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-[10px] mt-1">Expenses</span>
        </button>
        <button onClick={() => onNavigate('add')} className={`flex flex-col items-center ${activeView === 'add' ? 'text-emerald-600' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-[10px] mt-1">Add</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;


import React from 'react';
import { ViewType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView }) => {
  const navItems = [
    { id: 'OVERVIEW', label: 'نظرة عامة', icon: '📊' },
    { id: 'SALES', label: 'المبيعات', icon: '💼' },
    { id: 'MARKETING', label: 'التسويق', icon: '🚀' },
    { id: 'FINANCE', label: 'المالية', icon: '💰' },
    { id: 'UPDATE', label: 'تحديث البيانات', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex-shrink-0">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-yellow-500">Pioneer</h1>
          <p className="text-xs text-slate-400">INVESTMENTS</p>
        </div>
        <nav className="mt-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewType)}
              className={`w-full flex items-center px-6 py-4 transition-colors ${
                currentView === item.id 
                  ? 'bg-yellow-600 text-white border-l-4 border-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="ml-3">{item.icon}</span>
              <span className="font-semibold">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">مرحباً بك، سيادة المدير التنفيذي</h2>
            <p className="text-slate-500 text-sm">متابعة الأداء اليومي لشركة Pioneer</p>
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-slate-700">{new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default Layout;

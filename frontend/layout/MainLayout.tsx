import React from 'react';
import { motion } from 'motion/react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex overflow-hidden">
      {/* Sidebar Mock */}
      <aside className="w-20 lg:w-64 border-r border-slate-800 flex flex-col items-center py-6 gap-8 bg-slate-900/50 backdrop-blur-xl">
        <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-2xl shadow-lg shadow-indigo-500/20">
          V
        </div>
        <nav className="flex-1 flex flex-col gap-6 w-full px-4">
          <div className="h-10 w-full bg-slate-800/50 rounded-lg animate-pulse" />
          <div className="h-10 w-full bg-slate-800/50 rounded-lg animate-pulse" />
          <div className="h-10 w-full bg-slate-800/50 rounded-lg animate-pulse" />
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 py-8 min-h-screen">
          {children}
        </div>
      </main>
    </div>
  );
};

import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Settings, Calendar, DollarSign, Activity, User, LogOut, RefreshCcw, MessageSquare, Calculator } from 'lucide-react';
import { RoleProfile } from '../RoleProfile';
import { FacilityDashboard, InlineRefunds, InlineExpenses, InlineReviews } from './FacilityModules';
import { BookingCalendar } from './BookingCalendar';
import { Avatar, Button } from '../../ui/UI';
import { cn } from '@/lib/utils';

export const FacilityManagerPanel: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menus = [
    { id: 'dashboard', label: 'Dashboard', icon: <Activity size={18} /> },
    { id: 'profile', label: 'Profil', icon: <User size={18} /> },
    { id: 'refunds', label: 'Para İade', icon: <RefreshCcw size={18} /> },
    { id: 'reviews', label: 'Memnuniyet Raporu', icon: <MessageSquare size={18} /> },
    { id: 'expenses', label: 'Gider Hesaplama', icon: <Calculator size={18} /> },
    { id: 'courts', label: 'Saha Yönetimi', icon: <Settings size={18} /> },
    { id: 'calendar', label: 'Rezervasyon Takvimi', icon: <Calendar size={18} /> },
    { id: 'pricing', label: 'Fiyatlandırma', icon: <DollarSign size={18} /> },
    { id: 'revenue', label: 'Gelir Raporu', icon: <DollarSign size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary overflow-hidden">
      <div className="w-64 bg-text-primary/5 border-r border-text-primary/10 flex flex-col">
        <div className="p-6 border-b border-text-primary/10">
          <h1 className="text-xl font-display font-bold tracking-tight text-lime-primary">Facility Manager</h1>
          <p className="text-xs text-text-primary/60 mt-1">Facility Operations</p>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {menus.map(menu => (
              <button
                key={menu.id}
                onClick={() => setActiveMenu(menu.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                  activeMenu === menu.id ? "bg-lime-primary text-black shadow-lg" : "text-text-primary/60 hover:bg-text-primary/10 hover:text-text-primary"
                )}
              >
                {menu.icon}
                {menu.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-text-primary/10">
          <div className="flex items-center gap-3 mb-4">
            <Avatar src={currentUser.avatar} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{currentUser.name}</p>
              <p className="text-xs text-text-primary/40 truncate">@{currentUser.username}</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-500/10" onClick={() => logout()}>
            <LogOut size={16} /> Logout
          </Button>
        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-bg-primary/50 backdrop-blur-md border-b border-text-primary/10 flex items-center justify-between px-8">
          <h2 className="text-lg font-bold capitalize">{menus.find(m => m.id === activeMenu)?.label || 'Dashboard'}</h2>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {activeMenu === 'dashboard' && <FacilityDashboard />}
            {activeMenu === 'profile' && <RoleProfile />}
            {activeMenu === 'refunds' && <InlineRefunds />}
            {activeMenu === 'reviews' && <InlineReviews />}
            {activeMenu === 'expenses' && <InlineExpenses />}
            {activeMenu === 'calendar' && <BookingCalendar />}
            
            {['courts', 'pricing', 'revenue'].includes(activeMenu) && (
              <div className="bg-text-primary/5 border border-text-primary/10 rounded-2xl p-8 min-h-[400px] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-lime-primary/10 rounded-full flex items-center justify-center mx-auto text-lime-primary">
                    {menus.find(m => m.id === activeMenu)?.icon}
                  </div>
                  <h3 className="text-xl font-bold">{menus.find(m => m.id === activeMenu)?.label} Modülü</h3>
                  <p className="text-text-primary/60 max-w-md mx-auto">Saha yönetimi için özel araçlar.</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

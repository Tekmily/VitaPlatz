import React, { useState } from 'react';
import { useUI, useAuth, useSettings, useSocial, useData } from '@/context/AppContext';
import { Settings, Calendar, DollarSign, Activity, User, LogOut, RefreshCcw, MessageSquare, Calculator, MapPin, Zap, Shield, Target } from 'lucide-react';
import { UserProfile } from '../../UserProfile/UserProfile';
import { FacilityDashboard, InlineRefunds, InlineExpenses, InlineReviews, FacilityCourtManager, FacilitySettings } from './FacilityModules';
import { BookingCalendar } from './BookingCalendar';
import { Avatar, Button } from '../../ui/UI';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const FacilityManagerPanel: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const { accentColor } = useSettings();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menus = [
    { id: 'dashboard', label: 'Tesis Özeti', icon: <Activity size={18} /> },
    { id: 'profile', label: 'Yönetici Kimliği', icon: <User size={18} /> },
    { id: 'courts', label: 'Saha Yönetimi', icon: <Target size={18} /> },
    { id: 'calendar', label: 'Rezervasyon Takvimi', icon: <Calendar size={18} /> },
    { id: 'refunds', label: 'Para İade / İşlem', icon: <RefreshCcw size={18} /> },
    { id: 'reviews', label: 'Müşteri Deneyimi', icon: <MessageSquare size={18} /> },
    { id: 'expenses', label: 'Gider & Hesaplama', icon: <Calculator size={18} /> },
    { id: 'settings', label: 'Tesis Ayarları', icon: <Settings size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-text-primary overflow-hidden font-sans">
      {/* Sidebar Control */}
      <div className="w-20 lg:w-72 bg-black border-r border-white/5 flex flex-col relative z-50">
        <div className="p-8 border-b border-white/5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-lime-primary flex items-center justify-center shadow-[0_0_20px_rgba(163,230,53,0.3)]">
            <Target size={22} className="text-black" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-lg font-black italic uppercase tracking-tighter text-white">FACILITY OPS</h1>
            <p className="text-[10px] font-bold text-lime-primary tracking-widest uppercase">Venue Controller</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-8">
          <nav className="space-y-2 px-4">
            {menus.map(menu => (
              <button
                key={menu.id}
                onClick={() => setActiveMenu(menu.id)}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-black transition-all relative group",
                  activeMenu === menu.id 
                    ? "bg-lime-primary/10 text-lime-primary border border-lime-primary/20 shadow-[0_0_30px_rgba(163,230,53,0.05)]" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                {activeMenu === menu.id && (
                  <motion.div 
                    layoutId="facility-menu-bar"
                    className="absolute left-0 w-1.5 h-6 bg-lime-primary rounded-full shadow-[0_0_10px_#a3e635]"
                  />
                )}
                <div className={cn("transition-transform group-hover:scale-110", activeMenu === menu.id && "drop-shadow-[0_0_8px_#a3e635]")}>
                  {menu.icon}
                </div>
                <span className="hidden lg:block uppercase tracking-widest text-[11px] whitespace-nowrap">{menu.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-white/5 bg-black/40">
          <div className="hidden lg:flex items-center gap-4 mb-6 p-4 rounded-2xl bg-white/5 border border-white/5">
            <Avatar src={currentUser?.avatar} size="sm" cut={false} className="border border-white/10" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-white truncate uppercase tracking-tighter">{currentUser?.name || 'Manager'}</p>
              <p className="text-[10px] font-bold text-white/30 truncate uppercase">Level 3 Manager</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full h-12 flex items-center justify-center gap-3 text-red-500 hover:bg-red-500/10 rounded-2xl font-black uppercase text-[10px] tracking-widest" onClick={() => logout()}>
            <LogOut size={18} /> Oturumu Kapat
          </Button>
        </div>
      </div>

      {/* Main Command Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-black/50 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-10 relative z-40">
          <div>
            <h2 className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-3">
              <span className="text-lime-primary opacity-50 font-mono">/venue/</span>
              {menus.find(m => m.id === activeMenu)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-lime-primary flex items-center justify-center text-[10px] font-black text-black">A</div>
              <div className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-white/10 flex items-center justify-center text-[10px] font-black text-white">4</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] font-black text-green-500 uppercase tracking-widest">
               <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_green]" />
               Tesis Aktif
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-[0.98]">
          <div className="max-w-7xl mx-auto space-y-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMenu}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {activeMenu === 'dashboard' && <FacilityDashboard />}
                {activeMenu === 'profile' && (
                  <div className="h-[calc(100vh-160px)] overflow-hidden rounded-3xl border border-white/5 shadow-2xl relative">
                    <UserProfile 
                      user={currentUser || {}} 
                      onClose={() => setActiveMenu('dashboard')} 
                      initialTab="posts"
                    />
                  </div>
                )}
                {activeMenu === 'courts' && <FacilityCourtManager />}
                {activeMenu === 'calendar' && <BookingCalendar />}
                {activeMenu === 'refunds' && <InlineRefunds />}
                {activeMenu === 'reviews' && <InlineReviews />}
                {activeMenu === 'expenses' && <InlineExpenses />}
                {activeMenu === 'settings' && <FacilitySettings />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
      
      {/* Decorative Glitch Overlay */}
      <div className="fixed top-0 right-0 w-1/3 h-full bg-gradient-to-l from-lime-primary/5 to-transparent pointer-events-none z-0" />
    </div>
  );
};


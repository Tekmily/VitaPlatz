import React, { useState, useEffect } from 'react';
import { useUI, useAuth, useSettings, useSocial, useData } from '@/context/AppContext';
import { 
  Users, Calendar, Trophy, Briefcase, DollarSign, Activity, User, LogOut, 
  TrendingUp, Search, Plus, Filter, LayoutGrid, Target, Shield, Zap,
  BarChart3, PieChart, MessageSquare, Clock
} from 'lucide-react';
import { UserProfile } from '../../UserProfile/UserProfile';
import { Avatar, Button, Badge } from '../../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const ClubManagerPanel: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const { users, clubs, posts } = useData();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menus = [
    { id: 'dashboard', label: 'GM Suite', icon: <Activity size={18} /> },
    { id: 'profile', label: 'Manager Identity', icon: <User size={18} /> },
    { id: 'squad', label: 'Squad & Transfers', icon: <Users size={18} /> },
    { id: 'academy', label: 'Academy Core', icon: <Target size={18} /> },
    { id: 'finance', label: 'Treasury / ROI', icon: <DollarSign size={18} /> },
    { id: 'fixtures', label: 'Fixtures Hub', icon: <Calendar size={18} /> },
    { id: 'staff', label: 'Staff Lounge', icon: <Briefcase size={18} /> },
    { id: 'settings', label: 'Club Config', icon: <Shield size={18} /> },
  ];

  const clubStats = [
    { label: 'Market Value', value: '42.5M VtC', icon: TrendingUp, color: 'text-lime-primary' },
    { label: 'Win Rate', value: '72%', icon: Trophy, color: 'text-yellow-500' },
    { label: 'Fan Base', value: '124K', icon: Users, color: 'text-cyan-400' },
    { label: 'Moral', value: 'High', icon: Zap, color: 'text-purple-400' },
  ];

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans">
      {/* Side Control Bar */}
      <div className="w-20 lg:w-72 bg-black border-r border-white/5 flex flex-col relative z-50">
        <div className="p-8 border-b border-white/5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-lime-primary flex items-center justify-center shadow-[0_0_20px_rgba(163,230,53,0.3)]">
            <Shield size={22} className="text-black" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-lg font-black italic uppercase tracking-tighter text-white">GM SUITE</h1>
            <p className="text-[10px] font-bold text-lime-primary tracking-widest uppercase">Executive Control</p>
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
                    ? "bg-lime-primary/10 text-lime-primary border border-lime-primary/20" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                {activeMenu === menu.id && (
                  <motion.div 
                    layoutId="club-menu-bar"
                    className="absolute left-0 w-1.5 h-6 bg-lime-primary rounded-full shadow-[0_0_10px_#a3e635]"
                  />
                )}
                <div className={cn("transition-transform group-hover:scale-110", activeMenu === menu.id && "drop-shadow-[0_0_8px_#a3e635]")}>
                  {menu.icon}
                </div>
                <span className="hidden lg:block uppercase tracking-widest text-[11px]">{menu.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-white/5 bg-black/40">
          <div className="hidden lg:flex items-center gap-4 mb-6 p-4 rounded-2xl bg-white/5 border border-white/5">
            <Avatar src={currentUser?.avatar} size="sm" cut={false} className="border border-white/10" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-white truncate uppercase tracking-tighter">{currentUser?.name}</p>
              <p className="text-[10px] font-bold text-white/30 truncate uppercase">Managing Director</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full h-12 flex items-center justify-center gap-3 text-red-500 hover:bg-red-500/10 rounded-2xl font-black uppercase text-[10px] tracking-widest" onClick={() => logout()}>
            <LogOut size={18} /> Exit Headquarters
          </Button>
        </div>
      </div>

      {/* Main Command Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-black/50 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-10 relative z-40">
          <h2 className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-3">
            <span className="text-lime-primary opacity-50 font-mono">/club/</span>
            {menus.find(m => m.id === activeMenu)?.label}
          </h2>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-4 border-r border-white/10 pr-6 mr-6">
                <div className="text-right">
                   <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Next match</p>
                   <p className="text-xs font-black italic uppercase text-lime-primary">vs London Stars [H]</p>
                </div>
                <div className="text-center w-10 h-10 bg-white/5 rounded-lg border border-white/5 flex items-center justify-center">
                   <Clock size={16} className="text-lime-primary" />
                </div>
             </div>
             <Avatar src={currentUser?.avatar} size="sm" cut={false} className="border-2 border-lime-primary/50" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMenu}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {activeMenu === 'dashboard' ? (
                  <div className="space-y-8">
                    {/* Club Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {clubStats.map((stat, i) => (
                        <div key={i} className="card-base p-6 bg-black/40 border-white/5 group hover:border-lime-primary/30 transition-all">
                           <div className="flex items-center justify-between mb-4">
                             <stat.icon size={20} className={stat.color} />
                             <Badge variant="outline" className="text-[8px] font-black uppercase opacity-40">Live</Badge>
                           </div>
                           <div className={cn("text-3xl font-black italic tracking-tighter", stat.color)}>{stat.value}</div>
                           <div className="text-[10px] font-bold uppercase tracking-widest mt-1 text-white/40">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                       {/* Transfer Market Hub */}
                       <div className="lg:col-span-2 card-base p-8 bg-black/40 border-white/5">
                          <div className="flex items-center justify-between mb-8">
                             <div>
                                <h3 className="text-xl font-black italic uppercase tracking-tighter">Global Transfer Radar</h3>
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Live updates from neural scouting network</p>
                             </div>
                             <Button size="xs" variant="glass" className="text-[10px] font-black uppercase tracking-widest">Open Market</Button>
                          </div>
                          
                          <div className="space-y-4">
                             {[1, 2, 3].map(i => (
                               <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between hover:bg-white/10 transition-all cursor-pointer">
                                  <div className="flex items-center gap-4">
                                     <Avatar src={`https://i.pravatar.cc/150?u=player${i}`} size="md" />
                                     <div>
                                        <div className="text-sm font-black italic uppercase">Prospect #{i*12}</div>
                                        <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Forward • 19 Years Old</div>
                                     </div>
                                  </div>
                                  <div className="text-right">
                                     <div className="text-sm font-black text-lime-primary">1.2M VtC</div>
                                     <div className="text-[8px] font-bold uppercase text-white/40">Scout Score: 88%</div>
                                  </div>
                               </div>
                             ))}
                          </div>
                       </div>

                       {/* Finance Quick View */}
                       <div className="card-base p-8 bg-gradient-to-br from-lime-primary/10 to-transparent border-lime-primary/20">
                          <h3 className="text-xl font-black italic uppercase tracking-tighter mb-8">Club Treasury</h3>
                          <div className="space-y-6">
                             <div>
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                                   <span className="text-white/40">Budget Utilization</span>
                                   <span className="text-lime-primary">64%</span>
                                </div>
                                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                   <div className="h-full bg-lime-primary w-[64%]" />
                                </div>
                             </div>
                             
                             <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-black/40 rounded-2xl border border-white/5 text-center">
                                   <p className="text-[8px] font-black text-white/40 uppercase tracking-widest mb-1">Ticket Sales</p>
                                   <p className="text-lg font-black text-lime-primary">+120K</p>
                                </div>
                                <div className="p-4 bg-black/40 rounded-2xl border border-white/5 text-center">
                                   <p className="text-[8px] font-black text-white/40 uppercase tracking-widest mb-1">Merchandise</p>
                                   <p className="text-lg font-black text-lime-primary">+45K</p>
                                </div>
                             </div>

                             <Button className="w-full bg-lime-primary text-black font-black uppercase tracking-widest text-[10px] h-12">Detailed Audit</Button>
                          </div>
                       </div>
                    </div>
                  </div>
                ) : activeMenu === 'profile' ? (
                  <div className="h-[calc(100vh-180px)] overflow-hidden rounded-3xl border border-white/5 shadow-2xl relative bg-black/40 backdrop-blur-3xl">
                    <UserProfile 
                      user={currentUser} 
                      onClose={() => setActiveMenu('dashboard')} 
                      initialTab="posts"
                    />
                  </div>
                ) : (
                  <div className="card-base p-16 bg-black/40 border-white/5 text-center space-y-6 min-h-[500px] flex flex-col justify-center items-center">
                    <div className="w-20 h-20 bg-lime-primary/10 rounded-3xl flex items-center justify-center text-lime-primary mx-auto mb-4 border border-lime-primary/20">
                      {menus.find(m => m.id === activeMenu)?.icon}
                    </div>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter">{menus.find(m => m.id === activeMenu)?.label} Terminal</h3>
                    <p className="text-sm font-bold text-white/40 leading-relaxed uppercase tracking-widest max-w-md mx-auto">
                      Accessing encrypted database for {menus.find(m => m.id === activeMenu)?.label}...
                      Secure connection established.
                    </p>
                    <div className="flex gap-4">
                       <Button variant="outline" className="px-8 font-black uppercase text-[10px] border-white/10">Run Diagnostics</Button>
                       <Button className="px-8 font-black uppercase text-[10px] bg-lime-primary text-black">Start Engine</Button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};

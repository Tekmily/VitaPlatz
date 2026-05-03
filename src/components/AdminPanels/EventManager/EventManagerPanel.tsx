import React, { useState } from 'react';
import { useUI, useAuth, useSettings, useSocial, useData } from '@/context/AppContext';
import { 
  Trophy, Calendar, Users, Activity, DollarSign, User, LogOut, 
  MapPin, Zap, Shield, Target, Plus, Search, Filter, LayoutGrid,
  BarChart3, PieChart, MessageSquare, Clock, Globe, TrendingUp
} from 'lucide-react';
import { UserProfile } from '../../UserProfile/UserProfile';
import { Avatar, Button, Badge } from '../../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const EventManagerPanel: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menus = [
    { id: 'dashboard', label: 'Command Center', icon: <Activity size={18} /> },
    { id: 'profile', label: 'Identity Core', icon: <User size={18} /> },
    { id: 'tournaments', label: 'Tournament Forge', icon: <Trophy size={18} /> },
    { id: 'fixtures', label: 'Fixture Matrix', icon: <Calendar size={18} /> },
    { id: 'referees', label: 'Official Registry', icon: <Shield size={18} /> },
    { id: 'livescore', label: 'Real-time Feed', icon: <Zap size={18} /> },
    { id: 'ticketing', label: 'Access Control', icon: <DollarSign size={18} /> },
  ];

  const eventStats = [
    { label: 'Active Tournaments', value: '12', icon: Trophy, color: 'text-lime-primary' },
    { label: 'Reg. Teams', value: '184', icon: Users, color: 'text-cyan-400' },
    { label: 'Live Slots', value: '24', icon: Activity, color: 'text-red-500' },
    { label: 'Total Revenue', value: '240K VtC', icon: DollarSign, color: 'text-yellow-500' },
  ];

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans">
      {/* Side Control Bar */}
      <div className="w-20 lg:w-72 bg-black border-r border-white/5 flex flex-col relative z-50">
        <div className="p-8 border-b border-white/5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            <Trophy size={22} className="text-black" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-lg font-black italic uppercase tracking-tighter text-white">EVENT LOGS</h1>
            <p className="text-[10px] font-bold text-cyan-400 tracking-widest uppercase">Global Coordinator</p>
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
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-400/20 shadow-[0_0_30px_rgba(34,211,238,0.05)]" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                {activeMenu === menu.id && (
                  <motion.div 
                    layoutId="event-menu-bar"
                    className="absolute left-0 w-1.5 h-6 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"
                  />
                )}
                <div className={cn("transition-transform group-hover:scale-110", activeMenu === menu.id && "drop-shadow-[0_0_8px_#22d3ee]")}>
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
              <p className="text-[10px] font-bold text-white/30 truncate uppercase">Lead Coordinator</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full h-12 flex items-center justify-center gap-3 text-red-500 hover:bg-red-500/10 rounded-2xl font-black uppercase text-[10px] tracking-widest" onClick={() => logout()}>
            <LogOut size={18} /> End Shift
          </Button>
        </div>
      </div>

      {/* Main Command Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-black/50 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-10 relative z-40">
           <h2 className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-3">
            <span className="text-cyan-400 opacity-50 font-mono">/events/</span>
            {menus.find(m => m.id === activeMenu)?.label}
          </h2>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 px-3 py-1 bg-cyan-400/10 border border-cyan-400/20 rounded-full text-[9px] font-black text-cyan-400 uppercase tracking-widest animate-pulse">
                Syncing with 4 Sectors
             </div>
             <div className="w-px h-8 bg-white/10" />
             <Avatar src={currentUser?.avatar} size="sm" cut={false} className="border-2 border-cyan-400/50" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-[0.98]">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMenu}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {activeMenu === 'dashboard' ? (
                  <div className="space-y-8">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {eventStats.map((stat, i) => (
                        <div key={i} className="card-base p-6 bg-black/40 border-white/5 hover:border-cyan-400/30 transition-all cursor-pointer group">
                           <div className="flex items-center justify-between mb-4">
                              <stat.icon size={20} className={stat.color} />
                              <TrendingUp size={14} className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                           </div>
                           <div className={cn("text-3xl font-black italic tracking-tighter", stat.color)}>{stat.value}</div>
                           <div className="text-[10px] font-bold uppercase tracking-widest mt-1 text-white/40">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                       <div className="lg:col-span-2 card-base p-8 bg-black/40 border-white/5">
                          <div className="flex items-center justify-between mb-8">
                             <div>
                                <h3 className="text-xl font-black italic uppercase tracking-tighter">Live Tournament Forge</h3>
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Brackets, registrations and logistics status</p>
                             </div>
                             <Button size="xs" variant="glass" className="text-[10px] font-black uppercase text-cyan-400">Launch New</Button>
                          </div>
                          
                          <div className="space-y-6">
                             {[1, 2].map(i => (
                               <div key={i} className="logo-style-card !p-5 bg-white/5 hover:bg-white/10 border-transparent hover:border-cyan-400/20 transition-all flex items-center justify-between">
                                  <div className="flex items-center gap-6">
                                     <div className="w-16 h-16 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex flex-col items-center justify-center">
                                         <Trophy size={24} className="text-cyan-400" />
                                         <span className="text-[8px] font-black text-cyan-400 uppercase mt-1">Tier {i}</span>
                                     </div>
                                     <div>
                                        <h4 className="text-lg font-black italic tracking-tight">{i === 1 ? 'Istanbul Masters Cup' : 'Anatolia Amateur Series'}</h4>
                                        <div className="flex items-center gap-4 mt-1">
                                           <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-1"><Users size={12} /> {i*16} Teams</span>
                                           <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-1"><MapPin size={12} /> 4 Venues</span>
                                        </div>
                                     </div>
                                  </div>
                                  <div className="text-right">
                                     <Badge variant="primary" className="bg-cyan-400 text-black uppercase text-[10px] font-black">Ongoing</Badge>
                                     <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-2 hover:text-cyan-400 cursor-pointer">Live Bracket &gt;</p>
                                  </div>
                               </div>
                             ))}
                          </div>
                       </div>

                       <div className="space-y-6">
                          <div className="card-base p-6 bg-gradient-to-br from-cyan-400/10 to-transparent border-cyan-400/20">
                             <h4 className="text-xs font-black uppercase tracking-widest text-cyan-400 mb-6 flex items-center gap-2">
                                <Shield size={14} /> Referee Assignments
                             </h4>
                             <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                   <div key={i} className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                         <Avatar src={`https://i.pravatar.cc/150?u=ref${i}`} size="xs" />
                                         <span className="text-[10px] font-bold uppercase tracking-tight">Ref. {i === 1 ? 'Yılmaz' : 'Kaya'}</span>
                                      </div>
                                      <Badge variant="secondary" className="text-[8px] bg-green-500/10 text-green-500 border-none">Ready</Badge>
                                   </div>
                                ))}
                             </div>
                             <Button className="w-full mt-6 h-10 bg-cyan-400 text-black font-black uppercase text-[10px]">Optimize Registry</Button>
                          </div>

                          <div className="card-base p-6 bg-black/40 border-white/5">
                             <h4 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4">Logistical Load</h4>
                             <div className="space-y-4">
                                {[
                                   { label: 'Transport', val: '45%' },
                                   { label: 'Security', val: '82%' },
                                   { label: 'Volunteers', val: '100%' }
                                ].map(stat => (
                                   <div key={stat.label}>
                                      <div className="flex justify-between text-[8px] font-black uppercase mb-1.5 opacity-60">
                                         <span>{stat.label}</span>
                                         <span>{stat.val}</span>
                                      </div>
                                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                         <div className="h-full bg-cyan-400" style={{ width: stat.val }} />
                                      </div>
                                   </div>
                                ))}
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>
                ) : activeMenu === 'profile' ? (
                  <div className="h-[calc(100vh-180px)] overflow-hidden rounded-3xl border border-white/5 shadow-2xl relative bg-black/40 backdrop-blur-3xl">
                    <UserProfile 
                      user={currentUser || {}} 
                      onClose={() => setActiveMenu('dashboard')} 
                      initialTab="posts"
                    />
                  </div>
                ) : (
                  <div className="card-base p-16 bg-black/40 border-white/5 text-center space-y-6 min-h-[500px] flex flex-col justify-center items-center">
                    <div className="w-20 h-20 bg-cyan-400/10 rounded-3xl flex items-center justify-center text-cyan-400 mx-auto mb-4 border border-cyan-400/20">
                      {menus.find(m => m.id === activeMenu)?.icon}
                    </div>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter">{menus.find(m => m.id === activeMenu)?.label} Controller</h3>
                    <p className="text-sm font-bold text-white/40 leading-relaxed uppercase tracking-widest max-w-md mx-auto">
                      Connecting to Central Event Grid...
                      Access verified for lead coordinator.
                    </p>
                    <div className="flex gap-4">
                       <Button variant="outline" className="px-8 font-black uppercase text-[10px] border-white/10">System Check</Button>
                       <Button className="px-8 font-black uppercase text-[10px] bg-cyan-400 text-black">Deploy Module</Button>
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

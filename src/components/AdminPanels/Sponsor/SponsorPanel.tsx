import React, { useState } from 'react';
import { useUI, useAuth, useSettings, useSocial, useData } from '@/context/AppContext';
import { 
  Megaphone, Activity, DollarSign, Users, User, LogOut, 
  BarChart3, PieChart, Target, Shield, Zap, Globe, TrendingUp,
  MessageSquare, Briefcase, Eye, MousePointer2, Percent
} from 'lucide-react';
import { UserProfile } from '../../UserProfile/UserProfile';
import { Avatar, Button, Badge } from '../../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const SponsorPanel: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menus = [
    { id: 'dashboard', label: 'ROI Dashboard', icon: <Activity size={18} /> },
    { id: 'profile', label: 'Brand Profile', icon: <User size={18} /> },
    { id: 'campaigns', label: 'Campaign Engine', icon: <Megaphone size={18} /> },
    { id: 'analytics', label: 'Audience Intel', icon: <Target size={18} /> },
    { id: 'placements', label: 'Virtual Assets', icon: <Globe size={18} /> },
    { id: 'leads', label: 'Lead Gen', icon: <Users size={18} /> },
  ];

  const sponsorStats = [
    { label: 'Total Impressions', value: '2.4M', icon: Eye, color: 'text-amber-500' },
    { label: 'CTR (Avg.)', value: '4.8%', icon: MousePointer2, color: 'text-cyan-400' },
    { label: 'Active Deals', value: '18', icon: Briefcase, color: 'text-lime-primary' },
    { label: 'Current ROI', value: '3.2x', icon: TrendingUp, color: 'text-purple-400' },
  ];

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans">
      {/* Side Control Bar */}
      <div className="w-20 lg:w-72 bg-black border-r border-white/5 flex flex-col relative z-50">
        <div className="p-8 border-b border-white/5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            <Megaphone size={22} className="text-black" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-lg font-black italic uppercase tracking-tighter text-white">AD HUB</h1>
            <p className="text-[10px] font-bold text-amber-500 tracking-widest uppercase">Brand Management</p>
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
                    ? "bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.05)]" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                {activeMenu === menu.id && (
                  <motion.div 
                    layoutId="sponsor-menu-bar"
                    className="absolute left-0 w-1.5 h-6 bg-amber-500 rounded-full shadow-[0_0_10px_#f59e0b]"
                  />
                )}
                <div className={cn("transition-transform group-hover:scale-110", activeMenu === menu.id && "drop-shadow-[0_0_8px_#f59e0b]")}>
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
              <p className="text-[10px] font-bold text-white/30 truncate uppercase">Account Manager</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full h-12 flex items-center justify-center gap-3 text-red-500 hover:bg-red-500/10 rounded-2xl font-black uppercase text-[10px] tracking-widest" onClick={() => logout()}>
            <LogOut size={18} /> Close Account
          </Button>
        </div>
      </div>

      {/* Main Command Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-black/50 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-10 relative z-40">
           <h2 className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-3">
            <span className="text-amber-500 opacity-50 font-mono">/sponsor/</span>
            {menus.find(m => m.id === activeMenu)?.label}
          </h2>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   Active Ad Network
                </div>
             </div>
             <Avatar src={currentUser?.avatar} size="sm" cut={false} className="border-2 border-amber-500/50" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMenu}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                {activeMenu === 'dashboard' ? (
                  <div className="space-y-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {sponsorStats.map((stat, i) => (
                        <div key={i} className="card-base p-6 bg-black/40 border-white/5 hover:border-amber-500/30 transition-all cursor-pointer group">
                           <div className="flex items-center justify-between mb-4">
                              <stat.icon size={20} className={stat.color} />
                              <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest opacity-40">24h</Badge>
                           </div>
                           <div className={cn("text-3xl font-black italic tracking-tighter", stat.color)}>{stat.value}</div>
                           <div className="text-[10px] font-bold uppercase tracking-widest mt-1 text-white/40">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                       <div className="lg:col-span-2 card-base p-8 bg-black/40 border-white/10 relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-[100px] -mr-32 -mt-32 transition-all group-hover:bg-amber-500/10" />
                          <div className="flex items-center justify-between mb-8">
                             <div>
                                <h3 className="text-xl font-black italic uppercase tracking-tighter">Campaign Flow</h3>
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Real-time engagement across platform touchpoints</p>
                             </div>
                             <div className="flex items-center gap-2">
                                <Button size="xs" variant="outline" className="text-[9px] font-black uppercase tracking-widest border-white/10">Export CSV</Button>
                                <Button size="xs" className="text-[9px] font-black uppercase tracking-widest bg-amber-500 text-black">New Campaign</Button>
                             </div>
                          </div>

                          <div className="relative h-[300px] w-full flex items-center justify-center border border-white/5 rounded-3xl bg-black/20">
                             <div className="text-center space-y-4">
                                <BarChart3 size={48} className="mx-auto text-amber-500/20" />
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Live Visualization Loading...</p>
                             </div>
                             <div className="absolute bottom-6 left-6 right-6 flex justify-between">
                                {[1,2,3,4,5,6,7,8,9,10,11,12].map(i => (
                                  <div key={i} className="w-1.5 bg-amber-500/20 rounded-full" style={{ height: `${20 + Math.random() * 60}%` }} />
                                ))}
                             </div>
                          </div>
                       </div>

                       <div className="card-base p-8 bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/20">
                          <h3 className="text-xl font-black italic uppercase tracking-tighter mb-8">Asset Allocation</h3>
                          <div className="space-y-6">
                             {[
                               { label: 'Stadium LED Boards', val: 92, count: '4 Slots' },
                               { label: 'Livestream Overlays', val: 45, count: '12 Events' },
                               { label: 'In-App Notifications', val: 78, count: '5k/day' },
                             ].map(asset => (
                               <div key={asset.label} className="p-4 rounded-2xl bg-black/40 border border-white/5 group hover:border-amber-500/40 transition-all">
                                  <div className="flex justify-between items-center mb-3">
                                     <span className="text-[10px] font-black uppercase tracking-widest text-white/60">{asset.label}</span>
                                     <span className="text-[8px] font-bold text-amber-500 uppercase">{asset.count}</span>
                                  </div>
                                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                     <motion.div 
                                      initial={{ width: 0 }}
                                      animate={{ width: `${asset.val}%` }}
                                      className="h-full bg-amber-500" 
                                    />
                                  </div>
                               </div>
                             ))}
                             <Button className="w-full mt-4 h-12 bg-white/5 hover:bg-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] border border-white/10">Browse Marketplace</Button>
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
                    <div className="w-20 h-20 bg-amber-500/10 rounded-3xl flex items-center justify-center text-amber-500 mx-auto mb-4 border border-amber-500/20">
                      {menus.find(m => m.id === activeMenu)?.icon}
                    </div>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter">{menus.find(m => m.id === activeMenu)?.label} Terminal</h3>
                    <p className="text-sm font-bold text-white/40 leading-relaxed uppercase tracking-widest max-w-md mx-auto">
                      Accessing brand metrics and campaign assets...
                      Secure connection established for account manager.
                    </p>
                    <div className="flex gap-4">
                       <Button variant="outline" className="px-8 font-black uppercase text-[10px] border-white/10">Brand Safety Check</Button>
                       <Button className="px-8 font-black uppercase text-[10px] bg-amber-500 text-black">Deploy Asset</Button>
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

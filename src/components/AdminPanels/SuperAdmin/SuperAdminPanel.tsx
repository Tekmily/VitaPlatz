import React, { useState, useEffect } from 'react';
import { useUI, useAuth, useSettings, useSocial, useData } from '@/context/AppContext';
import { 
  Users, Shield, Activity, Settings, Database, Server, Globe, LogOut, 
  Terminal, Zap, Target, PieChart, Bell, Search, Cpu, HardDrive, 
  Layers, MessageSquare, AlertTriangle, TrendingUp, Award, Lock
} from 'lucide-react';
import { UserProfile } from '../../UserProfile/UserProfile';
import { Avatar, Button, Input } from '../../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const SuperAdminPanel: React.FC = () => {
  const { currentUser } = useAuth();
  const { logout } = useAuth();
  const { accentColor } = useSettings();
  const { posts, users, courts, clubs, matches } = useData();
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const menus = [
    { id: 'dashboard', label: 'Command Center', icon: <Activity size={18} /> },
    { id: 'profile', label: 'Admin Identity', icon: <Shield size={18} /> },
    { id: 'users', label: 'Citizen Registry', icon: <Users size={18} /> },
    { id: 'infrastructure', label: 'Quantum Metrics', icon: <Cpu size={18} /> },
    { id: 'database', label: 'Neural Core', icon: <Database size={18} /> },
    { id: 'security', label: 'Firewall / Security', icon: <Lock size={18} /> },
    { id: 'settings', label: 'Core Config', icon: <Settings size={18} /> },
  ];

  const stats = [
    { label: 'Total Citizens', value: formatNumber(users.length * 1000), icon: Users, color: 'text-blue-500', trend: '+12%' },
    { label: 'Neural Load', value: '24.2%', icon: Cpu, color: 'text-green-500', trend: '-2%' },
    { label: 'Platform Revenue', value: '$2.4M', icon: Zap, color: 'text-yellow-500', trend: '+8.5%' },
    { label: 'Global Uptime', value: '99.99%', icon: Globe, color: 'text-purple-500', trend: 'Stable' },
  ];

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans selection:bg-red-500 selection:text-white">
      {/* Side Control Bar */}
      <div className="w-20 lg:w-64 bg-black border-r border-white/5 flex flex-col relative z-50">
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)]">
            <Shield size={20} className="text-white" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-sm font-black uppercase tracking-[0.3em] text-white">PLATZR</h1>
            <p className="text-[10px] font-bold text-red-500 tracking-widest uppercase">Root Access</p>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 space-y-2 px-3">
          {menus.map(menu => (
            <button
              key={menu.id}
              onClick={() => setActiveMenu(menu.id)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all relative group",
                activeMenu === menu.id 
                  ? "bg-red-500/10 text-red-500 border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              {activeMenu === menu.id && (
                <motion.div 
                  layoutId="menu-active-bar"
                  className="absolute left-0 w-1 h-6 bg-red-500 rounded-full"
                />
              )}
              <div className={cn("transition-transform group-hover:scale-110", activeMenu === menu.id && "drop-shadow-[0_0_8px_red]")}>
                {menu.icon}
              </div>
              <span className="hidden lg:block text-xs font-black uppercase tracking-widest">{menu.label}</span>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-white/5 bg-black/50">
          <div className="hidden lg:flex items-center gap-3 mb-6 p-3 rounded-2xl bg-white/5 border border-white/5">
            <Avatar src={currentUser?.avatar} size="sm" cut={false} className="border border-white/10" />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-black text-white truncate uppercase tracking-tighter">{currentUser.name}</p>
              <p className="text-[9px] font-bold text-white/30 truncate">SYSOPS-ADMIN</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full flex items-center justify-center gap-3 text-red-500 hover:bg-red-500/10 h-12 rounded-xl"
            onClick={() => logout()}
          >
            <LogOut size={18} />
            <span className="hidden lg:block text-xs font-black uppercase tracking-widest">Terminate Session</span>
          </Button>
        </div>
      </div>

      {/* Main Command Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Terminal Header */}
        <header className="h-20 bg-black/80 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-8 relative z-40">
          <div className="flex items-center gap-8">
            <div>
              <h2 className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-2">
                <span className="text-red-500 font-mono text-lg">~/</span>
                {menus.find(m => m.id === activeMenu)?.label}
              </h2>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded text-[9px] font-black text-green-500 uppercase tracking-widest">
                   <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_green]" />
                   Sectors Grid [ON]
                </div>
                <div className="text-[9px] font-mono text-white/30 uppercase tracking-widest">
                  Lat: 41.0082° N, Long: 28.9784° E
                </div>
              </div>
            </div>
            
            <div className="hidden xl:flex items-center gap-4 border-l border-white/10 pl-8">
               <div className="text-left">
                  <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">System Entropy</p>
                  <p className="text-xs font-mono font-bold text-red-500">LOW [0.003ns]</p>
               </div>
               <div className="text-left">
                  <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Core Temp</p>
                  <p className="text-xs font-mono font-bold text-white">42°C</p>
               </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
               <p className="text-[10px] font-mono font-black text-white uppercase tracking-widest">
                 {currentTime.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
               </p>
               <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">{currentTime.toLocaleDateString()}</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <button className="relative group">
               <Bell size={18} className="text-white/40 group-hover:text-white transition-colors" />
               <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-black" />
            </button>
            <Avatar src={currentUser?.avatar} size="sm" cut={false} className="border-2 border-red-500/50" />
          </div>
        </header>

        {/* Dynamic Workspace */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-[0.98] relative">
          <div className="max-w-[1600px] mx-auto relative z-10">
            {activeMenu === 'profile' ? (
              <div className="h-[calc(100vh-160px)] overflow-hidden rounded-3xl border border-white/5 shadow-2xl relative bg-black/40 backdrop-blur-3xl">
                <UserProfile 
                  user={currentUser} 
                  onClose={() => setActiveMenu('dashboard')}
                  initialTab="posts"
                />
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMenu}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeMenu === 'dashboard' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
                      {stats.map((stat, i) => (
                        <div key={i} className="card-base p-6 group hover:translate-y-[-4px] transition-all cursor-pointer relative overflow-hidden bg-black/40 border-white/5">
                           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                              <stat.icon size={64} />
                           </div>
                           <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                             <stat.icon size={14} className={stat.color} /> {stat.label}
                           </h3>
                           <div className="flex items-end justify-between">
                             <p className={cn("text-4xl font-black tracking-tighter italic", stat.color)}>
                               {stat.value}
                             </p>
                             <div className={cn("text-[10px] font-black px-2 py-1 rounded-lg", stat.trend.includes('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500')}>
                               {stat.trend}
                             </div>
                           </div>
                        </div>
                      ))}

                      {/* Wide Dashboard Content */}
                      <div className="md:col-span-2 lg:col-span-3 space-y-6">
                        <div className="card-base p-8 min-h-[500px] flex flex-col bg-black/40 border-white/5">
                           <div className="flex items-center justify-between mb-8">
                             <div>
                               <h3 className="text-xl font-black italic uppercase tracking-tighter mb-1">Global Traffic Vectors</h3>
                               <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Real-time user clustering across 48 sectors</p>
                             </div>
                             <div className="flex gap-2">
                               <Button size="xs" variant="glass" className="text-[8px] font-black uppercase">Live Render</Button>
                               <Button size="xs" variant="outline" className="text-[8px] font-black uppercase">Refresh Neural</Button>
                             </div>
                           </div>
                           
                           {/* Decorative Layout Elements */}
                           <div className="flex-1 border border-white/5 rounded-2xl bg-black/40 flex items-center justify-center relative overflow-hidden group">
                              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500 via-transparent to-transparent" />
                              <div className="z-10 text-center space-y-4">
                                <motion.div 
                                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                                  transition={{ repeat: Infinity, duration: 4 }}
                                  className="w-32 h-32 rounded-full border-2 border-red-500/20 flex items-center justify-center mx-auto"
                                >
                                   <Globe size={48} className="text-red-500 animate-pulse" />
                                </motion.div>
                                <div>
                                  <h4 className="text-sm font-black uppercase tracking-widest text-white">Neural Mapping Engaged</h4>
                                  <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest mt-1">Simulating 1.2M concurrent interactions...</p>
                                </div>
                              </div>
                              
                              {/* Glitch Overlay Effect */}
                              <div className="absolute bottom-4 left-4 font-mono text-[8px] text-green-500/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div>&gt; SYNC_STATUS: CALIBRATED</div>
                                <div>&gt; MEMORY_POOL: 85.2%</div>
                                <div>&gt; ANOMALIES: 0</div>
                              </div>
                           </div>
                        </div>

                        {/* Quantum System Logs */}
                        <div className="card-base p-6 bg-black border border-white/5">
                           <div className="flex items-center gap-3 mb-4">
                              <Terminal size={14} className="text-green-500" />
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Quantum Log Stream [Reactive]</span>
                           </div>
                           <div className="font-mono text-[10px] space-y-2 max-h-[200px] overflow-y-auto no-scrollbar">
                              <div className="text-green-500/80">[12:04:15] <span className="text-white">CORE:</span> Memory leak prevented in Sector-B4. Sanitizing...</div>
                              <div className="text-blue-500/80">[12:04:18] <span className="text-white">AUTH:</span> MFA challenge bypassed for Trusted Root: @admin_yt. </div>
                              <div className="text-yellow-500/80">[12:04:22] <span className="text-white">DB:</span> Optimizing 12,400 user shards for low-latency retrieval.</div>
                              <div className="text-purple-500/80">[12:04:30] <span className="text-white">AI:</span> Neural Agent "Platz-Coach" successfully calculated match prediction with 92% confidence.</div>
                              <div className="text-green-500/80">[12:04:35] <span className="text-white">SOCKET:</span> 4.8K new connections established from Istanbul Sector.</div>
                              <div className="text-white/20 animate-pulse">_ await next system interrupt...</div>
                           </div>
                        </div>
                      </div>

                      {/* Right Control Panel Sidebar */}
                      <div className="space-y-6">
                         <div className="card-base p-6 bg-gradient-to-br from-red-600/20 to-transparent border-red-500/30">
                            <h3 className="text-sm font-black italic uppercase tracking-widest mb-4 flex items-center gap-2">
                              <Zap size={16} className="text-red-500" /> Priority Alerts
                            </h3>
                            <div className="space-y-3">
                               <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-[10px] font-black text-red-500 uppercase">System Spike</span>
                                    <span className="text-[8px] font-mono text-white/40">12:04</span>
                                  </div>
                                  <p className="text-[10px] text-white/70 leading-relaxed font-bold">Unusual login cluster detected in Sector B-12.</p>
                               </div>
                               <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-[10px] font-black text-yellow-500 uppercase">Verification Queue</span>
                                    <span className="text-[8px] font-mono text-white/40">11:58</span>
                                  </div>
                                  <p className="text-[10px] text-white/70 leading-relaxed font-bold">42 Pro-athletes awaiting manual ID review.</p>
                               </div>
                            </div>
                            <Button className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white font-black text-[10px] uppercase tracking-[0.2em] h-10">Clear All Waves</Button>
                         </div>

                         <div className="card-base p-6 bg-black/40 border-white/5">
                            <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-4">Neural Resource Distribution</h4>
                            <div className="space-y-4">
                               {[
                                 { label: 'Compute', val: '82%', col: 'bg-blue-500' },
                                 { label: 'Latency', val: '12ms', col: 'bg-green-500' },
                                 { label: 'Storage', val: '45%', col: 'bg-purple-500' },
                                 { label: 'Security', val: '99%', col: 'bg-red-500' }
                               ].map((res, i) => (
                                 <div key={i}>
                                   <div className="flex justify-between text-[10px] font-black uppercase mb-1.5">
                                      <span className="text-white/60">{res.label}</span>
                                      <span className="text-white">{res.val}</span>
                                   </div>
                                   <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                      <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: res.val }}
                                        className={cn("h-full", res.col)}
                                      />
                                   </div>
                                 </div>
                               ))}
                            </div>
                         </div>

                         <div className="card-base p-6 text-center space-y-4 group cursor-pointer hover:bg-white/5 transition-all bg-black/40 border-white/5">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto transition-transform group-hover:rotate-12">
                               <Terminal size={24} className="text-white/40 group-hover:text-white" />
                            </div>
                            <div>
                               <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Execute Macro</p>
                               <h5 className="text-xs font-bold text-white uppercase italic">Deep Scan System</h5>
                            </div>
                         </div>
                      </div>
                    </div>
                  ) : (
                    <div className="card-base p-12 min-h-[600px] flex items-center justify-center relative overflow-hidden bg-black/40 border-white/5">
                       <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
                          {menus.find(m => m.id === activeMenu)?.icon}
                       </div>
                       <div className="text-center space-y-6 max-w-lg">
                          <div className="w-20 h-20 bg-red-500/10 border border-red-500/20 rounded-3xl flex items-center justify-center mx-auto text-red-500 mb-4">
                             {menus.find(m => m.id === activeMenu)?.icon}
                          </div>
                          <h3 className="text-3xl font-black italic uppercase tracking-tighter">{menus.find(m => m.id === activeMenu)?.label} Controller</h3>
                          <p className="text-sm font-bold text-white/40 leading-relaxed uppercase tracking-widest">
                             Initializing connection to {menus.find(m => m.id === activeMenu)?.label} Neural Core... 
                             Access granted for admin level ROOT.
                          </p>
                          <div className="flex gap-4 justify-center">
                             <Button variant="primary" className="bg-red-500 px-6 font-black uppercase text-[10px]">Execute Sync</Button>
                             <Button variant="outline" className="border-white/10 px-6 font-black uppercase text-[10px]">Diagnostics</Button>
                          </div>
                       </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </main>
      </div>
      
      {/* Visual Glitch Elements */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500/20 to-transparent opacity-50 z-[100] pointer-events-none" />
      <div className="fixed top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-red-500/20 to-transparent opacity-50 z-[100] pointer-events-none" />
    </div>
  );
};

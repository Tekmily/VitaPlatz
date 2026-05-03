import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import { 
  Activity, Users, Target, Shield, Brain, Heart, Zap, 
  MapPin, Clock, BarChart3, Search, Database, List, 
  CheckCircle2, AlertCircle, FileText, TrendingUp, Award,
  Crosshair, Microscope, Clipboard, Timer, LogOut, Settings,
  Stethoscope, Dumbbell, UserCheck, MessageSquare
} from 'lucide-react';
import { Avatar, Button, Badge } from '../ui/UI';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const ExpertPanel: React.FC = () => {
  const { currentUser, logout, users, matches, clubs } = useAppContext();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const isScout = currentUser?.appRole === 'Scout';
  const isReferee = currentUser?.appRole === 'Referee';
  const isCoach = currentUser?.appRole === 'Coach';
  const isHealth = ['Doctor', 'Physiotherapist', 'Nutritionist'].includes(currentUser?.appRole as string);

  const getMenus = () => {
    const base = [{ id: 'dashboard', label: 'Command Center', icon: <Activity size={18} /> }];

    if (isScout) {
      base.push(
        { id: 'database', label: 'Talent Bank', icon: <Database size={18} /> },
        { id: 'radar', label: 'Neural Radar', icon: <Search size={18} /> },
        { id: 'watchlist', label: 'Watchlist', icon: <List size={18} /> }
      );
    } else if (isReferee) {
      base.push(
        { id: 'matches', label: 'Match Log', icon: <Clipboard size={18} /> },
        { id: 'incidents', label: 'VAR Feed', icon: <Timer size={18} /> },
        { id: 'fitness', label: 'Integrity Stats', icon: <Heart size={18} /> }
      );
    } else if (isCoach) {
      base.push(
        { id: 'team', label: 'Squad Matrix', icon: <Users size={18} /> },
        { id: 'tactics', label: 'Tactic Board', icon: <Shield size={18} /> },
        { id: 'training', label: 'Session Forge', icon: <Dumbbell size={18} /> }
      );
    } else if (isHealth) {
      base.push(
        { id: 'patients', label: 'Medical Records', icon: <Stethoscope size={18} /> },
        { id: 'rehab', label: 'Healing Curves', icon: <Activity size={18} /> },
        { id: 'nutrition', label: 'Bio-Balance', icon: <Microscope size={18} /> }
      );
    }

    base.push({ id: 'settings', label: 'Settings', icon: <Settings size={18} /> });
    return base;
  };

  const menus = getMenus();

  // DASHBOARD COMPONENTS
  const ScoutDashboard = () => (
    <div className="space-y-8">
      <div className="card-base p-8 bg-gradient-to-br from-bg-sidebar to-transparent border-lime-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <Target size={120} className="text-lime-primary" />
        </div>
        <div className="relative z-10">
          <Badge className="bg-lime-primary text-black mb-4 font-black">AI-Enhanced Scout</Badge>
          <h1 className="text-4xl font-black italic tracking-tighter text-white mb-2 uppercase">Neural Talent Finder</h1>
          <p className="text-white/40 text-sm max-w-sm font-bold tracking-widest leading-relaxed">
            Scan thousands of players using deep-learning metrics. Uncover the next generational talent before anyone else.
          </p>
          <div className="flex gap-4 mt-8">
            <Button className="bg-lime-primary text-black font-black italic uppercase">
              <Crosshair size={16} className="mr-2" /> Start Smart Scan
            </Button>
            <Button variant="outline" className="border-white/10 text-white font-black italic uppercase">
              Comparison Grid
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="col-span-2 card-base p-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6 italic">High Potential Discovery</h3>
            <div className="grid grid-cols-2 gap-4">
               {users.slice(0, 4).map(u => (
                  <div key={u.id} className="p-4 bg-white/5 rounded-3xl border border-white/5 hover:border-lime-primary/30 transition-all flex items-center gap-4 group">
                     <div className="relative">
                        <Avatar src={u.avatar} size="md" />
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-lime-primary flex items-center justify-center text-black text-[10px] font-black italic">
                          84
                        </div>
                     </div>
                     <div className="flex-1">
                        <div className="text-sm font-bold">{u.name}</div>
                        <div className="text-[10px] font-black text-lime-primary uppercase">{u.sportRole || 'Player'}</div>
                     </div>
                     <Button size="sm" variant="ghost" className="text-white/20 hover:text-white">
                        <Award size={18} />
                     </Button>
                  </div>
               ))}
            </div>
         </div>
         <div className="card-base p-6 border-white/5">
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6">Market Trends</h3>
            <div className="space-y-4">
               {['Forward Demand', 'Youth Academy Cost', 'Scout Coverage'].map((t, i) => (
                  <div key={t} className="space-y-1">
                     <div className="flex justify-between text-[10px] font-black uppercase">
                        <span>{t}</span>
                        <span className={i === 0 ? "text-lime-primary" : "text-white/40"}>+{i*12 + 5}%</span>
                     </div>
                     <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-current opacity-40" style={{ width: `${Math.random() * 100}%` }} />
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );

  const RefereeDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Match Integrity', value: '99.2%', desc: 'Decision Accuracy', icon: <Shield /> },
          { label: 'VAR Reviews', value: '18', desc: 'Total Requests', icon: <Timer /> },
          { label: 'Yellow Cards', value: '142', desc: 'Season Total', icon: <AlertCircle /> },
          { label: 'Fitness Rank', value: 'Elite', desc: 'Peak Performance', icon: <Zap /> },
        ].map((stat, i) => (
          <div key={i} className="logo-style-card !p-6 border-white/5 bg-white/5 group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-yellow-500/10 rounded-xl flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <Badge className="bg-yellow-500 text-black border-none text-[8px]">{stat.desc}</Badge>
            </div>
            <div className="text-3xl font-black italic tracking-tighter text-white">{stat.value}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-40">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-base p-6">
           <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
             <Clipboard size={16} className="text-yellow-500" /> Assigned Matches
           </h3>
           <div className="space-y-4">
              {matches.slice(0, 3).map(m => (
                <div key={m.id} className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5 group hover:border-yellow-500/40 transition-all">
                   <div>
                      <div className="text-xs font-bold uppercase tracking-tight">{m.teamA.name} vs {m.teamB.name}</div>
                      <div className="text-[9px] font-black text-white/20 uppercase mt-0.5">{m.sport} • TOMORROW 20:00</div>
                   </div>
                   <Button size="sm" className="bg-yellow-500 text-black font-black uppercase italic text-[10px]">
                      Accept Call
                   </Button>
                </div>
              ))}
           </div>
        </div>
        <div className="card-base p-6 bg-yellow-500/5 border-yellow-500/20">
           <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6">Decision Training (AI)</h3>
           <div className="aspect-video rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center relative overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover opacity-20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                 <div className="text-center">
                    <div className="text-xs font-black uppercase italic">Scenario #412</div>
                    <div className="text-[10px] font-bold text-white/40 uppercase mt-1">Penalty or Dive?</div>
                 </div>
                 <Button size="sm" className="bg-white text-black font-black uppercase italic text-[10px]">Analyze Clip</Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  const HealthDashboard = () => (
    <div className="space-y-8">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-base p-8 bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/20">
             <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                   <Microscope size={32} />
                </div>
                <div>
                   <h2 className="text-2xl font-black italic tracking-tighter uppercase">Biometric Hub</h2>
                   <p className="text-[10px] font-black tracking-widest text-emerald-400/60 uppercase">Peak Performance Monitoring</p>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                   <div className="text-[8px] font-black uppercase text-white/40 mb-1">Active Rehabs</div>
                   <div className="text-2xl font-black italic">14 Players</div>
                </div>
                <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                   <div className="text-[8px] font-black uppercase text-white/40 mb-1">Clinic Vitals</div>
                   <div className="text-2xl font-black italic">Status: OK</div>
                </div>
             </div>
          </div>

          <div className="card-base p-8">
             <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                <AlertCircle size={16} className="text-red-500" /> Critical Care List
             </h3>
             <div className="space-y-4">
                {users.slice(4, 7).map(u => (
                  <div key={u.id} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl">
                     <Avatar src={u.avatar} size="sm" />
                     <div className="flex-1">
                        <div className="text-xs font-bold">{u.name}</div>
                        <div className="text-[9px] font-black text-red-500 uppercase">ACL Strain - Stage 2</div>
                     </div>
                     <Badge className="bg-red-500/10 text-red-500 border-none text-[8px]">In Recovery</Badge>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );

  const CoachDashboard = () => (
    <div className="space-y-8">
       <div className="card-base p-8 bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20">
          <div className="flex items-center justify-between mb-8">
             <div>
                <h2 className="text-3xl font-black italic tracking-tighter uppercase">Tactical Command</h2>
                <p className="text-[10px] font-black tracking-widest text-orange-400 uppercase">Master the match dynamics</p>
             </div>
             <Button className="bg-orange-500 text-white font-black uppercase italic text-xs tracking-widest shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                Launch Tactic Board
             </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
                <div className="flex items-center justify-between mb-4">
                   <Users size={20} className="text-orange-400" />
                   <Badge variant="outline" className="text-[8px] font-black opacity-40">Ready</Badge>
                </div>
                <div className="text-2xl font-black italic">Active Squad</div>
                <p className="text-[10px] font-bold text-white/40 uppercase mt-1">22 Players • 3 Goalkeepers</p>
             </div>
             <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
                <div className="flex items-center justify-between mb-4">
                   <Target size={20} className="text-orange-400" />
                   <span className="text-[8px] font-black text-orange-400">Target Reached</span>
                </div>
                <div className="text-2xl font-black italic text-orange-400">4-3-3 Hybrid</div>
                <p className="text-[10px] font-bold text-white/40 uppercase mt-1">Active Formation Synergy</p>
             </div>
             <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
                <div className="flex items-center justify-between mb-4">
                   <Zap size={20} className="text-orange-400" />
                   <span className="text-[8px] font-black text-green-500">+12%</span>
                </div>
                <div className="text-2xl font-black italic">Training Flow</div>
                <p className="text-[10px] font-bold text-white/40 uppercase mt-1">Weekly Intensity Level</p>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card-base p-8">
             <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-8 flex items-center gap-2">
                <BarChart3 size={16} /> Performance Matrix
             </h3>
             <div className="space-y-6">
                {[
                  { label: 'Attacking Efficiency', val: 78 },
                  { label: 'Defensive Solidity', val: 64 },
                  { label: 'Set Piece Success', val: 45 }
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-[10px] font-black uppercase mb-2 opacity-60">
                      <span>{stat.label}</span>
                      <span>{stat.val}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${stat.val}%` }}
                        className="h-full bg-orange-500 shadow-[0_0_10px_#f97316]" 
                      />
                    </div>
                  </div>
                ))}
             </div>
          </div>

          <div className="card-base p-8 bg-black/40 border-white/5">
             <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-8">Next Opponent Intel</h3>
             <div className="flex items-center gap-8 p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center font-black italic text-xl">FC</div>
                <div className="flex-1">
                   <div className="text-lg font-black italic uppercase">London Titans</div>
                   <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Counter-Attack Specialist</div>
                   <div className="flex gap-2 mt-4 text-[8px] font-black uppercase tracking-widest text-red-500">
                      <span>Low Def. Block</span>
                      <span>High Press</span>
                   </div>
                </div>
             </div>
             <Button variant="outline" className="w-full mt-6 h-12 border-white/10 font-black uppercase italic text-[10px]">Prepare Strategy</Button>
          </div>
       </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-bg-sidebar border-r border-white/5 flex flex-col relative z-20">
        <div className="p-8">
          <div className="flex items-center gap-3">
             <div className={cn(
               "w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-xl",
               isScout ? "bg-lime-primary text-black" : isReferee ? "bg-yellow-500" : isCoach ? "bg-orange-500" : "bg-emerald-500"
             )}>
                {isScout ? <Crosshair size={22} /> : isReferee ? <Activity size={22} /> : isCoach ? <Users size={22} /> : <Stethoscope size={22} />}
             </div>
             <h1 className="text-xl font-display font-black italic tracking-tighter uppercase leading-none">
               Expert<br />Panel
             </h1>
          </div>
          <p className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40 mt-4 ml-1">Secure Domain Access</p>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-4">
            {menus.map(menu => (
              <button
                key={menu.id}
                onClick={() => setActiveMenu(menu.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all",
                  activeMenu === menu.id 
                    ? (isScout ? "bg-lime-primary text-black" : isReferee ? "bg-yellow-500 text-black" : isCoach ? "bg-orange-500 text-white" : "bg-emerald-500 text-white")
                    : "text-text-primary/40 hover:bg-white/5 hover:text-white"
                )}
              >
                {menu.icon}
                {menu.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          <div className="p-4 rounded-3xl bg-white/5 border border-white/5 mb-4">
            <div className="flex items-center gap-3">
              <Avatar src={currentUser?.avatar} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-black uppercase tracking-widest truncate">{currentUser?.name}</p>
                <p className="text-[9px] font-bold text-white/30 uppercase truncate">{currentUser?.appRole}</p>
              </div>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full text-red-500/60 hover:text-red-500 font-black uppercase tracking-widest text-[10px]"
            onClick={() => logout()}
          >
            <LogOut size={16} className="mr-2" /> Deauthorize
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-[0.98] relative">
        <header className="h-20 bg-bg-primary/40 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-10 relative z-10">
          <h2 className="text-2xl font-black italic tracking-tighter uppercase">
            {menus.find(m => m.id === activeMenu)?.label}
          </h2>
          <div className="flex items-center gap-4">
             <Badge variant="outline" className="border-white/10 uppercase font-black text-[9px] tracking-[0.2em] px-4 py-1.5 h-auto">
               System Active: {new Date().toLocaleTimeString()}
             </Badge>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-10 relative z-10">
          <motion.div 
            key={activeMenu}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-max-w-7xl mx-auto"
          >
            {activeMenu === 'dashboard' && (
              isScout ? <ScoutDashboard /> : 
              isReferee ? <RefereeDashboard /> :
              isHealth ? <HealthDashboard /> :
              isCoach ? <CoachDashboard /> :
              <div className="py-20 text-center text-white/20 font-black italic text-4xl uppercase italic tracking-tighter">Initializing Expert Nodes...</div>
            )}
            
            {activeMenu !== 'dashboard' && (
               <div className="bg-white/5 border border-white/5 rounded-[40px] p-20 min-h-[600px] flex items-center justify-center backdrop-blur-3xl">
                  <div className="text-center space-y-6">
                     <div className={cn(
                        "w-20 h-20 rounded-3xl flex items-center justify-center mx-auto text-white shadow-2xl",
                        isScout ? "bg-lime-primary text-black" : isReferee ? "bg-yellow-500 text-black" : isCoach ? "bg-orange-500" : "bg-emerald-500"
                     )}>
                        {menus.find(m => m.id === activeMenu)?.icon}
                     </div>
                     <h3 className="text-3xl font-black italic tracking-tighter uppercase">{menus.find(m => m.id === activeMenu)?.label} Module</h3>
                     <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Operational clearance granted. Syncing sector data...</p>
                  </div>
               </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

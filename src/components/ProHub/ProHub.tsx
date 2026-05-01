import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, Search, Users, TrendingUp, Star, Target, 
  MessageSquare, Calendar, Activity, Shield, Trophy, 
  ChevronRight, ArrowUpRight, Zap, Filter, LayoutGrid, List,
  Heart, Sparkles, Files, Radio, Mic, Camera, MapPin, 
  Stethoscope, Thermometer, Brain, Clock, ShieldCheck, BarChart3
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button, Badge, Input } from '../ui/UI';
import { cn } from '@/lib/utils';
import { Crown, Lock } from 'lucide-react';

/**
 * PURPOSE:
 * Professional roles hub that unifies the dashboard experience.
 */
export const ProHub: React.FC = () => {
  const { currentUser, users, posts, matches, accentColor, setActiveProfileUserId, showToast, setActiveOverlay } = useAppContext();
  const [activeSubTab, setActiveSubTab] = useState('overview');

  const isPro = currentUser?.membershipTier === 'Profesyonel' || currentUser?.membershipTier === 'Elit';
  const isElite = currentUser?.membershipTier === 'Elit';
  
  const role: any = currentUser.appRole || currentUser.role;

  // Unified Header for all Pros
  const ProHeader = () => (
    <div className="mb-8 p-8 cut-corner bg-gradient-to-br from-white/5 to-transparent border border-white/5 relative overflow-hidden group">
      <div 
        className="absolute -top-24 -right-24 w-96 h-96 blur-[120px] opacity-20 transition-all group-hover:opacity-30"
        style={{ background: `radial-gradient(circle, ${accentColor}, transparent)` }}
      />
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <Badge className="bg-white/10 text-white border-white/10 px-4 py-1.5 uppercase font-black tracking-widest text-[10px]">
            {String(role)} Workspace
          </Badge>
          {currentUser.membershipTier && currentUser.membershipTier !== 'Standart' && (
             <div className={cn(
               "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1 shadow-lg",
               currentUser.membershipTier === 'Elit' ? "bg-amber-400 text-black shadow-amber-400/20" : "bg-blue-400 text-white shadow-blue-400/20"
             )}>
               {currentUser.membershipTier === 'Elit' ? <Crown size={12} /> : <Zap size={12} />}
               {currentUser.membershipTier}
             </div>
          )}
        </div>
        <h1 className="text-4xl font-black italic tracking-tighter text-white mb-2 uppercase">
          Welcome back, {currentUser.name.split(' ')[0]}
        </h1>
        <p className="text-white/40 text-sm max-w-md uppercase font-bold tracking-widest leading-relaxed">
           Managing {role === 'Scout' ? 'talent discovery' : 'professional operations'} in the sports ecosystem.
        </p>
      </div>
    </div>
  );

  // --- ROLE SPECIFIC MODULES ---

  const ScoutModule = () => (
    <div className="space-y-8">
      {/* Talent Watchlist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-base p-6 bg-white/5 border-white/5 group hover:border-lime-primary/30 transition-all">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
               <Target size={16} className="text-lime-primary" /> Potential Discoveries
             </h3>
             <Button variant="ghost" size="xs" className="text-[10px] opacity-40">View All</Button>
          </div>
          <div className="space-y-4">
             {users.slice(0, 3).map(u => (
               <div key={u.id} className="flex items-center justify-between p-3 bg-black/40 rounded-2xl border border-white/5 hover:bg-white/5 transition-all cursor-pointer" onClick={() => setActiveProfileUserId(u.id)}>
                  <div className="flex items-center gap-3">
                     <Avatar src={u.avatar} size="sm" />
                     <div className="flex flex-col">
                        <span className="text-xs font-bold">{u.name}</span>
                        <span className="text-[10px] text-white/40">{String(u.branch)} • {u.rank}</span>
                     </div>
                  </div>
                  <div className="text-right">
                     <div className="text-[10px] font-black text-lime-primary italic">94% Fit</div>
                     <div className="text-[8px] opacity-30 uppercase font-bold">Match Score</div>
                  </div>
               </div>
             ))}
          </div>
        </div>

        <div className="card-base p-6 bg-white/5 border-white/5">
           <h3 className="text-xs font-black uppercase tracking-widest flex items-center gap-2 mb-6">
             <TrendingUp size={16} className="text-blue-500" /> Markets Trends
           </h3>
           <div className="space-y-4">
              {[
                { label: 'Rising Footballers', value: '+12%', color: 'text-lime-primary' },
                { label: 'Unsigned MMA Talent', value: '+5%', color: 'text-amber-500' },
                { label: 'Berlin Area Prospects', value: '24 New', color: 'text-blue-500' },
              ].map((trend, i) => (
                <div key={i} className="flex items-center justify-between p-3 border-b border-white/5 last:border-0">
                  <span className="text-[10px] font-bold uppercase tracking-tight">{trend.label}</span>
                  <span className={cn("text-[10px] font-black italic", trend.color)}>{trend.value}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
      
      {/* Scout Discovery Feed */}
      <div className="card-base p-6 relative overflow-hidden group">
         {!isPro && (
           <div className="absolute inset-0 z-20 bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center">
             <div className="p-4 bg-white/5 rounded-full mb-4">
               <Lock className="text-blue-400" size={32} />
             </div>
             <h4 className="text-lg font-black uppercase italic tracking-tighter">Pro Discovery Active</h4>
             <p className="text-white/40 text-[10px] mt-2 uppercase font-bold tracking-[0.2em] max-w-[200px]">Performans verilerine dayalı gerçek zamanlı yetenek akışını açın.</p>
             <Button 
               variant="primary" 
               className="mt-6 bg-blue-400 text-white px-8 h-10 rounded-xl"
               onClick={() => setActiveOverlay('membership')}
             >
               YÜKSELT
             </Button>
           </div>
         )}
         <h3 className={cn("text-xs font-black uppercase tracking-widest mb-6 flex items-center gap-2", !isPro && "blur-sm")}>
           <Zap size={16} className="text-yellow-400" /> Talent Stream
         </h3>
         <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", !isPro && "blur-md select-none opacity-20 transition-all")}>
            {posts.slice(0, 6).map(post => (
              <div key={post.id} className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer" onClick={() => setActiveProfileUserId(post.authorId)}>
                <img src={post.media?.[0] || 'https://images.unsplash.com/photo-1504462385-74841e06fb0b'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex flex-col justify-end">
                   <div className="text-[10px] font-black uppercase tracking-widest text-lime-primary mb-1">New Highlight</div>
                   <div className="text-xs font-bold line-clamp-1">{post.content}</div>
                </div>
                <div className="absolute top-3 right-3 glass p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowUpRight size={14} />
                </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );

  const CoachModule = () => (
    <div className="space-y-8">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-base p-6 col-span-2">
             <h3 className="text-xs font-black uppercase tracking-widest mb-6">Group Performance</h3>
             <div className="h-64 flex items-end justify-between px-4 pb-4">
                {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                  <div key={i} className="w-8 bg-blue-500/20 rounded-t-xl relative group">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-xl group-hover:bg-lime-primary transition-colors"
                    />
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-bold opacity-40 uppercase">Day {i+1}</div>
                  </div>
                ))}
             </div>
          </div>
          <div className="card-base p-6 flex flex-col justify-between">
             <div>
                <h3 className="text-xs font-black uppercase tracking-widest mb-6">Training Roster</h3>
                <div className="space-y-3">
                   {users.slice(4, 8).map(u => (
                     <div key={u.id} className="flex items-center gap-3">
                        <Avatar src={u.avatar} size="xs" />
                        <span className="text-[10px] font-bold">{u.name}</span>
                        <div className="ml-auto w-2 h-2 rounded-full bg-lime-primary animate-pulse" />
                     </div>
                   ))}
                </div>
             </div>
             <Button className="w-full mt-6 bg-white text-black font-black uppercase italic text-[10px]">Start Live Session</Button>
          </div>
       </div>
    </div>
  );

  const MedicalModule = () => (
    <div className="space-y-8 relative overflow-hidden">
       {!isPro && (
         <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center p-8 text-center">
            <div className="p-5 bg-white/5 rounded-2xl mb-6">
              <Stethoscope size={40} className="text-blue-400" />
            </div>
            <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Medical Analytics Pro</h3>
            <p className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] max-w-sm mb-8 leading-relaxed">
               Gelişmiş sağlık takibi, sakatlık analizleri ve sporcu rehabilitasyon modüllerine erişmek için Profesyonel plana geçin.
            </p>
            <Button 
               className="bg-blue-400 text-white font-black uppercase px-12 h-14 rounded-2xl italic tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-400/20"
               onClick={() => setActiveOverlay('membership')}
            >
               HEMEN YÜKSELT
            </Button>
         </div>
       )}
       <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-6 transition-all", !isPro && "blur-xl opacity-20 pointer-events-none")}>
          {[
            { label: 'Active Consultations', value: '12', icon: <MessageSquare /> },
            { label: 'Recovery Tracking', value: '5 Athletes', icon: <Activity /> },
            { label: 'Critical Reports', value: '2', icon: <ShieldCheck className="text-red-500" /> },
          ].map((stat, i) => (
            <div key={i} className="card-base p-6 bg-white/5 border-white/5">
               <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">{stat.icon}</div>
                  <Badge variant="outline" className="text-[8px]">PRO VIEW</Badge>
               </div>
               <div className="text-3xl font-black italic text-white">{stat.value}</div>
               <div className="text-[10px] font-bold uppercase tracking-widest opacity-40 mt-1">{stat.label}</div>
            </div>
          ))}
       </div>

       <div className="card-base p-6">
          <h3 className="text-xs font-black uppercase tracking-widest mb-6 flex items-center gap-2">
            <Stethoscope size={16} className="text-blue-400" /> Patient Progress (Athletes)
          </h3>
          <div className="space-y-4">
             {users.slice(0, 3).map((u, i) => (
               <div key={u.id} className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                     <Avatar src={u.avatar} size="sm" />
                     <div>
                        <div className="text-sm font-bold">{u.name}</div>
                        <div className="text-[10px] opacity-40 uppercase font-black">Strain Recovery • Day {12+i}</div>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="text-right">
                        <div className="text-[10px] font-bold text-lime-primary">82%</div>
                        <div className="text-[8px] opacity-30 uppercase font-black">Health</div>
                     </div>
                     <Button size="sm" variant="outline" className="text-[10px] font-black uppercase border-white/10 h-8">Update Status</Button>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 pt-24 pb-32">
      <ProHeader />

      <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar pb-2">
         {[
           { id: 'overview', label: 'Dashboard', icon: <LayoutGrid size={16} /> },
           { id: 'messages', label: 'Messages', icon: <MessageSquare size={16} /> },
           { id: 'calendar', label: 'Schedule', icon: <Calendar size={16} /> },
           { id: 'stats', label: 'Statistics', icon: <BarChart3 size={16} /> },
         ].map(tab => (
           <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={cn(
              "px-6 py-3 rounded-2xl flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all shrink-0",
              activeSubTab === tab.id ? "bg-white text-black shadow-xl" : "bg-white/5 text-white/40 hover:bg-white/10"
            )}
           >
            {tab.icon}
            {tab.label}
           </button>
         ))}
      </div>

      <motion.div
        key={activeSubTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {activeSubTab === 'overview' && (
          <>
            {String(role) === 'Scout' && <ScoutModule />}
            {String(role) === 'Coach' && <CoachModule />}
            {String(role) === 'Doctor' && <MedicalModule />}
            {/* Fallback for other pros */}
            {String(role) !== 'Scout' && String(role) !== 'Coach' && String(role) !== 'Doctor' && (
               <div className="card-base p-12 text-center bg-white/5">
                 <Briefcase size={40} className="mx-auto mb-4 opacity-20" />
                 <h3 className="text-xl font-black italic uppercase italic">Professional Control Center</h3>
                 <p className="text-white/40 text-xs mt-2 uppercase font-bold tracking-widest leading-relaxed">
                   Your role-specific tools are being synchronized. {String(role)} panels are now unified with the platform experience.
                 </p>
               </div>
            )}
          </>
        )}
        
        {activeSubTab === 'messages' && (
           <div className="card-base p-12 bg-white/5 text-center">
             <MessageSquare size={40} className="mx-auto mb-4 opacity-20" />
             <h3 className="text-xl font-black italic uppercase italic">Professional Network</h3>
             <p className="text-white/40 text-xs mt-2 uppercase font-bold tracking-widest leading-relaxed">
               Secure direct lines between you and the athletes are active.
             </p>
           </div>
        )}
      </motion.div>
    </div>
  );
};

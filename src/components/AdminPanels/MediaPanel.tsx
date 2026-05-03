import React, { useState, useEffect } from 'react';
import { useAppContext } from '@/context/AppContext';
import { 
  Camera, Video, FileText, Image as ImageIcon, Mic, Activity, 
  Settings, LogOut, Upload, Zap, Radio, Users, MessageSquare, 
  TrendingUp, Headphones, Play, Pause, Square, Layers, Sparkles, 
  Newspaper, Bookmark, BarChart3, Clock, MapPin
} from 'lucide-react';
import { Avatar, Button, Badge } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const MediaPanel: React.FC = () => {
  const { currentUser, logout, accentColor, matches, users, posts } = useAppContext();
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [isLiveBoothActive, setIsLiveBoothActive] = useState(false);
  const [reactions, setReactions] = useState<{ id: number; emoji: string; x: number }[]>([]);
  const [activeViewers, setActiveViewers] = useState(users.slice(0, 5));
  const [upcomingBroadcasts] = useState([
    { id: 'b1', title: 'Champions Final', time: 'Starting in 5m', matchId: '1' }
  ]);

  // Role Checks
  const isCommentator = currentUser?.appRole === 'Commentator';
  const isJournalist = currentUser?.appRole === 'Journalist';
  const isPhotographer = currentUser?.appRole === 'Photographer';

  const getMenus = () => {
    const base = [
      { id: 'dashboard', label: 'Dashboard', icon: <Activity size={18} /> },
    ];

    if (isCommentator) {
      base.push(
        { id: 'matches', label: 'Live Booth', icon: <Radio size={18} /> },
        { id: 'recordings', label: 'Voice Archive', icon: <Headphones size={18} /> },
        { id: 'stats', label: 'Player Analytics', icon: <TrendingUp size={18} /> }
      );
    } else if (isJournalist) {
      base.push(
        { id: 'articles', label: 'Press Room', icon: <FileText size={18} /> },
        { id: 'interviews', label: 'Interviews', icon: <Users size={18} /> },
        { id: 'news', label: 'Breaking News', icon: <Zap size={18} /> }
      );
    } else if (isPhotographer) {
      base.push(
        { id: 'gallery', label: 'Galleries', icon: <ImageIcon size={18} /> },
        { id: 'equipment', label: 'Asset Manager', icon: <Layers size={18} /> }
      );
    }

    base.push({ id: 'settings', label: 'Settings', icon: <Settings size={18} /> });
    return base;
  };

  const menus = getMenus();

  // DASHBOARDS
  const CommentatorDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Live Hours', value: '42h', desc: 'This Month', icon: <Clock /> },
          { label: 'Avg Viewers', value: '12.4K', desc: 'Match Day', icon: <Users /> },
          { label: 'Voice Rating', value: '4.9', desc: 'Fan Feedback', icon: <Sparkles /> },
          { label: 'Catchphrases', value: '18', desc: 'Soundboard', icon: <Mic /> },
        ].map((stat, i) => (
          <div key={i} className="card-base !p-6 border-white/5 bg-white/5 hover:border-blue-500/30 transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <Badge className="bg-blue-500 text-white border-none">{stat.desc}</Badge>
            </div>
            <div className="text-3xl font-black italic tracking-tighter text-white">{stat.value}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-40">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-base p-6 border-blue-500/20 bg-blue-500/5">
           <h3 className="font-black italic uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
             <Radio size={16} className="text-blue-500 animate-pulse" /> Trending Matches for Commentating
           </h3>
           <div className="space-y-4">
             {matches.slice(0, 3).map(match => (
               <div key={match.id} className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5 hover:border-blue-500/40 transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                       <div className="text-xs font-black">{match.teamA.score} - {match.teamB.score}</div>
                       <div className="text-[8px] font-bold opacity-40 uppercase">LIVE {match.minute}'</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold">{match.teamA.name} vs {match.teamB.name}</div>
                      <div className="text-[9px] text-text-primary/40 uppercase font-black">{match.sport}</div>
                    </div>
                  </div>
                  <Button size="sm" className="bg-blue-500 text-white text-[10px] h-8 px-4 font-black italic uppercase" onClick={() => setIsLiveBoothActive(true)}>
                    Enter Booth
                  </Button>
               </div>
             ))}
           </div>
        </div>

        <div className="card-base p-6">
           <h3 className="font-black italic uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
             <Headphones size={16} className="text-purple-500" /> Recent Voice Highlights
           </h3>
           <div className="space-y-3">
              {[1,2,3].map(i => (
                <div key={i} className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition-colors group">
                   <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                     <Play size={16} fill="currentColor" />
                   </div>
                   <div className="flex-1">
                      <div className="text-[10px] font-black uppercase tracking-tight">"Incredible Goal" Call - Week {i+4}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                           <div className="h-full bg-purple-500" style={{ width: `${Math.random() * 100}%` }} />
                        </div>
                        <span className="text-[8px] font-mono text-white/40">00:1{i}</span>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );

  const JournalistDashboard = () => (
    <div className="space-y-8">
      <div className="card-base p-8 bg-gradient-to-br from-bg-sidebar to-transparent border-amber-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <FileText size={120} className="text-amber-500" />
        </div>
        <div className="relative z-10">
          <Badge className="bg-amber-500 text-white mb-4">Journalist Portal</Badge>
          <h1 className="text-4xl font-black italic tracking-tighter text-white mb-2 uppercase">The Press Room</h1>
          <p className="text-text-primary/40 text-sm max-w-md uppercase font-bold tracking-widest leading-relaxed">
            Write breaking stories, set up interviews, and influence the narrative of the sports world.
          </p>
          <div className="flex gap-4 mt-8">
            <Button className="bg-amber-500 text-white font-black italic uppercase tracking-widest">
              <Zap size={16} className="mr-2" /> Publish Breaking
            </Button>
            <Button variant="outline" className="border-white/10 text-white font-black italic uppercase tracking-widest">
              Draft Article
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="col-span-2 card-base p-6">
            <h3 className="font-black italic uppercase tracking-widest text-sm mb-6">Recent Reports</h3>
            <div className="space-y-4">
               {posts.slice(0, 3).map(post => (
                 <div key={post.id} className="flex gap-4 p-4 bg-black/20 rounded-2xl border border-white/5 hover:border-amber-500/20 transition-all">
                    <img src={post.media?.[0] || 'https://images.unsplash.com/photo-1504462385-74841e06fb0b?auto=format&fit=crop&w=300&q=80'} className="w-24 h-16 object-cover rounded-xl" />
                    <div className="flex-1">
                       <div className="text-[10px] font-black text-amber-500 uppercase mb-1">Match Report</div>
                       <div className="text-xs font-bold leading-tight line-clamp-2">{post.content}</div>
                       <div className="flex items-center gap-3 mt-2 text-[8px] font-bold text-white/40 uppercase tracking-widest">
                         <span className="flex items-center gap-1"><Clock size={10} /> 2h ago</span>
                         <span className="flex items-center gap-1"><TrendingUp size={10} /> 4.2K reads</span>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="space-y-6">
            <div className="card-base p-6 bg-amber-500/5 border-amber-500/20">
               <h3 className="text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Users size={14} /> Interview Queue
               </h3>
               <div className="space-y-3">
                  {users.slice(0, 3).map(user => (
                    <div key={user.id} className="flex items-center justify-between p-2 hover:bg-white/5 rounded-xl transition-all">
                       <div className="flex items-center gap-2">
                          <Avatar src={user.avatar} size="xs" />
                          <span className="text-[10px] font-bold">{user.name}</span>
                       </div>
                       <Badge variant="outline" className="text-[8px] border-white/10 uppercase">Pending</Badge>
                    </div>
                  ))}
               </div>
            </div>

            <div className="card-base p-6 border-white/5">
                <h3 className="text-[10px] font-black uppercase tracking-widest mb-4">Live Keywords</h3>
                <div className="flex flex-wrap gap-2">
                   {['transfer', 'derby', 'injury', 'top-scorer', 'champions'].map(tag => (
                     <span key={tag} className="px-2 py-1 bg-black/40 border border-white/5 rounded text-[8px] font-black uppercase text-white/40">#{tag}</span>
                   ))}
                </div>
            </div>
         </div>
      </div>
    </div>
  );

  const sendReaction = (emoji: string) => {
    const newReaction = {
      id: Date.now(),
      emoji,
      x: Math.random() * 80 + 10, // Random percentage for animation
    };
    setReactions(prev => [...prev, newReaction]);
    setTimeout(() => {
      setReactions(prev => prev.filter(r => r.id !== newReaction.id));
    }, 3000);
  };

  // Live Booth Component (Fullscreen Overlay)
  const LiveBooth = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-[100] bg-black text-white flex flex-col"
    >
      <div className="h-16 flex items-center justify-between px-8 border-b border-white/10 bg-black/50 backdrop-blur-3xl">
         <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-red-500 animate-pulse flex items-center justify-center">
               <div className="w-2 h-2 rounded-full bg-white" />
            </div>
            <div className="font-black italic uppercase tracking-tighter text-xl">LIVE BOOTH <span className="text-red-500 ml-2">●</span></div>
         </div>
         <div className="flex items-center gap-6">
            <div className="flex -space-x-2 isolate">
              {activeViewers.map((u, i) => (
                <div key={u.id} className="relative group cursor-pointer" style={{ zIndex: activeViewers.length - i }}>
                  <Avatar src={u.avatar} size="xs" className="border-2 border-black" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-white text-black text-[8px] font-black uppercase px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity mb-2 whitespace-nowrap shadow-xl">
                    {u.name}
                  </div>
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-white/10 border-2 border-black flex items-center justify-center text-[10px] font-black">+14K</div>
            </div>
            <div className="text-right hidden sm:block">
               <div className="text-[10px] font-black uppercase opacity-40">Viewers</div>
               <div className="text-sm font-black italic">14,204</div>
            </div>
            <Button variant="ghost" className="text-white/40 hover:text-white" onClick={() => setIsLiveBoothActive(false)}>
               <LogOut size={20} />
            </Button>
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Feed/Controls */}
        <div className="w-80 border-r border-white/10 p-6 space-y-6 overflow-y-auto no-scrollbar">
           <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Broadcaster Toolkit</h4>
              <div className="grid grid-cols-2 gap-2">
                 <button className="h-20 rounded-2xl bg-white/5 border border-white/5 flex flex-col items-center justify-center gap-1 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all">
                    <Mic size={18} />
                    <span className="text-[8px] font-black uppercase">Main Mic</span>
                 </button>
                 <button className="h-20 rounded-2xl bg-white/5 border border-white/5 flex flex-col items-center justify-center gap-1 hover:bg-purple-500/20 hover:border-purple-500/40 transition-all">
                    <Headphones size={18} />
                    <span className="text-[8px] font-black uppercase">Intercom</span>
                 </button>
              </div>
           </div>

           <div className="card-base bg-blue-500/10 border-blue-500/20 p-4">
              <h4 className="text-[8px] font-black uppercase tracking-[0.3em] text-blue-400 mb-3">Upcoming Broadcasts</h4>
              <div className="space-y-2">
                 {upcomingBroadcasts.map(b => (
                   <div key={b.id} className="flex flex-col p-3 bg-white/5 rounded-xl border border-white/5">
                      <div className="text-[10px] font-bold">{b.title}</div>
                      <div className="text-[8px] opacity-40 uppercase tracking-widest mt-1">{b.time}</div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Catchphrase Soundboard</h4>
              <div className="space-y-2">
                 {['GOOOOL!', 'WHAT A SAVE!', 'IT\'S GONE!', 'UNBELIEVABLE!'].map(text => (
                   <button key={text} className="w-full py-3 rounded-xl bg-black/40 border border-white/5 text-[10px] font-black uppercase italic tracking-widest hover:bg-lime-primary hover:text-black transition-all">
                     {text}
                   </button>
                 ))}
              </div>
           </div>
        </div>

        {/* Center: Main Monitor */}
        <div className="flex-1 p-8 bg-black/80 flex flex-col gap-6 relative overflow-hidden">
           {/* Reaction Layer */}
           <div className="absolute inset-x-8 top-8 bottom-32 pointer-events-none z-50">
              <AnimatePresence>
                {reactions.map(r => (
                  <motion.div
                    key={r.id}
                    initial={{ y: '100%', opacity: 1, x: `${r.x}%`, scale: 1 }}
                    animate={{ y: '-100%', opacity: 0, scale: 2 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute bottom-0 text-4xl"
                  >
                    {r.emoji}
                  </motion.div>
                ))}
              </AnimatePresence>
           </div>

           <div className="aspect-video bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative">
              <img src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-red-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                CAM 1 - MAIN
              </div>
              
              {/* Virtual Overlay */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                 <div className="flex items-center gap-6">
                    <div className="text-3xl font-black italic tracking-tighter uppercase leading-none">
                       REAL MADRID <span className="text-white/20">VS</span> BARCELONA
                    </div>
                    <div className="text-4xl font-black italic text-lime-primary">3 - 2</div>
                 </div>
                 <div className="text-right">
                    <div className="text-xs font-black uppercase text-white/60">Injury Time</div>
                    <div className="text-2xl font-black italic">+4'</div>
                 </div>
              </div>
           </div>

           <div className="flex-1 grid grid-cols-2 gap-6 overflow-hidden">
              <div className="card-base p-6 bg-white/5">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-4">Live Match Log</h4>
                 <div className="space-y-3 overflow-y-auto max-h-[150px] no-scrollbar">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="flex gap-3 text-[10px] border-l-2 border-blue-500/30 pl-3 py-1">
                        <span className="font-mono text-blue-400">8{i}'</span>
                        <span className="font-bold">Subs: Bellingham out, Modric in.</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="card-base p-6 bg-white/5 flex flex-col justify-between">
                 <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-4">Emoji Reactions</h4>
                    <div className="flex gap-2">
                       {['🔥', '⚽', '👏', '😱', '😍', '🙌'].map(emoji => (
                         <button 
                          key={emoji} 
                          onClick={() => sendReaction(emoji)}
                          className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-xl hover:bg-white/10 hover:scale-110 transition-all active:scale-95"
                         >
                           {emoji}
                         </button>
                       ))}
                    </div>
                 </div>
                 <div className="flex items-center justify-center">
                    <div className="text-center">
                       <div className="text-4xl font-black italic text-lime-primary">94%</div>
                       <div className="text-[8px] font-black uppercase tracking-widest opacity-40 mt-1">Win Prob</div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Right: Social/Interaction */}
        <div className="w-80 border-l border-white/10 p-6 flex flex-col relative z-[60]">
           <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-6 font-display">Live Fan Chat</h4>
           <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar pb-20">
              {[1,2,3,4].map(i => {
                const userIndex = users.length > 0 ? (i % users.length) : null;
                const fanUser = userIndex !== null ? users[userIndex] : null;

                if (!fanUser) return null;

                return (
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    key={i} 
                    className="flex gap-3 group"
                  >
                     <Avatar src={fanUser.avatar} size="xs" />
                     <div className="flex-1 p-3 bg-white/5 rounded-2xl rounded-tl-none border border-white/5 group-hover:border-blue-500/20 transition-all">
                        <div className="text-[9px] font-bold text-white/40 mb-1">@{fanUser.username}</div>
                        <div className="text-[10px] font-medium leading-relaxed">This match is insane! Commentary is fire tonight {i % 2 === 0 ? '🔥' : '⚽'}</div>
                     </div>
                  </motion.div>
                );
              })}
           </div>
           
           {/* Reaction Alert Notification */}
           <AnimatePresence>
             {upcomingBroadcasts.length > 0 && (
               <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="absolute bottom-32 left-4 right-4 p-4 bg-lime-primary/10 border border-lime-primary/20 rounded-2xl backdrop-blur-xl"
               >
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-lime-primary flex items-center justify-center text-black">
                       <Radio size={14} />
                    </div>
                    <div>
                       <div className="text-[10px] font-black uppercase text-lime-primary">Go Live Soon</div>
                       <div className="text-[8px] font-bold opacity-60">Champions Final starting soon</div>
                    </div>
                 </div>
               </motion.div>
             )}
           </AnimatePresence>

           <div className="mt-auto pt-6 border-t border-white/10">
              <Button className="w-full bg-blue-500 text-white font-black italic uppercase italic h-12 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                Broadcast Shoutout
              </Button>
           </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className={cn(
      "flex h-screen bg-bg-primary text-text-primary overflow-hidden transition-all duration-500",
      isLiveBoothActive ? "grayscale blur-xl scale-110 pointer-events-none" : ""
    )}>
      <AnimatePresence>
        {isLiveBoothActive && <LiveBooth />}
      </AnimatePresence>

      {/* Sidebar */}
      <div className="w-64 bg-bg-sidebar border-r border-white/5 flex flex-col relative z-10">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
             <div className={cn(
               "w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-lg",
               isCommentator ? "bg-blue-500 shadow-blue-500/20" : isJournalist ? "bg-amber-500 shadow-amber-500/20" : "bg-purple-500 shadow-purple-500/20"
             )}>
                {isCommentator ? <Radio size={18} /> : isJournalist ? <Newspaper size={18} /> : <ImageIcon size={18} />}
             </div>
             <h1 className="text-xl font-display font-black italic tracking-tighter uppercase leading-none">
               {isCommentator ? 'Booth' : isJournalist ? 'Press' : 'Visuals'}
             </h1>
          </div>
          <p className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40 ml-11">Management Hub</p>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-4">
            {menus.map(menu => (
              <button
                key={menu.id}
                onClick={() => setActiveMenu(menu.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all group",
                  activeMenu === menu.id 
                    ? (isCommentator ? "bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.2)]" : isJournalist ? "bg-amber-500 text-white shadow-[0_0_20px_rgba(245,158,11,0.2)]" : "bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.2)]")
                    : "text-text-primary/40 hover:bg-white/5 hover:text-white"
                )}
              >
                <div className={cn(
                  "transition-all duration-300",
                  activeMenu === menu.id ? "scale-110" : "group-hover:scale-110"
                )}>
                  {menu.icon}
                </div>
                {menu.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6 mt-auto">
          <div className="p-4 rounded-3xl bg-white/5 border border-white/5 mb-4 group hover:border-white/20 transition-all">
            <div className="flex items-center gap-3">
              <Avatar src={currentUser?.avatar} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-black uppercase tracking-widest truncate">{currentUser?.name}</p>
                <p className="text-[9px] font-bold text-text-primary/40 uppercase tracking-widest truncate">{currentUser?.appRole}</p>
              </div>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full flex items-center justify-center gap-2 text-red-500/60 hover:text-red-500 hover:bg-red-500/10 font-black uppercase tracking-widest text-[10px]"
            onClick={() => logout()}
          >
            <LogOut size={16} />
            Terminate Session
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-[0.98]">
        {/* Topbar */}
        <header className="h-20 bg-bg-primary/40 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-10 relative z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-black italic tracking-tighter uppercase">
              {menus.find(m => m.id === activeMenu)?.label || 'Overview'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {isPhotographer && (
               <Button className="bg-purple-500 text-white font-black italic uppercase tracking-widest h-11 px-6 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                 <Upload size={18} className="mr-2" /> Upload HQ Asset
               </Button>
            )}
            {isJournalist && (
               <Button className="bg-amber-500 text-white font-black italic uppercase tracking-widest h-11 px-6 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                 <Zap size={18} className="mr-2" /> Quick Article
               </Button>
            )}
            {isCommentator && (
               <Button className="bg-blue-500 text-white font-black italic uppercase tracking-widest h-11 px-6 shadow-[0_0_20px_rgba(59,130,246,0.3)]" onClick={() => setIsLiveBoothActive(true)}>
                 <Radio size={18} className="mr-2" /> Go Live
               </Button>
            )}
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-10 relative z-10">
          <motion.div 
            key={activeMenu}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto"
          >
            {activeMenu === 'dashboard' && (
              isCommentator ? <CommentatorDashboard /> : 
              isJournalist ? <JournalistDashboard /> :
              <div className="text-center py-20 text-white/20 font-black italic text-4xl uppercase tracking-tighter">Visual Artist Workspace Rendering...</div>
            )}
            
            {activeMenu !== 'dashboard' && (
               <div className="bg-white/5 border border-white/5 rounded-[40px] p-20 min-h-[600px] flex items-center justify-center relative overflow-hidden backdrop-blur-3xl shadow-2xl">
                 <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-amber-500 animate-pulse" />
                 </div>
                 <div className="text-center space-y-6 relative z-10">
                   <div className={cn(
                     "w-24 h-24 rounded-3xl flex items-center justify-center mx-auto text-white shadow-2xl scale-125 mb-8",
                     isCommentator ? "bg-blue-500 shadow-blue-500/20" : isJournalist ? "bg-amber-500 shadow-amber-500/20" : "bg-purple-500 shadow-purple-500/20"
                   )}>
                     {menus.find(m => m.id === activeMenu)?.icon}
                   </div>
                   <h3 className="text-4xl font-black italic tracking-tighter uppercase">{menus.find(m => m.id === activeMenu)?.label} Terminal</h3>
                   <p className="text-text-primary/40 max-w-md mx-auto font-black uppercase tracking-widest text-[10px] leading-relaxed">
                     Deploying secure node for {menus.find(m => m.id === activeMenu)?.label.toLowerCase()} operations. 
                     Syncing with global sports mainframe...
                   </p>
                   <div className="pt-8 flex flex-col items-center gap-4">
                      <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                         <div className="h-full bg-current animate-[loading_2s_infinite]" />
                      </div>
                      <span className="text-[8px] font-mono opacity-20 uppercase tracking-[0.5em]">Establishing Protocol</span>
                   </div>
                 </div>
               </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

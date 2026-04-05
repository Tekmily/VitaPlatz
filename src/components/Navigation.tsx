import React from 'react';
import { motion } from 'motion/react';
import { 
  Home, Search, PlaySquare, Radio, Trophy, 
  MapPin, Users, BarChart3, CreditCard, 
  MessageSquare, Bell, PlusSquare, Menu, Brain, Settings as SettingsIcon, MoreHorizontal,
  RefreshCcw, ArrowRightLeft, Calculator, Megaphone, PieChart, Smile, ShieldCheck
} from 'lucide-react';
import { useAppContext, OverlayType } from '@/context/AppContext';
import { LANGUAGES, DEMO_MATCHS } from '@/types';
import { cn } from '@/lib/utils';
import { Avatar, Button } from './UI';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, language, currentUser, setActiveOverlay, setActiveProfileUserId, showToast, isSidebarCollapsed, setIsSidebarCollapsed } = useAppContext();
  const t = LANGUAGES[language];
  const isAdmin = currentUser.role === 'admin' || currentUser.role === 'owner';

  const menuItems = [
    { icon: Home, label: t.feed, id: 0 },
    { icon: Search, label: t.explore, id: 1 },
    { icon: PlaySquare, label: t.reels, id: 2 },
    { icon: Radio, label: t.live, id: 3 },
    { icon: Trophy, label: t.matches, id: 4 },
    { icon: MapPin, label: t.courts, id: 5 },
    { icon: Users, label: t.teams, id: 6 },
    { icon: BarChart3, label: t.leaderboard, id: 7 },
    { icon: CreditCard, label: t.payment, id: 8 },
  ];

  const filteredMenuItems = isAdmin 
    ? menuItems.filter(item => ![4, 5, 7, 8].includes(item.id)) 
    : menuItems;

  const adminMenuItems = [
    { icon: RefreshCcw, label: 'Para İade İnceleme', id: 9 },
    { icon: ArrowRightLeft, label: 'Bankaya Transfer', id: 10 },
    { icon: Calculator, label: 'Gider Hesaplama', id: 11 },
    { icon: Megaphone, label: 'Reklam Ver', id: 12 },
    { icon: Smile, label: 'Memnuniyet Raporu', id: 13 },
  ];

  return (
    <>
      {/* Sidebar Toggle - Always visible but moves with sidebar */}
      <div 
        className={cn(
          "hidden md:flex fixed top-6 z-30 transition-all duration-300 ease-in-out",
          isSidebarCollapsed ? "left-6" : "left-[210px]"
        )}
      >
        <button 
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="w-8 h-8 flex items-center justify-center bg-white/5 hover:bg-lime-primary rounded-lg border border-white/10 transition-all group shadow-xl backdrop-blur-md"
        >
          {isSidebarCollapsed ? (
            <Menu size={16} className="text-lime-primary group-hover:text-black" />
          ) : (
            <MoreHorizontal size={16} className="text-white/40 group-hover:text-black" />
          )}
        </button>
      </div>

      <aside className={cn(
        "hidden md:flex flex-col w-64 h-screen glass border-r border-black/5 dark:border-text-primary/5 fixed left-0 top-0 z-40 transition-transform duration-300",
        isSidebarCollapsed ? "-translate-x-full" : "translate-x-0"
      )}>
        <div className="flex items-center gap-3 p-6 shrink-0">
          <div className="w-10 h-10 bg-lime-primary cut-corner flex items-center justify-center font-display text-2xl text-black">
            V
          </div>
          <span className="font-display text-2xl tracking-wider">VITAPLATZ</span>
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="ml-auto p-1 text-text-primary/60 hover:text-text-primary transition-colors"
          >
            {isSidebarCollapsed ? <Menu size={20} /> : '<'}
          </button>
        </div>

      <nav className="flex-1 overflow-y-auto no-scrollbar px-4 space-y-1 pb-6">
        {filteredMenuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              'w-full flex items-center gap-4 px-4 py-3 transition-all rounded-lg group',
              activeTab === item.id ? 'bg-lime-primary/10 text-lime-primary' : 'text-text-primary/60 hover:text-text-primary hover:bg-black/5 dark:hover:bg-text-primary/5'
            )}
          >
            <item.icon size={22} className={cn(activeTab === item.id ? 'text-lime-primary' : 'group-hover:scale-110 transition-transform')} />
            <span className="font-medium">{item.label}</span>
            {activeTab === item.id && (
              <motion.div layoutId="active-pill" className="ml-auto w-1 h-6 bg-lime-primary rounded-full" />
            )}
          </button>
        ))}

        {isAdmin && (
          <div className="pt-4 mt-4 border-t border-black/5 dark:border-text-primary/5 space-y-1">
            <div className="px-4 mb-2 text-[10px] font-bold text-text-primary/20 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck size={12} />
              Saha Sahibi Paneli
            </div>
            {adminMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  'w-full flex items-center gap-4 px-4 py-3 transition-all rounded-lg group',
                  activeTab === item.id ? 'bg-lime-primary/10 text-lime-primary' : 'text-text-primary/60 hover:text-text-primary hover:bg-black/5 dark:hover:bg-text-primary/5'
                )}
              >
                <item.icon size={22} className={cn(activeTab === item.id ? 'text-lime-primary' : 'group-hover:scale-110 transition-transform')} />
                <span className="font-medium">{item.label}</span>
                {activeTab === item.id && (
                  <motion.div layoutId="active-pill" className="ml-auto w-1 h-6 bg-lime-primary rounded-full" />
                )}
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-black/5 dark:border-text-primary/5 shrink-0">
        <div className="flex items-center gap-3 px-2 cursor-pointer hover:bg-black/5 dark:hover:bg-text-primary/5 p-2 rounded-lg transition-colors group" onClick={() => setActiveProfileUserId(currentUser.id)}>
          <Avatar src={currentUser.avatar} size="md" />
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-sm font-bold truncate">{currentUser.name}</span>
            <button 
              onClick={(e) => { e.stopPropagation(); setActiveTab(8); }}
              className="text-[10px] font-bold text-lime-primary hover:underline flex items-center gap-1"
            >
              <CreditCard size={10} />
              {currentUser.VtCoinBalance} VtCoin
            </button>
          </div>
        </div>
      </div>
    </aside>
    </>
  );
};

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, setActiveOverlay, currentUser, setActiveProfileUserId, activeProfileUserId } = useAppContext();
  
  const navItems = [
    { icon: Home, id: 0, label: 'Home' },
    { icon: Search, id: 1, label: 'Explore' },
    { icon: PlusSquare, id: -1, label: 'Add', isAction: true },
    { icon: Trophy, id: 4, label: 'Matches' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 glass backdrop-blur-3xl border-t border-white/10 flex items-center z-50 px-8 pb-safe">
      <div className="flex-1 flex items-center justify-between h-full max-w-lg mx-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => item.isAction ? setActiveOverlay('story-create') : setActiveTab(item.id)}
            className={cn(
              'flex flex-col items-center justify-center transition-all shrink-0 relative group',
              item.isAction 
                ? 'w-14 h-14 bg-lime-primary rounded-2xl shadow-[0_0_25px_rgba(163,230,53,0.5)] -mt-10 border-4 border-bg-primary active:scale-90' 
                : activeTab === item.id ? 'text-lime-primary scale-110' : 'text-white/30 hover:text-white/60'
            )}
          >
            <item.icon size={item.isAction ? 28 : 22} className={cn(
              item.isAction ? "text-black" : "transition-transform"
            )} />
            {!item.isAction && activeTab === item.id && (
              <motion.div layoutId="bottom-nav-dot" className="absolute -bottom-2.5 w-1 h-1 bg-lime-primary rounded-full shadow-[0_0_8px_rgba(163,230,53,1)]" />
            )}
          </button>
        ))}
        
        <button 
          onClick={() => setActiveProfileUserId(currentUser.id)}
          className={cn(
            "w-9 h-9 rounded-xl border-2 transition-all flex items-center justify-center overflow-hidden hover:scale-110 active:scale-95",
            activeProfileUserId === currentUser.id ? "border-lime-primary shadow-[0_0_15px_rgba(163,230,53,0.4)]" : "border-white/10"
          )}
        >
          <Avatar src={currentUser.avatar} size="xs" />
        </button>
      </div>
    </nav>
  );
};

export const Topbar: React.FC = () => {
  const { currentUser, setActiveOverlay, showToast, setActiveTab, setIsMessageWindowOpen, isSidebarCollapsed, setIsSidebarCollapsed, setActiveMatchId } = useAppContext();
  const liveMatches = DEMO_MATCHS.filter(m => m.status === 'live');
  
  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 h-24 glass border-b border-text-primary/5 flex flex-col z-40 transition-all duration-300",
      isSidebarCollapsed ? "md:left-0" : "md:left-64"
    )}>
      <div className="flex-1 flex items-center justify-between px-2 md:px-4">
        <div className="flex items-center bg-black/5 dark:bg-text-primary/5 rounded-full px-4 py-2 w-full max-w-sm border border-black/5 dark:border-text-primary/5 ml-4">
          <Search size={18} className="text-text-primary/40" />
          <input 
            type="text" 
            placeholder="Search athletes, teams, courts..." 
            className="bg-transparent border-none outline-none ml-3 text-sm w-full text-text-primary placeholder:text-text-primary/20"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                showToast(`Aranıyor: ${e.currentTarget.value}`);
              }
            }}
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="relative text-text-primary/60 hover:text-text-primary transition-colors" onClick={() => setActiveOverlay('notifs')}>
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-text-primary font-bold border-2 border-bg-primary">
              3
            </span>
          </button>
          <button className="text-text-primary/60 hover:text-text-primary transition-colors" onClick={() => setIsMessageWindowOpen(true)}>
            <MessageSquare size={22} />
          </button>
        </div>
      </div>

      {/* Live Ticker */}
      <div 
        className="h-8 bg-lime-primary/5 border-t border-text-primary/5 overflow-hidden flex items-center relative"
      >
        <div 
          className="absolute left-0 top-0 bottom-0 px-4 bg-lime-primary text-black font-bold text-[10px] flex items-center z-20 shadow-[10px_0_20px_rgba(0,0,0,0.5)] cursor-pointer"
          onClick={() => setActiveTab(4)}
        >
          LIVE
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-lime-primary to-transparent z-10 pointer-events-none" />
        <motion.div 
          className="flex gap-8 whitespace-nowrap pl-24"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {liveMatches.map(m => (
            <div 
              key={m.id} 
              className="flex items-center gap-3 text-[10px] font-bold cursor-pointer hover:text-lime-primary transition-colors group"
              onClick={() => {
                setActiveTab(4);
                setActiveMatchId(m.id);
              }}
            >
              <span>{m.teamA.logo} {m.teamA.name}</span>
              <span className="text-lime-primary group-hover:scale-110 transition-transform">{m.teamA.score} - {m.teamB.score}</span>
              <span>{m.teamB.name} {m.teamB.logo}</span>
              <span className="text-text-primary/40">{m.minute}'</span>
              <div className="w-1 h-1 rounded-full bg-text-primary/20 mx-2" />
            </div>
          ))}
          {/* Duplicate for loop */}
          {liveMatches.map(m => (
            <div 
              key={`${m.id}-dup`} 
              className="flex items-center gap-3 text-[10px] font-bold cursor-pointer hover:text-lime-primary transition-colors group"
              onClick={() => {
                setActiveTab(4);
                setActiveMatchId(m.id);
              }}
            >
              <span>{m.teamA.logo} {m.teamA.name}</span>
              <span className="text-lime-primary group-hover:scale-110 transition-transform">{m.teamA.score} - {m.teamB.score}</span>
              <span>{m.teamB.name} {m.teamB.logo}</span>
              <span className="text-text-primary/40">{m.minute}'</span>
              <div className="w-1 h-1 rounded-full bg-text-primary/20 mx-2" />
            </div>
          ))}
        </motion.div>
      </div>
    </header>
  );
};

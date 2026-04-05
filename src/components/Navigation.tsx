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
  const { activeTab, setActiveTab, language, currentUser, setActiveOverlay, setActiveProfileUserId, showToast } = useAppContext();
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
    <aside className="hidden md:flex flex-col w-64 h-screen glass border-r border-black/5 dark:border-text-primary/5 fixed left-0 top-0 z-50">
      <div className="flex items-center gap-3 p-6 shrink-0">
        <div className="w-10 h-10 bg-lime-primary cut-corner flex items-center justify-center font-display text-2xl text-black">
          V
        </div>
        <span className="font-display text-2xl tracking-wider">VITAPLATZ</span>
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
              Admin Paneli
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
        <div className="flex items-center gap-3 px-2 cursor-pointer hover:bg-black/5 dark:hover:bg-text-primary/5 p-2 rounded-lg transition-colors" onClick={() => setActiveProfileUserId(currentUser.id)}>
          <Avatar src={currentUser.avatar} size="md" />
          <div className="flex flex-col">
            <span className="text-sm font-bold truncate">{currentUser.name}</span>
            <span className="text-xs text-text-primary/40">@{currentUser.username}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, setActiveOverlay, currentUser, setActiveProfileUserId } = useAppContext();
  const isAdmin = currentUser.role === 'admin' || currentUser.role === 'owner';

  const items = [
    { icon: Home, id: 0 },
    { icon: Search, id: 1 },
    { icon: PlaySquare, id: 2 },
    { icon: Radio, id: 3 },
    { icon: Trophy, id: 4 },
    { icon: MapPin, id: 5 },
    { icon: Users, id: 6 },
    { icon: BarChart3, id: 7 },
    { icon: CreditCard, id: 8 },
  ];

  const filteredItems = isAdmin 
    ? items.filter(item => ![4, 5, 7, 8].includes(item.id)) 
    : items;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 glass backdrop-blur-2xl border-t border-text-primary/10 flex items-center z-50">
      <div className="flex-1 overflow-x-auto no-scrollbar flex items-center gap-6 px-6 h-full">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              'flex flex-col items-center justify-center transition-all shrink-0',
              activeTab === item.id ? 'text-lime-primary scale-110' : 'text-text-primary/40'
            )}
          >
            <item.icon size={24} />
          </button>
        ))}
        
        {/* Creative Plus Button */}
        <button
          onClick={() => setActiveOverlay('newpost')}
          className="w-12 h-12 bg-lime-primary cut-corner flex items-center justify-center shrink-0 shadow-lg shadow-lime-primary/20"
        >
          <PlusSquare size={24} className="text-black" />
        </button>
      </div>

      {/* Fixed Profile at the end */}
      <div className="px-4 border-l border-text-primary/10 h-12 flex items-center shrink-0">
        <button onClick={() => setActiveProfileUserId(currentUser.id)}>
          <Avatar src={currentUser.avatar} size="sm" className="border border-text-primary/20" />
        </button>
      </div>
    </nav>
  );
};

export const Topbar: React.FC = () => {
  const { currentUser, setActiveOverlay, showToast, setActiveTab, setIsMessageWindowOpen } = useAppContext();
  const liveMatches = DEMO_MATCHS.filter(m => m.status === 'live');
  
  return (
    <header className="fixed top-0 left-0 right-0 md:left-64 h-24 glass border-b border-text-primary/5 flex flex-col z-40">
      <div className="flex-1 flex items-center justify-between px-4 md:px-8">
        <div className="md:hidden flex items-center gap-2">
          <div className="w-8 h-8 bg-lime-primary cut-corner flex items-center justify-center font-display text-xl text-black">
            V
          </div>
          <span className="font-display text-xl tracking-wider">VITAPLATZ</span>
        </div>

        <div className="hidden md:flex items-center bg-black/5 dark:bg-text-primary/5 rounded-full px-4 py-2 w-96 border border-black/5 dark:border-text-primary/5">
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
          <button 
            onClick={() => setActiveOverlay('settings')}
            className="md:hidden w-8 h-8 rounded-full bg-black/5 dark:bg-text-primary/5 border border-black/10 dark:border-text-primary/10 flex items-center justify-center text-text-primary/80 hover:bg-black/10 dark:hover:bg-text-primary/10 transition-colors"
          >
            <SettingsIcon size={18} />
          </button>
          <button 
            onClick={() => setActiveOverlay('ai-scout')}
            className="w-8 h-8 rounded-full bg-lime-primary/10 border border-lime-primary/20 flex items-center justify-center text-lime-primary hover:bg-lime-primary/20 transition-colors"
          >
            <Brain size={18} />
          </button>
          <button className="relative text-text-primary/60 hover:text-text-primary transition-colors" onClick={() => setActiveOverlay('notifs')}>
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-text-primary font-bold border-2 border-bg-primary">
              3
            </span>
          </button>
          <button className="text-text-primary/60 hover:text-text-primary transition-colors" onClick={() => setIsMessageWindowOpen(true)}>
            <MessageSquare size={22} />
          </button>
          <div className="flex items-center gap-2 bg-lime-primary/10 px-3 py-1 rounded-full border border-lime-primary/20 cursor-pointer" onClick={() => { showToast('Cüzdan detayları'); setActiveTab(8); }}>
            <span className="text-xs font-bold text-lime-primary">{currentUser.VtCoinBalance} VtCoin</span>
          </div>
        </div>
      </div>

      {/* Live Ticker */}
      <div 
        className="h-8 bg-lime-primary/5 border-t border-text-primary/5 overflow-hidden flex items-center cursor-pointer hover:bg-lime-primary/10 transition-colors relative"
        onClick={() => setActiveTab(4)}
      >
        <div className="absolute left-0 top-0 bottom-0 px-4 bg-lime-primary text-black font-bold text-[10px] flex items-center z-20 shadow-[10px_0_20px_rgba(0,0,0,0.5)]">
          LIVE
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-lime-primary to-transparent z-10 pointer-events-none" />
        <motion.div 
          className="flex gap-8 whitespace-nowrap pl-24"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {liveMatches.map(m => (
            <div key={m.id} className="flex items-center gap-3 text-[10px] font-bold">
              <span>{m.teamA.logo} {m.teamA.name}</span>
              <span className="text-lime-primary">{m.teamA.score} - {m.teamB.score}</span>
              <span>{m.teamB.name} {m.teamB.logo}</span>
              <span className="text-text-primary/40">{m.minute}'</span>
              <div className="w-1 h-1 rounded-full bg-text-primary/20 mx-2" />
            </div>
          ))}
          {/* Duplicate for loop */}
          {liveMatches.map(m => (
            <div key={`${m.id}-dup`} className="flex items-center gap-3 text-[10px] font-bold">
              <span>{m.teamA.logo} {m.teamA.name}</span>
              <span className="text-lime-primary">{m.teamA.score} - {m.teamB.score}</span>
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

/**
 * PURPOSE:
 * Uygulamanın temel navigasyon bileşenlerini (Sidebar, Topbar, BottomNav) barındırır.
 * 
 * WHY:
 * Kullanıcının uygulama içinde gezinmesini, farklı sayfalara (Feed, Explore, Profil vb.)
 * erişmesini ve temel eylemleri (Yeni Gönderi, Mesajlar, Bildirimler) gerçekleştirmesini sağlar.
 * 
 * HOW:
 * - `Sidebar`: Masaüstü görünümünde solda yer alan ana menü.
 * - `Topbar`: Mobil görünümde üstte yer alan başlık, arama ve bildirim çubuğu.
 * - `BottomNav`: Mobil görünümde altta yer alan hızlı erişim menüsü.
 * - `AppContext` üzerinden `activeTab` ve `activeOverlay` state'lerini güncelleyerek sayfa geçişlerini tetikler.
 * 
 * CONTEXT:
 * `App.tsx` içinde uygulamanın ana iskeletini oluşturmak için kullanılır.
 */
import React from 'react';
import { motion } from 'motion/react';
import { 
  Home, Search, PlaySquare, Radio, Trophy, 
  MapPin, Users, BarChart3, CreditCard, Handshake,
  MessageSquare, Bell, PlusSquare, Menu, Brain, Settings as SettingsIcon, MoreHorizontal,
  RefreshCcw, ArrowRightLeft, Calculator, Megaphone, PieChart, Smile, ShieldCheck, LogOut, User,
  Zap
} from 'lucide-react';
import { useAppContext, OverlayType } from '@/context/AppContext';
import { LANGUAGES, DEMO_MATCHS } from '@/types';
import { cn } from '@/lib/utils';
import { Avatar, Button, Input } from '../ui/UI';
import { LastMinuteDealsMarquee } from './LastMinuteDealsMarquee';
import { loadReels, loadLive, loadMatches, loadCourts, loadClubs, loadLeaderboard, loadPayment, loadTournaments } from '@/App';

/**
 * PURPOSE:
 * Masaüstü (Desktop) görünümü için sol tarafta yer alan ana navigasyon menüsü.
 * 
 * WHY:
 * Geniş ekranlarda tüm menü seçeneklerine, admin panellerine ve kullanıcı profiline
 * hızlı erişim sağlamak için kullanılır.
 * 
 * HOW:
 * - `AppContext`'ten kullanıcının rolünü (admin/user) alır.
 * - Rolüne göre menü öğelerini (`menuItems` veya `adminMenuItems`) filtreler.
 * - Tıklanan menü öğesine göre `setActiveTab` fonksiyonunu çağırarak ana içeriği değiştirir.
 */
export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, language, currentUser, setActiveOverlay, activeOverlay, setActiveProfileUserId, showToast, isSidebarCollapsed, setIsSidebarCollapsed, logout, accentColor, t } = useAppContext();
  const isAdmin = currentUser.role === 'admin' || currentUser.role === 'owner';

  /**
   * PURPOSE:
   * Defines the main navigation menu items.
   * 
   * WHY:
   * Centralizes navigation configuration to easily add/remove menu items.
   */
  const menuItems = [
    { icon: Home, label: t('feed'), id: 0 },
    { icon: Search, label: t('explore'), id: 1 },
    { icon: PlaySquare, label: t('reels'), id: 2, preload: loadReels },
    { icon: Radio, label: t('live'), id: 3, preload: loadLive },
    { icon: Trophy, label: t('matches'), id: 4, preload: loadMatches },
    { icon: MapPin, label: t('courts'), id: 5, preload: loadCourts },
    { icon: Users, label: t('clubs'), id: 6, preload: loadClubs },
    { icon: MessageSquare, label: 'Fan Hubları', id: 7 },
    { icon: BarChart3, label: t('leaderboard'), id: 8, preload: loadLeaderboard },
    { icon: CreditCard, label: t('payment'), id: 9, preload: loadPayment },
    { icon: Trophy, label: t('tournaments'), id: 10, preload: loadTournaments },
  ];

  /**
   * PURPOSE:
   * Filters menu items based on user permissions.
   * 
   * WHY:
   * Ensures admins have access to specific management tools while regular users
   * see the standard navigation.
   */
  const filteredMenuItems = isAdmin 
    ? menuItems.filter(item => typeof item.id === 'number' && ![3, 4, 7, 8].includes(item.id)) 
    : menuItems;

  /**
   * PURPOSE:
   * Defines admin-specific navigation menu items.
   * 
   * WHY:
   * Provides management tools for platform owners and administrators.
   */
  const adminMenuItems = [
    { icon: RefreshCcw, label: t('admin_refunds'), id: 11 },
    { icon: ArrowRightLeft, label: t('admin_transfer'), id: 12 },
    { icon: Calculator, label: t('admin_expenses'), id: 13 },
    { icon: Megaphone, label: t('admin_ads'), id: 14 },
    { icon: Smile, label: t('admin_reviews'), id: 15 },
  ];

  return (
    <>
      <aside className={cn(
        "hidden md:flex flex-col w-64 h-screen nav-glass text-text-sidebar border-r border-text-sidebar/10 fixed left-0 top-0 z-40 transition-transform duration-300",
        isSidebarCollapsed ? "-translate-x-full" : "translate-x-0"
      )}>
        <div 
          className="flex items-center gap-3 p-6 shrink-0 bg-transparent m-4 cursor-pointer"
          onClick={() => {
            setActiveTab(0);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="w-[45px] h-[35px] cut-corner flex items-center justify-center font-display text-2xl text-black" style={{ backgroundColor: accentColor }}>
            V
          </div>
          <div className="flex items-center gap-1">
            <span className="font-display text-2xl tracking-wider" style={{ color: accentColor }}>VITA</span>
            <span className="font-display text-2xl tracking-wider text-text-sidebar">PLATZ</span>
          </div>
        </div>

      <nav className="flex-1 overflow-y-auto no-scrollbar px-4 space-y-1 pb-6">
        {filteredMenuItems.map((item: any) => (
          <button
            key={item.id}
            onClick={() => item.isOverlay ? setActiveOverlay(item.id) : setActiveTab(item.id)}
            onMouseEnter={() => item.preload && item.preload()}
            onTouchStart={() => item.preload && item.preload()}
            className={cn(
              'nav-button',
              (activeTab === item.id || activeOverlay === item.id) ? 'nav-button-active' : 'nav-button-inactive'
            )}
          >
            <item.icon size={22} className={cn((activeTab === item.id || activeOverlay === item.id) ? 'text-black' : 'group-hover:scale-110 transition-transform')} />
            <span className="font-medium">{item.label}</span>
            {(activeTab === item.id || activeOverlay === item.id) && (
              <motion.div layoutId="active-pill" className="ml-auto w-1 h-6 bg-black rounded-full" />
            )}
          </button>
        ))}

        {isAdmin && (
          <div className="pt-4 mt-4 border-t border-text-sidebar/10 space-y-1">
            <div className="px-4 mb-2 text-[10px] font-bold text-text-sidebar/40 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck size={12} />
              {t('owner_panel')}
            </div>
            {adminMenuItems.map((item: any) => (
              <button
                key={item.label}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  'nav-button',
                  activeTab === item.id ? 'nav-button-active' : 'nav-button-inactive'
                )}
              >
                <item.icon size={22} className={cn(activeTab === item.id ? 'text-black' : 'group-hover:scale-110 transition-transform')} />
                <span className="font-medium">{item.label}</span>
                {activeTab === item.id && (
                  <motion.div layoutId="active-pill-admin" className="ml-auto w-1 h-6 bg-black rounded-full" />
                )}
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="shrink-0">
        <div className="px-4 mb-4">
          <Button 
            style={{ backgroundColor: accentColor }}
            className="w-full py-6 cut-corner font-medium tracking-normal gap-3 border-none text-white hover:opacity-90 shadow-none transition-all"
            onClick={() => setActiveOverlay('create-menu')}
          >
            <PlusSquare size={20} className="text-black" /> {t('create')}
          </Button>
        </div>

        <div className="p-4 border-t border-text-sidebar/10 space-y-4">
          <div className="central-card !p-2 flex items-center gap-3 cursor-pointer hover:bg-text-sidebar/5 transition-colors group" onClick={() => setActiveProfileUserId(currentUser.id)}>
            <Avatar src={currentUser.avatar} size="md" />
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold truncate">{currentUser.name}</span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); setActiveTab(9); }}
                className="text-[10px] font-bold hover:underline flex items-center gap-1"
                style={{ color: accentColor }}
              >
                <CreditCard size={10} />
                {currentUser.VtCoinBalance} VtCoin
              </button>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="w-[30px] h-[40px] cut-corner flex items-center justify-center p-0 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg shrink-0" 
              onClick={(e) => { e.stopPropagation(); logout(); }}
              title={t('logout')}
            >
              <LogOut size={16} />
            </Button>
          </div>
        </div>
      </div>
    </aside>
    </>
  );
};

/**
 * PURPOSE:
 * Mobil (Mobile) görünüm için ekranın altında yer alan hızlı erişim menüsü.
 * 
 * WHY:
 * Mobil cihazlarda başparmakla kolay erişilebilir bir navigasyon sağlamak için kullanılır.
 * Sınırlı alan nedeniyle en çok kullanılan 4 sekmeyi gösterir, diğerlerini "Daha Fazla" menüsüne gizler.
 * 
 * HOW:
 * - `navItems` dizisini görünür (`visibleItems`) ve gizli (`hiddenItems`) olarak ikiye ayırır.
 * - Ortada yer alan "Create" butonu ile hızlı içerik oluşturma menüsünü açar.
 * - Reels (2) ve Live (3) sekmelerinde tam ekran deneyimi için kendini gizler (`translate-y-full`).
 */
export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, setActiveOverlay, activeOverlay, currentUser, setActiveProfileUserId, activeProfileUserId, language, t, accentColor } = useAppContext();
  
  const [showMore, setShowMore] = React.useState(false);

  /**
   * PURPOSE:
   * Defines all navigation items for the bottom bar.
   * 
   * WHY:
   * Centralizes configuration for mobile navigation items.
   */
  const navItems = [
    { icon: Home, id: 0, label: t('feed') },
    { icon: Search, id: 1, label: t('explore') },
    { icon: PlaySquare, id: 2, label: t('reels'), preload: loadReels },
    { icon: Radio, id: 3, label: t('live'), preload: loadLive },
    { icon: Trophy, id: 4, label: t('matches'), preload: loadMatches },
    { icon: MapPin, id: 5, label: t('courts'), preload: loadCourts },
    { icon: Users, id: 6, label: t('clubs'), preload: loadClubs },
    { icon: MessageSquare, id: 7, label: 'Fan Hubları' },
    { icon: BarChart3, id: 8, label: t('leaderboard'), preload: loadLeaderboard },
    { icon: CreditCard, id: 9, label: t('payment'), preload: loadPayment },
    { icon: Trophy, id: 10, label: t('tournaments'), preload: loadTournaments },
  ];

  /**
   * PURPOSE:
   * Splits nav items into visible and hidden groups.
   * 
   * WHY:
   * Prevents overcrowding the bottom bar on smaller screens.
   */
  const visibleItems = navItems.slice(0, 4);
  const hiddenItems = navItems.slice(4);

  return (
    <nav className={cn(
      "md:hidden fixed bottom-0 left-0 right-0 h-20 nav-glass flex items-center z-50 px-2 pb-safe transition-transform duration-300",
      (activeTab === 2 || activeTab === 3) ? "translate-y-full" : "translate-y-0"
    )}>
      <div className="flex items-center justify-around h-full w-full p-0 m-0 relative">
        {/* Visible Navigation Items */}
        {visibleItems.map((item: any) => (
          <button
            key={item.label}
            onClick={() => item.isOverlay ? setActiveOverlay(item.id) : setActiveTab(item.id)}
            onMouseEnter={() => item.preload && item.preload()}
            onTouchStart={() => item.preload && item.preload()}
            className={cn(
              'flex flex-col items-center justify-center transition-all shrink-0 relative group w-9 h-9 cut-corner bg-transparent cursor-pointer',
              (activeTab === item.id || activeOverlay === item.id)
                ? 'text-black scale-110 shadow-md' 
                : 'text-text-sidebar/50 hover:text-text-sidebar hover:bg-text-sidebar/10'
            )}
            style={(activeTab === item.id || activeOverlay === item.id) ? { backgroundColor: accentColor } : {}}
          >
            <item.icon size={20} className="transition-transform" />
            {(activeTab === item.id || activeOverlay === item.id) && (
              <motion.div layoutId="bottom-nav-dot" className="absolute -bottom-1 w-1 h-1 bg-black rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)]" />
            )}
          </button>
        ))}

        {/* More Button */}
        <div className="relative">
          <button
            onClick={() => setShowMore(!showMore)}
            className="flex flex-col items-center justify-center transition-all shrink-0 relative group w-9 h-9 cut-corner text-text-sidebar/50 hover:text-text-sidebar hover:bg-text-sidebar/10 cursor-pointer"
          >
            <MoreHorizontal size={20} />
          </button>
          {showMore && (
            <div className="absolute bottom-20 right-0 z-50 w-40 p-2 bg-bg-sidebar border border-text-sidebar/10 shadow-xl rounded-xl">
              {hiddenItems.map((item: any) => (
                <button
                  key={item.label}
                  onClick={() => { 
                    if (item.isOverlay) {
                      setActiveOverlay(item.id);
                    } else {
                      setActiveTab(item.id);
                    }
                    setShowMore(false); 
                  }}
                  onMouseEnter={() => item.preload && item.preload()}
                  onTouchStart={() => item.preload && item.preload()}
                  className={cn(
                    "flex items-center gap-3 w-full p-2 text-sm transition-all rounded-lg",
                    (activeTab === item.id || activeOverlay === item.id)
                      ? "font-bold"
                      : "text-text-sidebar/80 hover:bg-text-sidebar/10"
                  )}
                  style={(activeTab === item.id || activeOverlay === item.id) 
                    ? { color: accentColor, backgroundColor: `${accentColor}1a` } 
                    : { '--hover-color': accentColor } as any}
                >
                  <item.icon size={16} />
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Separator and Profile Button */}
        <div className="flex items-center gap-2 border-l border-text-sidebar/20 pl-2">
          <button 
            onClick={() => setActiveProfileUserId(currentUser.id)}
            className={cn(
              "w-[50px] h-[50px] cut-corner border-2 shrink-0 transition-all flex items-center justify-center overflow-hidden hover:scale-110 active:scale-95",
              activeProfileUserId === currentUser.id ? "shadow-lg" : "border-text-sidebar/10"
            )}
            style={activeProfileUserId === currentUser.id ? { borderColor: accentColor, boxShadow: `0 0 20px ${accentColor}66` } : {}}
          >
            <Avatar src={currentUser.avatar} size="md" cut={true} />
          </button>
        </div>
        
        {/* Center Action Button */}
        <div className="fixed left-1/2 -translate-x-1/2 bottom-16 z-50">
          <button
            onClick={() => setActiveOverlay('create-menu')}
            className="w-9 h-9 cut-corner shadow-lg border-2 border-bg-primary active:scale-90 flex items-center justify-center"
            style={{ backgroundColor: accentColor, boxShadow: `0 0 15px ${accentColor}66` }}
          >
            <PlusSquare size={18} className="text-black" />
          </button>
        </div>
      </div>
    </nav>
  );
};

/**
 * PURPOSE:
 * Hem mobil hem de masaüstü görünümde ekranın en üstünde yer alan başlık çubuğu.
 * 
 * WHY:
 * Bildirimlere, mesajlara hızlı erişim sağlamak, mobil görünümde logoyu göstermek
 * ve canlı maç skorlarını (Live Ticker) kayan bir bantta sunmak için kullanılır.
 * 
 * HOW:
 * - `AppContext`'ten bildirim ve mesaj sayılarını alarak ikonların üzerinde rozet (badge) olarak gösterir.
 * - `LastMinuteDealsMarquee` bileşeni ile son dakika fırsatlarını gösterir.
 * - `tickerMatches` verisini kullanarak ekranın alt kısmında kayan bir canlı skor bandı oluşturur.
 */
export const Topbar: React.FC = () => {
  const { currentUser, setActiveOverlay, showToast, setActiveTab, setIsMessageWindowOpen, isSidebarCollapsed, setIsSidebarCollapsed, setActiveMatchId, accentColor, chatList, notifications, activeOverlay, activeTab, logout, matches } = useAppContext();
  
  /**
   * PURPOSE:
   * Provides access to all matches for the ticker.
   * 
   * WHY:
   * Ensures the live ticker displays all relevant match data.
   */
  const tickerMatches = matches; // Show all matches as requested
  
  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 h-24 nav-glass text-text-sidebar flex flex-col z-40 transition-all duration-300",
      isSidebarCollapsed ? "md:left-0" : "md:left-64"
    )}>
      <div className="h-16 flex items-center justify-between px-4 md:px-6">
        {/* Mobile Logo */}
        <div 
          className="md:hidden flex items-center gap-1.5 cursor-pointer"
          onClick={() => {
            setActiveTab(0);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="w-[45px] h-[35px] cut-corner flex items-center justify-center font-display text-xl text-black shadow-lg" style={{ backgroundColor: accentColor, boxShadow: `0 0 15px ${accentColor}4d` }}>
            V
          </div>
          <div className="flex items-baseline gap-0.5">
            <span className="font-display text-xl tracking-tighter" style={{ color: accentColor }}>VITA</span>
            <span className="font-display text-xl tracking-tighter text-text-sidebar opacity-80">PLATZ</span>
          </div>
        </div>

        {/* Last Minute Deals Section */}
        <div className="flex-1 px-2 md:px-4 flex justify-end items-center mr-2 md:mr-4 overflow-hidden">
          <div className="w-full max-w-[200px] md:max-w-[450px]">
            <LastMinuteDealsMarquee />
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto justify-end shrink-0">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative w-9 h-9 cut-corner flex items-center justify-center p-0 text-black" 
            style={{ backgroundColor: accentColor }}
            onClick={() => setActiveOverlay('notifs')}
          >
            <Bell size={18} />
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full text-[10px] flex items-center justify-center text-black font-bold border-2 border-bg-primary">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative w-9 h-9 cut-corner flex items-center justify-center p-0 text-black" 
            style={{ backgroundColor: accentColor }}
            onClick={() => setIsMessageWindowOpen(true)}
          >
            <MessageSquare size={18} />
            {chatList.reduce((sum, chat) => sum + chat.unread, 0) > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-black font-bold border-2 border-bg-primary">
                {chatList.reduce((sum, chat) => sum + chat.unread, 0)}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Live Ticker */}
      <div 
        className="h-8 border-t border-text-sidebar/10 overflow-hidden flex items-center relative"
        style={{ backgroundColor: `${accentColor}0d` }}
      >
        <div 
          className="absolute left-0 top-0 bottom-0 px-8 text-red-600 font-bold text-[10px] flex items-center z-20 cursor-pointer animate-fade"
          style={{ backgroundColor: accentColor, boxShadow: `10px 0 20px rgba(0,0,0,0.5)` }}
          onClick={() => setActiveTab(3)}
        >
          LIVE
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }} />
        <motion.div 
          className="flex gap-8 whitespace-nowrap pl-24"
          animate={{ x: [0, -2000] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          data-swipe-ignore="true"
        >
          {tickerMatches.map(m => (
            <div 
              key={m.id} 
              className="flex items-center gap-3 text-[10px] font-bold cursor-pointer transition-colors group"
              onClick={() => {
                setActiveTab(4);
                setActiveMatchId(m.id);
              }}
              style={{ '--hover-color': accentColor } as any}
            >
              <span className="uppercase tracking-widest opacity-80" style={{ color: accentColor }}>[{m.sport}]</span>
              <span>{m.teamA.logo} {m.teamA.name}</span>
              <span className={cn("transition-transform", m.status === 'live' ? "group-hover:scale-110" : "text-text-sidebar/60")} style={m.status === 'live' ? { color: accentColor } : {}}>
                {m.status === 'upcoming' ? 'VS' : `${m.teamA.score} - ${m.teamB.score}`}
              </span>
              <span>{m.teamB.name} {m.teamB.logo}</span>
              <span className={cn(m.status === 'live' ? "text-red-500 animate-pulse" : "text-text-sidebar/40")}>
                {m.status === 'live' ? `${m.minute}'` : m.timestamp}
              </span>
              <div className="w-1 h-1 rounded-full bg-text-sidebar/20 mx-2" />
            </div>
          ))}
          {/* Duplicate for loop */}
          {tickerMatches.map(m => (
            <div 
              key={`${m.id}-dup`} 
              className="flex items-center gap-3 text-[10px] font-bold cursor-pointer transition-colors group"
              onClick={() => {
                setActiveTab(4);
                setActiveMatchId(m.id);
              }}
              style={{ '--hover-color': accentColor } as any}
            >
              <span className="uppercase tracking-widest opacity-80" style={{ color: accentColor }}>[{m.sport}]</span>
              <span>{m.teamA.logo} {m.teamA.name}</span>
              <span className={cn("transition-transform", m.status === 'live' ? "group-hover:scale-110" : "text-text-sidebar/60")} style={m.status === 'live' ? { color: accentColor } : {}}>
                {m.status === 'upcoming' ? 'VS' : `${m.teamA.score} - ${m.teamB.score}`}
              </span>
              <span>{m.teamB.name} {m.teamB.logo}</span>
              <span className={cn(m.status === 'live' ? "text-red-500 animate-pulse" : "text-text-sidebar/40")}>
                {m.status === 'live' ? `${m.minute}'` : m.timestamp}
              </span>
              <div className="w-1 h-1 rounded-full bg-text-sidebar/20 mx-2" />
            </div>
          ))}
        </motion.div>
      </div>
    </header>
  );
};

// © Yusuf Tekmil - All Rights Reserved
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
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, Search, PlaySquare, Radio, Trophy, 
  MapPin, Users, BarChart3, CreditCard, Handshake,
  MessageSquare, Bell, PlusSquare, Menu, Brain, Settings as SettingsIcon, MoreHorizontal,
  RefreshCcw, ArrowRightLeft, Calculator, Megaphone, PieChart, Smile, ShieldCheck, LogOut, User,
  Zap, ChevronLeft, Briefcase, Bot, Crown
} from 'lucide-react';
import { useAuth, useData, useSocial, useSettings } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { LANGUAGES } from '@/types';
import { cn } from '@/lib/utils';
import { Avatar, Button, Input } from '../ui/UI';
import { LastMinuteDealsMarquee } from './LastMinuteDealsMarquee';
import { loadReels, loadLive, loadMatches, loadCourts, loadClubs, loadLeaderboard, loadPayment, loadTournaments } from '@/services/loaders';
import { isUserManagement } from '@/utils/roleUtils';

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
  const { logout, currentUser, isAuthenticated } = useAuth();
  const { accentColor, language, settings, t } = useSettings();
  const { 
    activeTab, setActiveTab, 
    activeOverlay, setActiveOverlay, 
    closeOverlays,
    isSidebarCollapsed, setSidebarCollapsed,
    openProfile
  } = useUIStore();
  
  const showToast = (msg: string) => {}; // Local helper if needed, or get from useSocial
  
  const isAdmin = isUserManagement(currentUser);
  
  // Professional roles that get the Pro Hub
  const professionalRoles = [
    'Coach', 'Scout', 'Referee', 
    'Physiotherapist', 'Doctor', 'Nutritionist', 'Psychologist',
    'Commentator', 'Journalist', 'Photographer'
  ];
  const isProfessional = currentUser && professionalRoles.includes(currentUser.appRole || '');

  /**
   * PURPOSE:
   * Defines the main navigation menu items.
   * 
   * WHY:
   * Centralizes navigation configuration to easily add/remove menu items.
   */
  const menuItems = [
    { icon: Home, label: t('feed'), id: 'feed' },
    { icon: Search, label: t('explore'), id: 'explore' },
    { icon: PlaySquare, label: t('reels'), id: 'reels', preload: loadReels },
    { icon: Radio, label: t('live'), id: 'live', preload: loadLive },
    { icon: Briefcase, label: 'Pro Hub', id: 'pro-hub', isProOnly: true },
    { icon: Trophy, label: t('sports_center'), id: 'sports-center' },
    { icon: Bot, label: t('ai_coach'), id: 'ai-coach' },
    { icon: Trophy, label: t('matches'), id: 'matches', preload: loadMatches },
    { icon: Handshake, label: 'Arkadaş Bul', id: 'teammates' },
    { icon: MapPin, label: t('courts'), id: 'courts', preload: loadCourts },
    { icon: Users, label: t('clubs'), id: 'clubs', preload: loadClubs },
    { icon: MessageSquare, label: t('fan_hubs'), id: 'fan-hubs' },
    { icon: BarChart3, label: t('leaderboard'), id: 'leaderboard', preload: loadLeaderboard },
    { icon: CreditCard, label: t('payment'), id: 'payment', preload: loadPayment },
    { icon: Trophy, label: t('tournaments'), id: 'tournaments', preload: loadTournaments },
  ];

  /**
   * PURPOSE:
   * Filters menu items based on user permissions.
   * 
   * WHY:
   * Ensures admins have access to specific management tools while regular users
   * see the standard navigation.
   */
  const filteredMenuItems = menuItems.filter(item => {
    if (item.isProOnly && !isProfessional) return false;
    if (isAdmin && ['live', 'matches', 'fan-hubs', 'leaderboard'].includes(item.id as string)) return false;
    return true;
  });

  /**
   * PURPOSE:
   * Defines admin-specific navigation menu items.
   * 
   * WHY:
   * Provides management tools for platform owners and administrators.
   */
  const adminMenuItems = [
    { icon: RefreshCcw, label: t('admin_refunds'), id: 'refunds' },
    { icon: ArrowRightLeft, label: t('admin_transfer'), id: 'transfer' },
    { icon: Calculator, label: t('admin_expenses'), id: 'expenses' },
    { icon: Megaphone, label: t('admin_ads'), id: 'ads' },
    { icon: Smile, label: t('admin_reviews'), id: 'reviews' },
  ];

  return (
    <>
      <aside className={cn(
        "hidden md:flex flex-col h-screen nav-glass text-text-sidebar border-r border-text-sidebar/10 fixed left-0 top-0 z-40 transition-all duration-300",
        isSidebarCollapsed ? "w-20" : "w-64"
      )}>
        <div className="relative flex flex-col pt-6 px-4 shrink-0 overflow-hidden">
          {/* Creative Toggle Button - Top Left corner */}
          <button
            onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}
            className="absolute top-0 left-0 z-50 w-[30px] h-[30px] cut-corner flex items-center justify-center border shadow-xl hover:opacity-90 transition-all group shrink-0"
            style={{ 
              clipPath: 'polygon(0% 0%, 100% 0%, 0% 100%)',
              backgroundColor: accentColor,
              borderColor: accentColor,
              color: 'white'
            }}
          >
            <motion.div
              animate={{ rotate: isSidebarCollapsed ? 180 : 0 }}
              className="group-hover:scale-110 transition-transform -translate-x-[2px] -translate-y-[2px]"
            >
              <ChevronLeft size={18} strokeWidth={3} />
            </motion.div>
          </button>

          {/* Logo container - offset to not overlap with triangle button */}
          <div 
            className={cn(
              "flex items-center gap-3 bg-transparent cursor-pointer transition-all duration-300 group ml-2",
              isSidebarCollapsed ? "justify-center mb-6" : "mb-8 px-2"
            )}
            onClick={() => {
              setActiveTab('feed');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div 
              className="w-[45px] min-w-[45px] h-[36px] cut-corner flex items-center justify-center font-display text-xl text-black shrink-0 transition-all group-hover:shadow-[0_0_20px_var(--accent-color)]" 
              style={{ backgroundColor: accentColor, '--accent-color': accentColor } as any}
            >
              V
            </div>
            {!isSidebarCollapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-1 overflow-hidden"
              >
                <span className="font-display text-xl tracking-wider" style={{ color: accentColor }}>VITA</span>
                <span className="font-display text-xl tracking-wider text-text-sidebar">PLATZ</span>
              </motion.div>
            )}
          </div>
        </div>

      <nav className="flex-1 overflow-y-auto no-scrollbar px-3 space-y-2 pb-6">
        {filteredMenuItems.map((item: any) => (
          <button
            key={item.id}
            onClick={() => item.isOverlay ? setActiveOverlay(item.id) : setActiveTab(item.id)}
            onMouseEnter={() => item.preload && item.preload()}
            onTouchStart={() => item.preload && item.preload()}
            title={isSidebarCollapsed ? item.label : undefined}
            className={cn(
              'nav-button w-full relative group transition-all duration-300',
              (activeTab === item.id || activeOverlay === item.id) ? 'nav-button-active' : 'nav-button-inactive',
              isSidebarCollapsed ? 'justify-center px-0 h-14' : 'justify-start px-4 h-12'
            )}
          >
            <item.icon size={22} className={cn(
              'transition-transform duration-300',
              (activeTab === item.id || activeOverlay === item.id) ? 'scale-110' : 'group-hover:scale-110',
              isSidebarCollapsed ? '' : 'mr-3'
            )} />
            {!isSidebarCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-medium truncate"
              >
                {item.label}
              </motion.span>
            )}
            {(activeTab === item.id || activeOverlay === item.id) && (
              <motion.div 
                layoutId="active-pill" 
                className={cn(
                  "absolute bg-white rounded-full transition-all",
                  isSidebarCollapsed ? "right-1 w-1 h-8" : "right-3 w-2 h-2"
                )} 
              />
            )}
          </button>
        ))}

        {isAdmin && (
          <div className={cn("pt-4 mt-2 border-t border-text-sidebar/10 space-y-1", isSidebarCollapsed ? "px-0" : "px-1")}>
            {!isSidebarCollapsed && (
              <div className="px-4 mb-2 text-[10px] font-bold text-text-sidebar/40 uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck size={12} />
                {t('owner_panel')}
              </div>
            )}
            {adminMenuItems.map((item: any) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={isSidebarCollapsed ? item.label : undefined}
                className={cn(
                  'nav-button w-full relative group transition-all duration-300',
                  activeTab === item.id ? 'nav-button-active' : 'nav-button-inactive',
                  isSidebarCollapsed ? 'justify-center px-0 h-14' : 'justify-start px-4 h-11'
                )}
              >
                <item.icon size={22} className={cn(
                  'transition-transform duration-300',
                  activeTab === item.id ? 'scale-110' : 'group-hover:scale-110',
                  isSidebarCollapsed ? '' : 'mr-3'
                )} />
                {!isSidebarCollapsed && <span className="font-medium truncate">{item.label}</span>}
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="active-pill-admin" 
                    className={cn(
                      "absolute bg-white rounded-full transition-all",
                      isSidebarCollapsed ? "right-1 w-1 h-8" : "right-3 w-2 h-2"
                    )} 
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="p-3 shrink-0 flex flex-col gap-4">
        <div className="w-full">
          <Button 
            style={{ backgroundColor: accentColor }}
            className={cn(
              "w-full cut-corner font-bold tracking-tight gap-3 border-none text-black hover:opacity-90 shadow-xl transition-all",
              isSidebarCollapsed ? "aspect-square h-14 p-0 justify-center" : "py-6 px-4 justify-center"
            )}
            onClick={() => setActiveOverlay('create-menu')}
            title={isSidebarCollapsed ? t('create') : undefined}
          >
            <PlusSquare size={22} className="text-black" /> 
            {!isSidebarCollapsed && <span>{t('create')}</span>}
          </Button>
        </div>

        <div 
          className={cn(
            "nav-glass border flex cursor-pointer hover:bg-text-sidebar/5 transition-all group overflow-hidden relative",
            isSidebarCollapsed ? "flex-col justify-center items-center rounded-2xl p-2" : "items-center gap-3 p-3 rounded-2xl",
            currentUser?.membershipTier === "Elit" 
              ? "border-[#D4AF37]/50 shadow-[0_0_15px_rgba(212,175,55,0.15)] bg-gradient-to-r from-transparent via-[#D4AF37]/5 to-[#D4AF37]/10" 
              : "border-text-sidebar/10"
          )} 
          onClick={() => currentUser && openProfile(currentUser.id)}
        >
          <div className="relative">
            <Avatar src={currentUser?.avatar} size="md" cut={isSidebarCollapsed} />
            {currentUser?.membershipTier === "Elit" && (
              <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-tr from-[#D4AF37] to-[#F3E5AB] text-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(212,175,55,0.4)] border border-[#1c1917]">
                <Crown size={9} strokeWidth={2.5} />
              </span>
            )}
          </div>
          
          {!isSidebarCollapsed && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col flex-1 min-w-0"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={cn(
                  "text-sm font-bold truncate",
                  currentUser?.membershipTier === "Elit" ? "text-[#D4AF37]" : "text-text-sidebar"
                )}>{currentUser?.name || t('user')}</span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); setActiveTab('payment'); }}
                className="text-[10px] font-bold hover:underline flex items-center gap-1 mt-0.5"
                style={{ color: currentUser?.membershipTier === "Elit" ? "#D4AF37" : accentColor }}
              >
                <CreditCard size={10} />
                {currentUser?.VtCoinBalance || 0} {t('virtual_money')}
              </button>
            </motion.div>
          )}

          <button 
            onClick={(e) => { e.stopPropagation(); currentUser && logout(); }}
            className={cn(
              "w-[30px] h-[30px] cut-corner flex items-center justify-center bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all",
              isSidebarCollapsed ? "mt-2" : "ml-auto"
            )}
            title={t('logout')}
          >
            <LogOut size={14} />
          </button>
        </div>
        {!isSidebarCollapsed && (
          <div className="hidden mt-auto pt-6 pb-2 text-center">
            <p className="text-[9px] font-bold text-text-sidebar/30 uppercase tracking-[0.2em]">
              © 2026 Yusuf Tekmil
            </p>
            <p className="text-[8px] text-text-sidebar/20 mt-1 uppercase tracking-widest">
              All Rights Reserved
            </p>
          </div>
        )}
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
  const { currentUser } = useAuth();
  const { accentColor, language, t } = useSettings();
  const { 
    activeTab, setActiveTab, 
    activeOverlay, setActiveOverlay, 
    openProfile,
    activeProfileId
  } = useUIStore();
  
  const [showMore, setShowMore] = React.useState(false);

  const professionalRoles = [
    'Baş Antrenör', 'Yardımcı Antrenör', 'Gözlemci (Scout)', 'Hakem', 
    'Fizyoterapist', 'Spor Hekimi', 'Beslenme Uzmanı', 'Spor Psikoloğu',
    'Spiker (Spor Spikeri)', 'Spor Yayıncısı', 'Fotoğrafçı/Kameraman'
  ];
  const isProfessional = currentUser && professionalRoles.includes(currentUser.appRole || '');

  /**
   * PURPOSE:
   * Defines all navigation items for the bottom bar.
   * 
   * WHY:
   * Centralizes configuration for mobile navigation items.
   */
  const navItems = [
    { icon: Home, id: 'feed', label: t('feed') },
    { icon: Search, id: 'explore', label: t('explore') },
    { icon: (isProfessional ? Briefcase : PlaySquare), id: (isProfessional ? 'pro-hub' : 'reels'), label: (isProfessional ? t('pro_hub') : t('reels')) },
    { icon: Radio, id: 'live', label: t('live'), preload: loadLive },
    { icon: Trophy, id: 'sports-center', label: t('sports_center') },
    { icon: Bot, id: 'ai-coach', label: t('ai_coach') },
    { icon: Trophy, id: 'matches', label: t('matches'), preload: loadMatches },
    { icon: Handshake, id: 'teammates', label: 'Arkadaş Bul' },
    { icon: MapPin, id: 'courts', label: t('courts'), preload: loadCourts },
    { icon: Users, id: 'clubs', label: t('clubs'), preload: loadClubs },
    { icon: MessageSquare, id: 'fan-hubs', label: t('fan_hubs') },
    { icon: BarChart3, id: 'leaderboard', label: t('leaderboard'), preload: loadLeaderboard },
    { icon: CreditCard, id: 'payment', label: t('payment'), preload: loadPayment },
    { icon: Trophy, id: 'tournaments', label: t('tournaments'), preload: loadTournaments },
  ];

  /**
   * PURPOSE:
   * Splits nav items into visible and hidden groups.
   * 
   * WHY:
   * Prevents overcrowding the bottom bar on smaller screens.
   */
  const visibleItems = navItems.slice(0, 5);
  const hiddenItems = navItems.slice(5);

  return (
    <nav className={cn(
      "md:hidden fixed bottom-0 left-0 right-0 h-20 nav-glass flex items-center z-50 px-2 pb-safe transition-transform duration-300",
      (activeTab === 'reels' || activeTab === 'live') ? "translate-y-full" : "translate-y-0"
    )}>
      <div className="flex items-center justify-around h-full w-full p-0 m-0 relative">
        {/* Active Tab Background Glow */}
        <AnimatePresence>
          <motion.div
            key="nav-glow"
            layoutId="nav-bg-glow"
            className="absolute h-10 w-10 blur-xl opacity-20 pointer-events-none rounded-full"
            style={{ 
              backgroundColor: accentColor,
              left: `${(visibleItems.findIndex(i => i.id === activeTab) / (visibleItems.length + 1)) * 100 + 8}%`
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </AnimatePresence>

        {/* Visible Navigation Items */}
        {visibleItems.map((item: any) => (
          <button
            key={item.id}
            onClick={() => item.isOverlay ? setActiveOverlay(item.id) : setActiveTab(item.id)}
            onMouseEnter={() => item.preload && item.preload()}
            onTouchStart={() => item.preload && item.preload()}
            className={cn(
              'flex flex-col items-center justify-center transition-all shrink-0 relative group w-10 h-10 cut-corner bg-transparent cursor-pointer',
              (activeTab === item.id || activeOverlay === item.id)
                ? 'text-black scale-110 shadow-lg' 
                : 'text-text-sidebar/50 hover:text-text-sidebar hover:bg-text-sidebar/10'
            )}
            style={(activeTab === item.id || activeOverlay === item.id) ? { backgroundColor: accentColor } : {}}
          >
            <item.icon size={20} className="transition-transform" />
            {(activeTab === item.id || activeOverlay === item.id) && (
              <motion.div layoutId="bottom-nav-dot" className="absolute -bottom-1 w-1 h-1 bg-black rounded-full" />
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
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="absolute bottom-20 right-0 z-50 w-44 p-2 bg-bg-sidebar/95 backdrop-blur-xl border border-text-sidebar/10 shadow-2xl rounded-2xl"
            >
              {hiddenItems.map((item: any) => (
                <button
                  key={item.id}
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
                    "flex items-center gap-3 w-full p-2.5 text-xs font-bold transition-all rounded-xl mb-1 last:mb-0",
                    (activeTab === item.id || activeOverlay === item.id)
                      ? "shadow-sm border border-black/5"
                      : "text-text-sidebar/80 hover:bg-text-sidebar/10"
                  )}
                  style={(activeTab === item.id || activeOverlay === item.id) 
                    ? { color: 'black', backgroundColor: accentColor } 
                    : {} }
                >
                  <item.icon size={16} />
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Separator and Profile Button */}
        <div className="flex items-center gap-2 border-l border-text-sidebar/20 pl-2">
          <button 
            onClick={() => currentUser && openProfile(currentUser.id)}
            className="w-[50px] h-[50px] cut-corner border-2 shrink-0 transition-all flex items-center justify-center overflow-hidden hover:scale-110 active:scale-95 border-text-sidebar/10"
          >
            <Avatar src={currentUser?.avatar} size="md" cut={true} />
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
  const { currentUser, logout } = useAuth();
  const { accentColor } = useSettings();
  const { 
    activeTab, setActiveTab, 
    activeOverlay, setActiveOverlay, 
    isSidebarCollapsed, setSidebarCollapsed,
    isMessageWindowOpen, setIsMessageWindowOpen,
    setActiveMatchId
  } = useUIStore();
  const { chatList, notifications = [] } = useSocial();
  const safeNotifications = Array.isArray(notifications) ? notifications : [];
  const { matches } = useData();
  
  // Local state for message window replaced by Zustand store
  
  /**
   * PURPOSE:
   * Provides access to all matches for the ticker.
   * 
   * WHY:
   * Ensures the live ticker displays all relevant match data.
   */
  const tickerMatches = matches.filter(m => m.status === 'live'); // Show only live matches
  
  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 h-24 nav-glass text-text-sidebar flex flex-col z-40 transition-all duration-300",
      isSidebarCollapsed ? "md:left-20" : "md:left-64"
    )}>
      <div className="h-16 flex items-center justify-between px-4 md:px-6">
        {/* Mobile Logo */}
        <div 
          className="md:hidden flex items-center cursor-pointer ml-2"
          onClick={() => {
            setActiveTab('feed');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="flex items-center gap-1.5">
            <div className="w-[36px] h-[27px] cut-corner flex items-center justify-center font-display text-sm text-black shadow-lg" style={{ backgroundColor: accentColor, boxShadow: `0 0 15px ${accentColor}4d` }}>
              V
            </div>
            <div className="flex items-baseline gap-0.5">
              <span className="font-display text-sm tracking-tighter" style={{ color: accentColor }}>VITA</span>
              <span className="font-display text-sm tracking-tighter text-text-sidebar opacity-80">PLATZ</span>
            </div>
          </div>
        </div>

        {/* Last Minute Deals Section & Notifications Area */}
        <div className="flex items-center justify-end w-[65%] shrink-0 h-full ml-auto pr-2 gap-4 translate-y-[10%]">
          <div className="hidden lg:block w-full max-w-[600px] overflow-hidden mr-2 h-[34px] flex items-center">
            <LastMinuteDealsMarquee />
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative w-[34px] h-[34px] cut-corner flex items-center justify-center p-0 text-black hover:scale-105 transition-transform" 
              style={{ backgroundColor: accentColor }}
              onClick={() => setActiveOverlay('notifs')}
            >
              <Bell size={16} />
              {safeNotifications.filter(n => !n.isRead).length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full text-[10px] flex items-center justify-center text-black font-black border-2 border-bg-primary shadow-sm">
                  {safeNotifications.filter(n => !n.isRead).length}
                </span>
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative w-[34px] h-[34px] cut-corner flex items-center justify-center p-0 text-black hover:scale-105 transition-transform" 
              style={{ backgroundColor: accentColor }}
              onClick={() => setActiveOverlay('messaging')}
            >
              <MessageSquare size={16} />
              {chatList.reduce((sum, chat) => sum + chat.unread, 0) > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full text-[10px] flex items-center justify-center text-black font-black border-2 border-bg-primary shadow-sm">
                  {chatList.reduce((sum, chat) => sum + chat.unread, 0)}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Live Ticker */}
      <div 
        className="h-8 border-t border-text-sidebar/10 overflow-hidden flex items-center relative"
        style={{ backgroundColor: `${accentColor}0d` }}
      >
        <div 
          className="absolute left-0 top-0 bottom-0 px-8 bg-red-600 text-white font-black text-[10px] flex items-center z-20 cursor-pointer animate-fade shadow-[10px_0_20px_rgba(0,0,0,0.5)]"
          onClick={() => setActiveTab('live')}
        >
          LIVE
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }} />
        <motion.div 
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          data-swipe-ignore="true"
        >
          <div className="flex gap-8">
            {tickerMatches.map(m => (
              <div 
                key={m.id} 
                className="flex items-center gap-3 text-[10px] font-bold cursor-pointer transition-colors group"
                onClick={() => {
                  setActiveTab('matches');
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
          </div>
        </motion.div>
      </div>
    </header>
  );
};

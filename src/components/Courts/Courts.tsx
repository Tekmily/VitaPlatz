/**
 * PURPOSE:
 * Tesislerin (Saha/Kort) listelendiği, harita üzerinde gösterildiği ve rezervasyon yapılabildiği ana bileşen.
 * 
 * WHY:
 * Kullanıcıların spor yapacakları tesisleri bulması, filtrelemesi, harita üzerinde konumlarını görmesi
 * ve rezervasyon/kiralama işlemlerini başlatması için gereklidir.
 * 
 * HOW:
 * - `viewMode` state'i ile Liste ve Harita görünümleri arasında geçiş sağlar.
 * - `selectedSport` state'i ile tesislere branş bazlı filtreleme uygular.
 * - `react-leaflet` kullanarak tesisleri harita üzerinde pinler (marker) ile gösterir.
 * - Tesis kartına tıklandığında `CourtDetailsModal` bileşenini açarak detayları gösterir.
 * 
 * CONTEXT:
 * Alt navigasyondan (BottomNav) veya yan menüden (Sidebar) "Tesisler" sekmesine tıklandığında açılır.
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MapPin, Star, Calendar, Clock, ChevronRight, Map as MapIcon, List, Navigation, Globe, ExternalLink, ChevronDown, ChevronUp, UserPlus, Users, Handshake, Zap, AlertCircle } from 'lucide-react';
import { Court, SportBranch } from '@/types';
import { SPORTS_DATA, SPORT_MAPPING } from '@/constants';
import { Button, Avatar, ContentLoader } from '../ui/UI';
import { formatCurrency, cn } from '@/lib/utils';
import { Input } from '../ui/UI';
import { CourtDetailsModal } from '../CourtDetailsModal/CourtDetailsModal';
import { useAppContext } from '@/context/AppContext';
import { prioritizeCourts } from '@/services/aiPrioritizationService';

// Lazy load map component
const CourtsMap = React.lazy(() => import('./CourtsMap'));

// -------------------------------------

const CourtCard = React.memo<{ 
  court: Court; 
  onBook: () => void; 
  onDetail: () => void; 
  hasMissingPlayers?: boolean;
  accentColor: string;
}>(({ court, onBook, onDetail, accentColor }) => {
  const positions = Object.values(court.positions || {}) as any[];
  const availablePositions = positions.filter(p => p.available);
  const takenPositions = positions.filter(p => !p.available);
  
  const getStatusInfo = () => {
    if (court.isFullyBookedToday) return { label: 'TAMAMI DOLU', color: 'text-red-500', dotColor: 'bg-red-500', bgColor: 'bg-red-500/10' };
    if (takenPositions.length === 0) return { label: 'TÜM KADRO BOŞ', color: 'text-blue-500', dotColor: 'bg-blue-500', bgColor: 'bg-blue-500/10' };
    if (availablePositions.length === 0) return { label: 'BU SAAT DOLU', color: 'text-orange-500', dotColor: 'bg-orange-500', bgColor: 'bg-orange-500/10' };
    return { label: `${availablePositions.length} BOŞ POZİSYON`, color: 'text-yellow-500', dotColor: 'bg-yellow-500', bgColor: 'bg-yellow-500/10' };
  };

  const status = getStatusInfo();
  
  const missingRolesObj = availablePositions.reduce((acc, p) => {
    const r = p.role || 'Oyuncu';
    acc[r] = (acc[r] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const missingRolesStr = Object.entries(missingRolesObj).map(([role, count]) => `${count} ${role}`).join(', ');

  return (
    <div className="central-card p-4 flex flex-col gap-3 group cursor-pointer relative" onClick={onDetail}>
      <div className="relative aspect-video rounded-xl overflow-hidden">
        <img 
          src={court.image} 
          alt={court.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
          referrerPolicy="no-referrer" 
          loading="lazy"
        />
        <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg text-white text-[10px] font-black flex items-center gap-1.5 border border-white/10">
          <span>{court.sport === 'Football' ? '⚽' : court.sport === 'Basketball' ? '🏀' : court.sport === 'Tennis' ? '🎾' : court.sport === 'Volleyball' ? '🏐' : court.sport === 'Padel' ? '🎾' : '🏆'}</span>
          <span className="uppercase tracking-widest">{court.sport}</span>
        </div>
        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg text-white text-xs font-bold flex items-center gap-1">
          <Star size={12} className="text-yellow-400 fill-yellow-400" /> {court.rating}
        </div>
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg">{court.name}</h3>
        <div className="flex items-center flex-wrap gap-x-3 gap-y-2 mt-1">
          <div className="flex items-center gap-1 text-text-primary/60 text-xs">
            <MapPin size={12} /> {court.location}
          </div>
          
          <div className="w-full flex-col gap-1 mt-2">
            <div className="flex items-center justify-between">
              <div className={cn(
                "flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg border",
                status.color,
                status.bgColor
              )} style={{ borderColor: 'currentColor' }}>
                <motion.div 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className={cn("w-1.5 h-1.5 rounded-full shadow-lg", status.dotColor)} 
                />
                {status.label}
              </div>
              <div className="text-[10px] font-bold text-text-primary/60">
                {takenPositions.length} / {positions.length} Dolu
              </div>
            </div>
            
            {availablePositions.length > 0 && availablePositions.length < positions.length && missingRolesStr && (
              <div className="text-[9px] font-medium text-text-primary/70 bg-black/5 dark:bg-white/5 p-2 rounded-lg mt-1 line-clamp-1 border border-text-primary/5 italic" title={missingRolesStr}>
                Eksik: {missingRolesStr}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-text-primary/10">
        <div className="font-bold" style={{ color: accentColor }}>{formatCurrency(court.price)}</div>
        <div className="flex gap-2">
          <Button size="xs" variant="secondary" onClick={(e) => { e.stopPropagation(); onDetail(); }}>Detay</Button>
          <Button size="xs" variant="primary" onClick={(e) => { e.stopPropagation(); onBook(); }}>Kirala</Button>
        </div>
      </div>
    </div>
  );
});

CourtCard.displayName = 'CourtCard';

const PermissionWarning: React.FC<{ type: 'location' | 'camera' | 'notifications'; message: string }> = ({ type, message }) => {
  const { requestPermission } = useAppContext();
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="logo-style-card p-6 border-2 border-red-500/30 bg-red-500/5 flex flex-col items-center text-center gap-4 mb-6"
    >
      <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500">
        <AlertCircle size={24} />
      </div>
      <div>
        <h4 className="font-bold text-lg mb-1">İzin Gerekli</h4>
        <p className="text-sm text-text-primary/60 max-w-xs">{message}</p>
      </div>
      <Button 
        variant="primary" 
        className="bg-red-500 text-white hover:bg-red-600"
        onClick={() => requestPermission(type)}
      >
        İzin Ver
      </Button>
    </motion.div>
  );
};

export const Courts: React.FC = () => {
  const { showToast, t, activeCourtId, setActiveCourtId, setCourtModalMode, settings, courtViewMode, setCourtViewMode, setActiveProfileUserId, currentUser, addMateToGroup, courts, accentColor, permissions, requestPermission, setActivePermissionRequest, users } = useAppContext();
  const [mapType, setMapType] = useState<'vector' | 'satellite'>('vector');

  const handleTabChange = (tab: 'list' | 'map' | 'players' | 'ar') => {
    if (tab === 'map' && permissions.location !== 'granted') {
      setActivePermissionRequest('location');
      return;
    }
    setActiveTab(tab);
  };
  const shouldReduceMotion = useReducedMotion();

  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [isCardsVisible, setIsCardsVisible] = useState(true);
  const [selectedSport, setSelectedSport] = useState<SportBranch | 'All'>('All');
  const [lookingForPlayers, setLookingForPlayers] = useState(false);
  const [activeTab, setActiveTab] = useState<'list' | 'map' | 'players' | 'ar'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [prioritizedCourts, setPrioritizedCourts] = useState<Court[]>([]);

  useEffect(() => {
    const timer = setTimeout(async () => {
        const uniqueCourts = Array.from(new Map(courts.map(c => [c.id, c])).values());
        const courtsToPrioritize = uniqueCourts.filter(c => {
            const normalizedSport = SPORT_MAPPING[c.sport] || c.sport;
            const sportMatch = selectedSport === 'All' || normalizedSport === selectedSport;
            let lookingMatch = true;
            if (lookingForPlayers) {
                const positions = Object.values(c.positions || {}) as any[];
                const hasAvailable = positions.some(p => p.available);
                const hasTaken = positions.some(p => !p.available);
                lookingMatch = hasAvailable && hasTaken;
            }
            return sportMatch && lookingMatch;
        });
        const prioritized = await prioritizeCourts(courtsToPrioritize, currentUser, userLocation);
        const uniquePrioritized = Array.from(new Map(prioritized.map(c => [c.id, c])).values());
        setPrioritizedCourts(uniquePrioritized);
    }, 500); // 500ms debounce
    
    return () => clearTimeout(timer);
  }, [courts, selectedSport, lookingForPlayers, userLocation, currentUser?.id, currentUser?.sportRole]);

  const filteredCourts = prioritizedCourts.filter(c => {
    let searchMatch = true;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const normalizedSport = SPORT_MAPPING[c.sport] || c.sport;
      searchMatch = c.name.toLowerCase().includes(q) || 
                    c.location.toLowerCase().includes(q) || 
                    normalizedSport.toLowerCase().includes(q);
    }
    return searchMatch;
  });

  const displayCourts = filteredCourts.length > 0 ? filteredCourts : [
    {
      id: 'ex-1',
      name: 'Örnek Halı Saha (Test)',
      location: 'Bakırköy, İstanbul',
      lat: 41.0082,
      lng: 28.9784,
      price: 300,
      currency: 'TRY',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=600&auto=format&fit=crop',
      occupancy: 2,
      sport: 'Football',
      description: 'Harika bir halı saha.',
      maxPlayers: 14,
      positions: {}
    },
    {
      id: 'ex-2',
      name: 'Örnek Basketbol Sahası (Test)',
      location: 'Kadıköy, İstanbul',
      lat: 41.0082,
      lng: 28.9784,
      price: 200,
      currency: 'TRY',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=600&auto=format&fit=crop',
      occupancy: 5,
      sport: 'Basketball',
      description: 'Profesyonel parke saha.',
      maxPlayers: 10,
      positions: {}
    }
  ] as Court[];

  const flashDeals = courts.slice(0, 3).map(c => ({
    ...c,
    discount: Math.floor(Math.random() * 30) + 20, // 20-50% discount
    timeLeft: Math.floor(Math.random() * 120) + 30 // 30-150 mins left
  }));

  const isDark = settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const tileUrl = mapType === 'satellite' 
    ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
    : isDark 
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error('Geolocation error:', error);
          // Default to Istanbul if geolocation fails
          setUserLocation([41.0082, 28.9784]);
        }
      );
    }
  }, []);

  return (
    <div className="h-full flex flex-col">
      <div className="w-full py-4 px-4 md:px-8 space-y-6 shrink-0 sticky top-0 z-20 bg-bg-primary/80 backdrop-blur-md border-b border-text-primary/10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl tracking-wider uppercase">{activeTab === 'players' ? 'Saha Arkadaşı Arayanlar' : t('courts')}</h2>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 md:mx-0 md:px-0">
            <Button 
              variant={activeTab === 'list' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => { handleTabChange('list'); setCourtViewMode('list'); }}
              className="gap-2"
            >
              <List size={16} />
              {t('list')}
            </Button>
            <Button 
              variant={activeTab === 'map' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => { handleTabChange('map'); setCourtViewMode('map'); }}
              className="gap-2"
            >
              <MapIcon size={16} />
              {t('map')}
            </Button>
            <Button 
              variant={activeTab === 'players' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => handleTabChange('players')}
              className="gap-2"
            >
              <Handshake size={16} />
              Arkadaş
            </Button>
            <Button 
              variant={activeTab === 'ar' ? 'primary' : 'secondary'} 
              size="sm" 
              onClick={() => {
                if (permissions.camera !== 'granted') {
                  setActivePermissionRequest('camera');
                } else {
                  handleTabChange('ar');
                }
              }}
              className={cn("gap-2", activeTab === 'ar' ? "bg-purple-500 text-white" : "bg-purple-500/10 text-purple-500 border-purple-500/20")}
            >
              <Globe size={16} />
              AR
            </Button>
          </div>
        </div>

        {/* Sport Filter & Search */}
        <div className="flex flex-col gap-4">
          <Input 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Tesis adı, türü veya konuma göre ara..."
            className="w-full sm:max-w-md h-10 italic"
          />
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2" data-swipe-ignore="true">
            {activeTab !== 'players' && (
              <>
                <Button 
                  variant={lookingForPlayers ? 'primary' : 'secondary'}
                  size="xs"
                  onClick={() => setLookingForPlayers(!lookingForPlayers)}
                  className={cn(
                    "shrink-0 px-5 gap-2 h-10 font-black uppercase tracking-widest transition-all", 
                    lookingForPlayers 
                      ? "bg-yellow-400 text-black hover:bg-yellow-500 shadow-[0_0_15px_rgba(250,204,21,0.3)]" 
                      : "text-yellow-400 border-yellow-400/30 hover:bg-yellow-400/10"
                  )}
                >
                  <motion.div 
                    animate={lookingForPlayers ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={cn("w-2 h-2 rounded-full", lookingForPlayers ? "bg-black" : "bg-yellow-400")} 
                  />
                  Eksik Kadro
                </Button>
                <div className="w-px h-6 bg-text-primary/10 shrink-0 self-center mx-1" />
              </>
            )}
            <Button 
            variant={selectedSport === 'All' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => setSelectedSport('All')}
            className="shrink-0 px-4"
          >
            Tümü
          </Button>
          {SPORTS_DATA.filter(s => activeTab === 'players' ? users.some(u => u.lookingForMates?.some(lfm => lfm.branch === s.id && lfm.isEnabled)) : courts.some(c => c.sport === s.id)).map(sport => (
            <Button 
              key={sport.id}
              variant={selectedSport === sport.id ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => setSelectedSport(sport.id as any)}
              className="shrink-0 px-4"
            >
              {sport.name}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'list' ? (
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0 overflow-y-auto no-scrollbar px-4 md:px-8 pb-24"
            >
              {permissions.location === 'denied' && (
                <PermissionWarning 
                  type="location" 
                  message="Size en yakın sahaları gösterebilmemiz için konum izni gereklidir." 
                />
              )}
              {/* Flash Deals Section */}
              {selectedSport === 'All' && !lookingForPlayers && (
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-black italic uppercase tracking-widest flex items-center gap-2 text-red-500">
                      <Zap size={20} className="fill-red-500" />
                      Son Dakika Fırsatları
                    </h3>
                  </div>
                  <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4" data-swipe-ignore="true">
                    {flashDeals.map(deal => {
                      const positions = Object.values(deal.positions || {}) as any[];
                      const availablePositions = positions.filter(p => p.available);
                      const takenPositions = positions.filter(p => !p.available);
                      
                      const getStatusInfo = () => {
                        if (deal.isFullyBookedToday) {
                          return { label: 'TAMAMI DOLU', color: 'text-red-500', dotColor: 'bg-red-500', bgColor: 'bg-red-500/10' };
                        }
                        if (takenPositions.length === 0) {
                          return { label: 'HİÇ KİRALANMADI', color: 'text-blue-500', dotColor: 'bg-blue-500', bgColor: 'bg-blue-500/10' };
                        }
                        if (availablePositions.length > 0) {
                          return { label: 'EKSİK KADRO', color: 'text-yellow-500', dotColor: 'bg-yellow-500', bgColor: 'bg-yellow-500/10' };
                        }
                        return { label: 'DİĞER SAATLERİ İNCELE', color: 'text-orange-500', dotColor: 'bg-orange-500', bgColor: 'bg-orange-500/10' };
                      };

                      const status = getStatusInfo();
                      
                      const missingRolesObj = availablePositions.reduce((acc, p) => {
                        const r = p.role || 'Oyuncu';
                        acc[r] = (acc[r] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>);
                      
                      const missingRolesStr = Object.entries(missingRolesObj).map(([role, count]) => `${count} ${role}`).join(', ');

                      return (
                      <div key={`flash-${deal.id}`} className="shrink-0 w-[280px] central-card p-3 flex flex-col gap-3 cursor-pointer relative overflow-hidden border-red-500/30" onClick={() => { setActiveCourtId(deal.id); setCourtModalMode('details'); }}>
                        <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 cut-tr z-10 shadow-lg">
                          %{deal.discount} İndirim
                        </div>
                        <div className="relative aspect-video rounded-xl overflow-hidden cut-corner-sm">
                          <img src={deal.image} alt={deal.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg text-white text-[10px] font-black flex items-center gap-1.5 border border-white/10 z-10 cut-corner-sm">
                            <span>{deal.sport === 'Football' ? '⚽' : deal.sport === 'Basketball' ? '🏀' : deal.sport === 'Tennis' ? '🎾' : deal.sport === 'Volleyball' ? '🏐' : deal.sport === 'Padel' ? '🎾' : '🏆'}</span>
                            <span className="uppercase tracking-widest">{deal.sport}</span>
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                          <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
                            <div className="text-white">
                              <div className="font-bold text-sm leading-tight">{deal.name}</div>
                              <div className="text-[10px] text-white/80 flex items-center gap-1 mt-0.5"><Clock size={10} /> {deal.timeLeft} dk kaldı</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="w-full flex flex-col gap-1 mt-1">
                          <div className="flex items-center justify-between">
                            <div className={cn(
                              "flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-lg border",
                              status.color,
                              status.bgColor
                            )} style={{ borderColor: 'currentColor' }}>
                              <motion.div 
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className={cn("w-1.5 h-1.5 rounded-full shadow-lg", status.dotColor)} 
                              />
                              {status.label}
                            </div>
                            <div className="text-[9px] font-bold text-text-primary/60">
                              {takenPositions.length} / {positions.length} Dolu
                            </div>
                          </div>
                          
                          {availablePositions.length > 0 && availablePositions.length < positions.length && missingRolesStr && (
                            <div className="text-[8px] font-medium text-text-primary/70 bg-black/5 dark:bg-white/5 p-1.5 rounded-lg mt-1 line-clamp-1 italic border border-text-primary/5" title={missingRolesStr}>
                              Eksik: {missingRolesStr}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-text-primary/10">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-text-primary/40 line-through">{formatCurrency(deal.price)}</span>
                            <span className="font-black" style={{ color: accentColor }}>{formatCurrency(deal.price * (1 - deal.discount / 100))}</span>
                          </div>
                          <Button size="xs" variant="primary" className="bg-red-500 text-white hover:bg-red-600" onClick={(e) => { e.stopPropagation(); setActiveCourtId(deal.id); setCourtModalMode('booking'); }}>
                            Hemen Kirala
                          </Button>
                        </div>
                      </div>
                    );
                    })}
                  </div>
                </div>
              )}

              <div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 auto-rows-max"
                style={{
                  maskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)'
                }}
              >
                {displayCourts.map(court => {
                  const positions = Object.values(court.positions || {}) as any[];
                  const hasAvailable = positions.some(p => p.available);
                  const hasTaken = positions.some(p => !p.available);
                  const hasMissingPlayers = hasAvailable && hasTaken;

                  return (
                    <motion.div
                      key={`list-${court.id}`}
                      initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
                      whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                      viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.5, type: "spring", bounce: 0.2 }}
                    >
                      <CourtCard 
                        court={court} 
                        accentColor={accentColor}
                        hasMissingPlayers={hasMissingPlayers}
                        onBook={() => {
                          setActiveCourtId(court.id);
                          setCourtModalMode('booking');
                        }} 
                        onDetail={() => {
                          setActiveCourtId(court.id);
                          setCourtModalMode('details');
                        }}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : activeTab === 'map' ? (
            <motion.div 
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-0"
            >
              <React.Suspense fallback={<div className="w-full h-full flex items-center justify-center bg-[#0a0a0a]"><ContentLoader type="map" /></div>}>
                <CourtsMap 
                  userLocation={userLocation}
                  filteredCourts={displayCourts}
                  tileUrl={tileUrl}
                  setActiveCourtId={setActiveCourtId}
                  setCourtModalMode={setCourtModalMode}
                  accentColor={accentColor}
                />
              </React.Suspense>
            </motion.div>
          ) : activeTab === 'ar' ? (
            <motion.div 
              key="ar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-0 bg-black flex flex-col items-center justify-center overflow-hidden"
            >
              {/* Simulated Camera Feed */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-50" />
              
              {/* AR UI Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="w-64 h-64 border-2 rounded-3xl relative animate-pulse" style={{ borderColor: `${accentColor}80` }}>
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-t-4 border-l-4 rounded-tl-lg" style={{ borderColor: accentColor }} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-t-4 border-r-4 rounded-tr-lg" style={{ borderColor: accentColor }} />
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-4 border-l-4 rounded-bl-lg" style={{ borderColor: accentColor }} />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-4 border-r-4 rounded-br-lg" style={{ borderColor: accentColor }} />
                </div>
                <div className="mt-8 text-center bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                  <div className="font-bold tracking-widest uppercase text-sm mb-1" style={{ color: accentColor }}>Çevrenizi Tarayın</div>
                  <div className="text-white/60 text-xs">Yakındaki sahaları bulmak için telefonu hareket ettirin</div>
                </div>
              </div>

              {/* Simulated AR Markers */}
              {filteredCourts.slice(0, 3).map((court, index) => (
                <motion.div
                  key={`ar-marker-${court.id}`}
                  className="absolute cursor-pointer pointer-events-auto"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    x: Math.sin(index * 2) * 100,
                    y: Math.cos(index * 2) * 100
                  }}
                  transition={{ delay: 1 + index * 0.5, type: 'spring' }}
                  onClick={() => {
                    setActiveCourtId(court.id);
                    setCourtModalMode('details');
                  }}
                >
                  <div className="bg-black/80 backdrop-blur-md border p-3 rounded-xl flex flex-col items-center gap-2 shadow-[0_0_30px_rgba(163,230,53,0.2)]" style={{ borderColor: `${accentColor}4d` }}>
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2" style={{ borderColor: accentColor }}>
                      <img src={court.image} alt={court.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-center">
                      <div className="text-white font-bold text-xs">{court.name}</div>
                      <div className="text-[10px] font-black" style={{ color: accentColor }}>{(court as any).distance || '800'}m</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="players"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0 overflow-y-auto no-scrollbar px-4 md:px-8 pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 auto-rows-max"
            >
              {users.filter(u => u.lookingForMates?.some(lfm => lfm.isEnabled && (selectedSport === 'All' || lfm.branch === selectedSport)))
                .sort((a, b) => a.location.length - b.location.length)
                .map(user => (
                  <div key={user.id} className="central-card group cursor-pointer flex flex-col items-center text-center pt-8" onClick={() => setActiveProfileUserId(user.id)}>
                    <Avatar src={user.avatar} size="lg" className="mb-4 transform -translate-y-[30%] z-[100]" />
                  <h3 className="font-bold text-lg">{user.name}</h3>
                  <div className="text-xs text-text-primary/60 mb-2">@{user.username}</div>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-text-primary/5 px-2 py-1 rounded-lg mb-4">
                    {user.branch} • {user.level}
                  </div>
                  <Button variant="primary" className="w-full gap-2" onClick={(e) => { e.stopPropagation(); showToast('Davet gönderildi!'); }}>
                    <UserPlus size={16} /> Davet Et
                  </Button>
                  <Button variant="secondary" className="w-full gap-2 mt-2" onClick={(e) => { e.stopPropagation(); addMateToGroup(currentUser.mateGroups?.[0]?.id || '', user.id); }}>
                    <Users size={16} /> Gruba Ekle
                  </Button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  </div>
  );
};

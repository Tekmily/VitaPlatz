import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Star, Calendar, Clock, ChevronRight, Map as MapIcon, List, Navigation, Globe, ExternalLink, ChevronDown, ChevronUp, UserPlus, Users, Handshake, Zap } from 'lucide-react';
import { DEMO_COURTS, Court, SportBranch, DEMO_USERS } from '@/types';
import { SPORTS_DATA } from '@/constants';
import { Button, Avatar } from '../ui/UI';
import { formatCurrency, cn } from '@/lib/utils';
import { CourtDetailsModal } from '../CourtDetailsModal/CourtDetailsModal';
import { useAppContext } from '@/context/AppContext';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet icon issue
const customIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div class="w-8 h-8 bg-lime-primary rounded-full border-4 border-bg-primary shadow-[0_0_15px_rgba(163,230,53,0.5)] flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2">
          <div class="w-2 h-2 bg-black rounded-full"></div>
        </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const userIcon = L.divIcon({
  className: 'user-div-icon',
  html: `<div class="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-[0_0_10px_rgba(59,130,246,0.5)] flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2">
          <div class="w-2 h-2 bg-white rounded-full animate-ping"></div>
        </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

const SetViewOnClick: React.FC<{ coords: [number, number] }> = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(coords, map.getZoom());
  }, [coords, map]);
  return null;
};

const CourtCard: React.FC<{ court: Court; onBook: () => void; onDetail: () => void }> = ({ court, onBook, onDetail }) => (
  <div className="central-card p-4 flex flex-col gap-3 group cursor-pointer" onClick={onDetail}>
    <div className="relative aspect-video rounded-xl overflow-hidden">
      <img src={court.image} alt={court.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
      <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg text-white text-xs font-bold flex items-center gap-1">
        <Star size={12} className="text-yellow-400 fill-yellow-400" /> {court.rating}
      </div>
    </div>
    <div className="flex-1">
      <h3 className="font-bold text-lg">{court.name}</h3>
      <div className="flex items-center gap-1 text-text-primary/60 text-xs mt-1">
        <MapPin size={12} /> {court.location}
      </div>
    </div>
    <div className="flex items-center justify-between pt-2 border-t border-text-primary/10">
      <div className="font-bold text-lime-primary">{formatCurrency(court.price)}</div>
      <div className="flex gap-2">
        <Button size="xs" variant="secondary" onClick={(e) => { e.stopPropagation(); onDetail(); }}>Detay</Button>
        <Button size="xs" variant="primary" onClick={(e) => { e.stopPropagation(); onBook(); }}>Kirala</Button>
      </div>
    </div>
  </div>
);

export const Courts: React.FC = () => {
  const { showToast, t, activeCourtId, setActiveCourtId, setCourtModalMode, settings, courtViewMode, setCourtViewMode, setActiveProfileUserId, currentUser, addMateToGroup, courts } = useAppContext();
  const [mapType, setMapType] = useState<'vector' | 'satellite'>('vector');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [isCardsVisible, setIsCardsVisible] = useState(true);
  const [selectedSport, setSelectedSport] = useState<SportBranch | 'All'>('All');
  const [lookingForPlayers, setLookingForPlayers] = useState(false);
  const [activeTab, setActiveTab] = useState<'list' | 'map' | 'players'>('list');

  const filteredCourts = courts.filter(c => {
    const sportMatch = selectedSport === 'All' || c.sport === selectedSport;
    
    let lookingMatch = true;
    if (lookingForPlayers) {
      const positions = Object.values(c.positions) as any[];
      const hasAvailable = positions.some(p => p.available);
      const hasTaken = positions.some(p => !p.available);
      lookingMatch = hasAvailable && hasTaken; // Partially filled
    }

    return sportMatch && lookingMatch;
  });

  const lookingForMatesUsers = DEMO_USERS.filter(u => u.lookingForMates?.some(lfm => lfm.isEnabled && (selectedSport === 'All' || lfm.branch === selectedSport)))
    .sort((a, b) => {
      // Simple proximity simulation based on location string for demo purposes
      // In a real app, you would use actual coordinates
      return a.location.length - b.location.length;
    });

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
          <div className="flex gap-2">
            <Button 
              variant={activeTab === 'list' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => { setActiveTab('list'); setCourtViewMode('list'); }}
              className="gap-2"
            >
              <List size={16} />
              {t('list')}
            </Button>
            <Button 
              variant={activeTab === 'map' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => { setActiveTab('map'); setCourtViewMode('map'); }}
              className="gap-2"
            >
              <MapIcon size={16} />
              {t('map')}
            </Button>
            <Button 
              variant={activeTab === 'players' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => setActiveTab('players')}
              className="gap-2"
            >
              <Handshake size={16} />
              Arkadaş
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={() => showToast('AR Saha Bulucu başlatılıyor... 📱')}
              className="gap-2 bg-purple-500/10 text-purple-500 border-purple-500/20"
            >
              <Globe size={16} />
              AR
            </Button>
          </div>
        </div>

        {/* Sport Filter */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2" data-swipe-ignore="true">
          {activeTab !== 'players' && (
            <>
              <Button 
                variant={lookingForPlayers ? 'primary' : 'secondary'}
                size="xs"
                onClick={() => setLookingForPlayers(!lookingForPlayers)}
                className={cn("shrink-0 px-4 gap-2", lookingForPlayers ? "bg-red-500 text-white hover:bg-red-600" : "text-red-500 border-red-500/20 hover:bg-red-500/10")}
              >
                <div className={cn("w-2 h-2 rounded-full", lookingForPlayers ? "bg-white animate-pulse" : "bg-red-500 animate-pulse")} />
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
          {SPORTS_DATA.filter(s => activeTab === 'players' ? DEMO_USERS.some(u => u.lookingForMates?.some(lfm => lfm.branch === s.id && lfm.isEnabled)) : DEMO_COURTS.some(c => c.sport === s.id)).map(sport => (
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
                    {flashDeals.map(deal => (
                      <div key={`flash-${deal.id}`} className="shrink-0 w-[280px] central-card p-3 flex flex-col gap-3 cursor-pointer relative overflow-hidden border-red-500/30" onClick={() => { setActiveCourtId(deal.id); setCourtModalMode('details'); }}>
                        <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl z-10">
                          %{deal.discount} İndirim
                        </div>
                        <div className="relative aspect-video rounded-xl overflow-hidden">
                          <img src={deal.image} alt={deal.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                          <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
                            <div className="text-white">
                              <div className="font-bold text-sm leading-tight">{deal.name}</div>
                              <div className="text-[10px] text-white/80 flex items-center gap-1 mt-0.5"><Clock size={10} /> {deal.timeLeft} dk kaldı</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-text-primary/40 line-through">{formatCurrency(deal.price)}</span>
                            <span className="font-black text-lime-primary">{formatCurrency(deal.price * (1 - deal.discount / 100))}</span>
                          </div>
                          <Button size="xs" variant="primary" className="bg-red-500 text-white hover:bg-red-600" onClick={(e) => { e.stopPropagation(); setActiveCourtId(deal.id); setCourtModalMode('booking'); }}>
                            Hemen Kirala
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 auto-rows-max">
                {filteredCourts.map(court => (
                  <CourtCard 
                    key={court.id} 
                    court={court} 
                    onBook={() => {
                      setActiveCourtId(court.id);
                      setCourtModalMode('booking');
                    }} 
                    onDetail={() => {
                      setActiveCourtId(court.id);
                      setCourtModalMode('details');
                    }}
                  />
                ))}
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
              {userLocation && (
                <div className="w-full h-full" data-swipe-ignore="true">
                  <MapContainer 
                    center={userLocation} 
                    zoom={13} 
                    style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
                    zoomControl={false}
                  >
                  <TileLayer
                    url={tileUrl}
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                  />
                  
                  <Marker position={userLocation} icon={userIcon}>
                    <Popup className="custom-popup">
                      <div className="font-bold text-black">Sizin Konumunuz</div>
                    </Popup>
                  </Marker>

                  {filteredCourts.map(court => (
                    <Marker 
                      key={court.id} 
                      position={[court.lat, court.lng]} 
                      icon={customIcon}
                      eventHandlers={{
                        click: () => {
                          setActiveCourtId(court.id);
                          setCourtModalMode('details');
                        }
                      }}
                    >
                      <Popup className="custom-popup">
                        <div className="font-bold text-black">{court.name}</div>
                      </Popup>
                    </Marker>
                  ))}
                  <SetViewOnClick coords={userLocation} />
                  </MapContainer>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="players"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0 overflow-y-auto no-scrollbar px-4 md:px-8 pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 auto-rows-max"
            >
              {lookingForMatesUsers.map(user => (
                <div key={user.id} className="central-card group cursor-pointer flex flex-col items-center text-center" onClick={() => setActiveProfileUserId(user.id)}>
                  <Avatar src={user.avatar} size="lg" className="mb-4" />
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
  );
};

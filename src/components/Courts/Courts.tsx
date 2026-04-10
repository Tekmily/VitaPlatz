import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Star, Calendar, Clock, ChevronRight, Map as MapIcon, List, Navigation, Globe, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { DEMO_COURTS, Court, SportBranch } from '@/types';
import { SPORTS_DATA } from '@/constants';
import { Button } from '../ui/UI';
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

export const Courts: React.FC = () => {
  const { showToast, t, activeCourtId, setActiveCourtId, setCourtModalMode, settings, courtViewMode, setCourtViewMode } = useAppContext();
  const [mapType, setMapType] = useState<'vector' | 'satellite'>('vector');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [isCardsVisible, setIsCardsVisible] = useState(true);
  const [selectedSport, setSelectedSport] = useState<SportBranch | 'All'>('All');
  const [lookingForPlayers, setLookingForPlayers] = useState(false);

  const filteredCourts = DEMO_COURTS.filter(c => {
    const sportMatch = selectedSport === 'All' || c.sport === selectedSport;
    
    let lookingMatch = true;
    if (lookingForPlayers) {
      const positions = Object.values(c.positions);
      const hasAvailable = positions.some(p => p.available);
      const hasTaken = positions.some(p => !p.available);
      lookingMatch = hasAvailable && hasTaken; // Partially filled
    }

    return sportMatch && lookingMatch;
  });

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
          <h2 className="font-display text-3xl tracking-wider uppercase">{t('courts')}</h2>
          <div className="flex gap-2">
            <Button 
              variant={courtViewMode === 'list' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => setCourtViewMode('list')}
              className="gap-2"
            >
              <List size={16} />
              {t('list')}
            </Button>
            <Button 
              variant={courtViewMode === 'map' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => setCourtViewMode('map')}
              className="gap-2"
            >
              <MapIcon size={16} />
              {t('map')}
            </Button>
          </div>
        </div>

        {/* Sport Filter */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2" data-swipe-ignore="true">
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
          <Button 
            variant={selectedSport === 'All' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => setSelectedSport('All')}
            className="shrink-0 px-4"
          >
            Tümü
          </Button>
          {SPORTS_DATA.filter(s => DEMO_COURTS.some(c => c.sport === s.id)).map(sport => (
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
          {courtViewMode === 'list' ? (
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0 overflow-y-auto no-scrollbar px-4 md:px-8 pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 auto-rows-max"
            >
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
            </motion.div>
          ) : (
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
                        <div className="p-1 min-w-[120px]">
                          <h4 className="font-bold text-black text-xs">{court.name}</h4>
                          <p className="text-[10px] text-gray-600">{court.location}</p>
                          <div className="flex flex-col gap-1 mt-2">
                            <Button size="xs" className="w-full h-6 text-[8px]" onClick={() => {
                              setActiveCourtId(court.id);
                              setCourtModalMode('booking');
                            }}>
                              {t('book_now')}
                            </Button>
                            <Button 
                              variant="secondary" 
                              size="xs" 
                              className="w-full h-6 text-[8px] gap-1"
                              onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${court.lat},${court.lng}`, '_blank')}
                            >
                              <ExternalLink size={8} />
                              Yol Tarifi
                            </Button>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  <SetViewOnClick coords={userLocation} />
                </MapContainer>
                </div>
              )}

              {/* Floating Cards on Map */}
              <div className="absolute bottom-8 left-0 right-0 z-10 px-4 flex flex-col items-center gap-2">
                <Button 
                  variant="glass" 
                  size="xs" 
                  className="rounded-full h-6 px-3 gap-1 shadow-lg pointer-events-auto"
                  onClick={() => setIsCardsVisible(!isCardsVisible)}
                >
                  {isCardsVisible ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                  <span className="text-[8px] font-black">{isCardsVisible ? 'GİZLE' : 'SAHALARI GÖSTER'}</span>
                </Button>

                <AnimatePresence>
                  {isCardsVisible && (
                    <motion.div 
                      initial={{ y: 100, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 100, opacity: 0 }}
                      className="w-full overflow-x-auto no-scrollbar flex gap-2 pb-2 pointer-events-auto"
                    >
                      {filteredCourts.map(court => (
                        <div 
                          key={court.id} 
                          className={cn(
                            "min-w-[80px] transition-all duration-300 transform",
                            activeCourtId === court.id ? "scale-105 -translate-y-1" : "opacity-90 hover:opacity-100"
                          )}
                          onClick={() => {
                            setActiveCourtId(court.id);
                            setCourtModalMode('details');
                            setUserLocation([court.lat, court.lng]);
                          }}
                        >
                          <CourtCard 
                            court={court} 
                            onBook={() => {
                              setActiveCourtId(court.id);
                              setCourtModalMode('booking');
                            }} 
                            compact 
                          />
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                <Button 
                  variant="glass" 
                  size="icon" 
                  className="rounded-full w-10 h-10 shadow-lg"
                  onClick={() => setMapType(mapType === 'vector' ? 'satellite' : 'vector')}
                  title={mapType === 'vector' ? 'Uydu Görünümü' : 'Harita Görünümü'}
                >
                  <Globe size={20} className={cn(mapType === 'satellite' ? 'text-lime-primary' : '')} />
                </Button>
                <Button 
                  variant="glass" 
                  size="icon" 
                  className="rounded-full w-10 h-10 shadow-lg"
                  onClick={() => {
                    if (navigator.geolocation) {
                      navigator.geolocation.getCurrentPosition(p => {
                        setUserLocation([p.coords.latitude, p.coords.longitude]);
                      });
                    }
                  }}
                >
                  <Navigation size={20} />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const CourtCard: React.FC<{ court: any; onBook: () => void; onDetail?: () => void; compact?: boolean }> = ({ court, onBook, onDetail, compact }) => {
  const { showToast, t } = useAppContext();
  
  const positions = Object.values(court.positions || {}) as { available: boolean }[];
  const hasAvailable = positions.some(p => p.available);
  const hasTaken = positions.some(p => !p.available);
  const hasMissingPlayers = hasAvailable && hasTaken;

  return (
    <div 
      className={cn("central-card group cursor-pointer overflow-hidden !p-0", compact ? "bg-bg-primary/95 backdrop-blur-md border-lime-primary/20" : "")}
      onClick={() => onDetail?.()}
    >
      <div className={cn("relative overflow-hidden", compact ? "aspect-video" : "aspect-video")}>
        <img 
          src={court.image} 
          alt={court.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className={cn("absolute top-2 left-2 glass px-1.5 py-0.5 rounded flex items-center gap-1", compact ? "text-[8px]" : "text-[10px] font-bold")}>
          <Star size={compact ? 8 : 10} className="text-yellow-400 fill-yellow-400" />
          {court.rating}
        </div>
        {hasMissingPlayers && (
          <div className={cn("absolute top-2 right-2 bg-red-500 text-white px-1.5 py-0.5 rounded flex items-center gap-1 animate-pulse shadow-lg", compact ? "text-[8px]" : "text-[10px] font-bold")}>
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
            Eksik Kadro
          </div>
        )}
        {!compact && (
          <div className="absolute bottom-3 right-3 glass px-2 py-1 rounded text-[10px] font-bold">
            {court.occupancy}% Full
          </div>
        )}
      </div>
      <div className={cn("p-4", compact ? "p-2" : "p-4")}>
        <div className={cn("flex justify-between items-start", compact ? "mb-1" : "mb-2")}>
          <div className="flex-1 min-w-0">
            <h3 className={cn("font-bold truncate", compact ? "text-[10px]" : "text-lg")}>{court.name}</h3>
            <div className={cn("flex items-center gap-1 text-text-primary/40 truncate", compact ? "text-[8px]" : "text-xs")}>
              <MapPin size={compact ? 8 : 12} />
              {court.location}
            </div>
          </div>
          {!compact && (
            <div className="text-right shrink-0 ml-2">
              <span className="text-lime-primary font-display text-xl">
                {formatCurrency(court.price, court.currency)}
              </span>
              <div className="text-[10px] text-text-primary/40 uppercase tracking-widest">per hour</div>
            </div>
          )}
        </div>
        
        <div className={cn("flex gap-1", compact ? "mt-1" : "mt-4")}>
          <Button 
            variant="primary" 
            className={cn("flex-1", compact ? "h-6 text-[8px] px-2" : "card-action-btn-primary")}
            size={compact ? "xs" : "sm"} 
            onClick={(e) => { e.stopPropagation(); onBook(); }} 
          >
            {compact ? 'KİRALA' : 'KİRALAMA'}
          </Button>
          <Button 
            variant="secondary" 
            size="icon" 
            className={cn("shrink-0", compact ? "w-6 h-6" : "card-icon-btn")}
            onClick={(e) => {
              e.stopPropagation();
              if (compact) {
                window.open(`https://www.google.com/maps/dir/?api=1&destination=${court.lat},${court.lng}`, '_blank');
              } else {
                onDetail?.();
              }
            }}
          >
            {compact ? <ExternalLink size={10} /> : <ChevronRight size={18} />}
          </Button>
        </div>
      </div>
    </div>
  );
};

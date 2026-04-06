import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Star, Calendar, Clock, ChevronRight, Map as MapIcon, List, Navigation } from 'lucide-react';
import { DEMO_COURTS, Court } from '@/types';
import { Card, Button } from './UI';
import { formatCurrency, cn } from '@/lib/utils';
import { CourtDetailsModal } from './CourtDetailsModal';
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
  const { showToast, t, setActiveCourtId } = useAppContext();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);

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
      <div className="max-w-4xl mx-auto w-full py-4 px-4 space-y-6 shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl tracking-wider uppercase">{t('courts')}</h2>
          <div className="flex gap-2">
            <Button 
              variant={viewMode === 'list' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => setViewMode('list')}
              className="gap-2"
            >
              <List size={16} />
              {t('list')}
            </Button>
            <Button 
              variant={viewMode === 'map' ? 'primary' : 'ghost'} 
              size="sm" 
              onClick={() => setViewMode('map')}
              className="gap-2"
            >
              <MapIcon size={16} />
              {t('map')}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {viewMode === 'list' ? (
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto px-4 pb-8 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {DEMO_COURTS.map(court => (
                <CourtCard key={court.id} court={court} onBook={() => setActiveCourtId(court.id)} />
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
                <MapContainer 
                  center={userLocation} 
                  zoom={13} 
                  style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
                  zoomControl={false}
                >
                  <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                  />
                  
                  <Marker position={userLocation} icon={userIcon}>
                    <Popup className="custom-popup">
                      <div className="font-bold text-black">Sizin Konumunuz</div>
                    </Popup>
                  </Marker>

                  {DEMO_COURTS.map(court => (
                    <Marker 
                      key={court.id} 
                      position={[court.lat, court.lng]} 
                      icon={customIcon}
                      eventHandlers={{
                        click: () => setSelectedCourt(court)
                      }}
                    >
                      <Popup className="custom-popup">
                        <div className="p-1">
                          <h4 className="font-bold text-black text-sm">{court.name}</h4>
                          <p className="text-xs text-gray-600">{court.location}</p>
                          <Button size="xs" className="mt-2 w-full" onClick={() => setActiveCourtId(court.id)}>
                            {t('book_now')}
                          </Button>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  <SetViewOnClick coords={userLocation} />
                </MapContainer>
              )}

              {/* Floating Cards on Map */}
              <div className="absolute bottom-8 left-0 right-0 z-10 px-4 overflow-x-auto no-scrollbar flex gap-4 pb-4">
                {DEMO_COURTS.map(court => (
                  <div 
                    key={court.id} 
                    className={cn(
                      "min-w-[280px] transition-all duration-300 transform",
                      selectedCourt?.id === court.id ? "scale-105 -translate-y-2" : "opacity-90 hover:opacity-100"
                    )}
                    onClick={() => {
                      setSelectedCourt(court);
                      setUserLocation([court.lat, court.lng]);
                    }}
                  >
                    <CourtCard court={court} onBook={() => setActiveCourtId(court.id)} compact />
                  </div>
                ))}
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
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

const CourtCard: React.FC<{ court: any; onBook: () => void; compact?: boolean }> = ({ court, onBook, compact }) => {
  const { showToast, t } = useAppContext();
  return (
    <Card className={cn("group cursor-pointer overflow-hidden", compact ? "bg-bg-primary/95 backdrop-blur-md border-lime-primary/20" : "")}>
      <div className={cn("relative overflow-hidden", compact ? "aspect-[16/9]" : "aspect-video")}>
        <img 
          src={court.image} 
          alt={court.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 glass px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
          <Star size={10} className="text-yellow-400 fill-yellow-400" />
          {court.rating}
        </div>
        {!compact && (
          <div className="absolute bottom-3 right-3 glass px-2 py-1 rounded text-[10px] font-bold">
            {court.occupancy}% Full
          </div>
        )}
      </div>
      <div className={cn("p-4", compact ? "p-3" : "p-4")}>
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1 min-w-0">
            <h3 className={cn("font-bold truncate", compact ? "text-base" : "text-lg")}>{court.name}</h3>
            <div className="flex items-center gap-1 text-text-primary/40 text-xs truncate">
              <MapPin size={12} />
              {court.location}
            </div>
          </div>
          <div className="text-right shrink-0 ml-2">
            <span className={cn("text-lime-primary font-display", compact ? "text-lg" : "text-xl")}>
              {formatCurrency(court.price, court.currency)}
            </span>
            <div className="text-[10px] text-text-primary/40 uppercase tracking-widest">per hour</div>
          </div>
        </div>
        
        <div className={cn("flex gap-2", compact ? "mt-2" : "mt-4")}>
          <Button className="flex-1" size={compact ? "xs" : "sm"} onClick={onBook}>
            {t('book_now')}
          </Button>
          {!compact && (
            <Button variant="secondary" size="icon" className="shrink-0" onClick={() => showToast('Saha detayları')}>
              <ChevronRight size={18} />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

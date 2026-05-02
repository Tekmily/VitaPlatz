import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import { ContentLoader, Button } from '../ui/UI';
import { Court } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { SPORTS_DATA } from '@/constants';
import { MapPin, Star, Calendar, Handshake, Users } from 'lucide-react';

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
    map.flyTo(coords, map.getZoom(), { animate: true, duration: 1 });
  }, [coords, map]);
  return null;
};

// --- OPTIMIZED MAP VIEW COMPONENT ---
export default React.memo(({ 
  userLocation, 
  filteredCourts, 
  tileUrl, 
  setActiveCourtId, 
  setCourtModalMode,
  accentColor
}: any) => {
  const [isMapReady, setIsMapReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMapReady(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-full bg-black relative" data-swipe-ignore="true">
      <AnimatePresence>
        {!isMapReady && (
          <motion.div 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0a0a0a]"
          >
            <ContentLoader type="map" />
          </motion.div>
        )}
      </AnimatePresence>

      {isMapReady && (
        <MapContainer 
          center={userLocation || [41.0082, 28.9784]} 
          zoom={12} 
          style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
          zoomControl={false}
        >
          <TileLayer
            url={tileUrl}
            attribution='&copy; CARTO'
          />
          {userLocation && (
            <Marker position={userLocation} icon={userIcon}>
              <Popup className="custom-popup">
                <div className="font-bold text-center">Konumunuz</div>
              </Popup>
            </Marker>
          )}

          <MarkerClusterGroup
            chunkedLoading
            maxClusterRadius={40}
            showCoverageOnHover={false}
            iconCreateFunction={(cluster: any) => {
              return L.divIcon({
                html: `<div class="w-10 h-10 bg-lime-primary/90 text-black font-black flex items-center justify-center rounded-full border-2 border-black shadow-lg" style="background-color: ${accentColor || '#a3e635'}">
                  ${cluster.getChildCount()}
                </div>`,
                className: 'custom-cluster-icon',
                iconSize: L.point(40, 40, true),
              });
            }}
          >
            {filteredCourts.map((court: Court) => (
              <Marker 
                key={court.id} 
                position={[court.lat, court.lng]} 
                icon={customIcon}
              >
                <Popup className="custom-popup" closeButton={false} offset={[0, -10]}>
                  <div className="w-48 bg-bg-secondary rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                    <img src={court.image} alt={court.name} className="w-full h-24 object-cover" />
                    <div className="p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-sm" style={{ color: accentColor, backgroundColor: `${accentColor}1a` }}>
                           {SPORTS_DATA[court.sport]?.emoji} {court.sport}
                        </span>
                      </div>
                      <h4 className="font-black text-white text-xs mb-1 line-clamp-1">{court.name}</h4>
                      <p className="text-[9px] text-white/60 mb-2 truncate flex items-center gap-1">
                        <MapPin size={8} /> {court.location}
                      </p>
                      
                      <div className="flex items-center justify-between text-[10px] mb-3 pb-2 border-b border-white/5">
                        <span className="font-bold text-white"><Star size={10} className="inline text-yellow-500 mr-0.5" />{court.rating}</span>
                        <span className="font-black" style={{ color: accentColor }}>{formatCurrency(court.price)}/saat</span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        <Button 
                          size="xs" 
                          variant="glass" 
                          className="w-full h-7 text-[9px] font-bold tracking-widest text-[var(--accent-color)] hover:bg-[var(--accent-color)] hover:text-black hover:border-[var(--accent-color)] transition-all cut-corner-sm"
                          style={{ '--accent-color': accentColor } as any}
                          onClick={() => {
                            setActiveCourtId(court.id);
                            setCourtModalMode('info');
                          }}
                        >
                          <Users size={10} className="mr-1" />
                          İNCELE
                        </Button>
                        <Button 
                          size="xs" 
                          className="w-full h-7 text-[9px] font-black tracking-widest text-[#0a0a0a] border-none cut-corner-sm bg-[var(--accent-color)] hover:scale-105 transition-transform"
                          style={{ '--accent-color': accentColor } as any}
                          onClick={() => {
                            setActiveCourtId(court.id);
                            setCourtModalMode('book');
                          }}
                        >
                          <Calendar size={10} className="mr-1" />
                          KİRALA
                        </Button>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MarkerClusterGroup>
          {userLocation && <SetViewOnClick coords={userLocation} />}
        </MapContainer>
      )}
    </div>
  );
});

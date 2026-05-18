import React, { useState, useMemo } from 'react';
import { Trophy, MapPin, Calendar, Users, Star, ArrowRight, Expand } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '@/context/AppContext';
import { Badge, Button, Avatar } from '../ui/UI';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import { CreateTournamentOverlay } from './CreateTournamentOverlay';
import { TournamentCalendar } from './TournamentCalendar';
import { TournamentDetailsModal } from './TournamentDetailsModal';

import { useUIStore } from '@/store/useUIStore';

export const Tournaments: React.FC = () => {
  const { tournaments, accentColor, t, activeTournamentId, setActiveTournamentId } = useAppContext();
  const { openProfile } = useUIStore();
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [showCreateOverlay, setShowCreateOverlay] = useState(false);

  const selectedTournament = useMemo(() => 
    tournaments.find(t => t.id === activeTournamentId) || null
  , [tournaments, activeTournamentId]);

  // Custom map icon for tournaments
  const createTournamentIcon = (color: string) => L.divIcon({
    className: 'custom-tournament-icon',
    html: `<div class="w-8 h-8 rounded-full border-4 shadow-xl flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 bg-black transition-transform duration-300 hover:scale-110" style="border-color: ${color}">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
          </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 md:pb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-display font-bold flex items-center gap-3">
            <div className="w-10 h-10 cut-corner flex items-center justify-center text-black" style={{ backgroundColor: accentColor }}>
              <Trophy size={20} />
            </div>
            {t('tournaments')}
          </h1>
          <p className="text-text-primary/60">Bölgenizdeki en rekabetçi turnuvalara katılın ve ödülleri kazanın.</p>
        </div>
        <Button 
          onClick={() => setShowCreateOverlay(true)}
          className="cut-corner font-bold px-6 py-3 shadow-lg hover:brightness-110 transition-all text-black"
          style={{ backgroundColor: accentColor }}
        >
          {t('create')} Turnuva
        </Button>
      </div>

      <CreateTournamentOverlay isOpen={showCreateOverlay} onClose={() => setShowCreateOverlay(false)} />

      <TournamentCalendar tournaments={tournaments} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tournaments.map((tournament) => (
          <motion.div
            key={tournament.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-base group cursor-pointer"
            onClick={() => setActiveTournamentId(tournament.id)}
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={tournament.image} 
                alt={tournament.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="badge-primary !bg-black !text-white border border-white/20 backdrop-blur-md">
                  {tournament.sport}
                </Badge>
                {tournament.status === 'ongoing' && (
                  <Badge className="badge-primary !bg-red-500 animate-pulse">
                    CANLI
                  </Badge>
                )}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-2 text-white/90 text-xs">
                  <MapPin size={12} style={{ color: accentColor }} />
                  {tournament.location}
                </div>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{tournament.name}</h3>
                <p className="text-xs text-text-primary/40">Düzenleyen: {tournament.organizer}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 pb-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-text-primary/40 font-black">Ödül Havuzu</span>
                  <span className="text-sm font-bold" style={{ color: accentColor }}>{tournament.reward}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-text-primary/40 font-black">Katılım</span>
                  <div className="flex items-center gap-1.5">
                    <div className="flex -space-x-2">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="cursor-pointer" onClick={(e) => { e.stopPropagation(); openProfile(tournament.id + '-' + i); }}>
                          <Avatar 
                            src={`https://i.pravatar.cc/100?u=${tournament.id}-${i}`} 
                            size="xs" 
                            className="border-2 border-bg-card" 
                          />
                        </div>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-text-primary/60">
                      {tournament.participants}/{tournament.maxParticipants}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-text-primary/5">
                <div className="flex items-center gap-2 text-text-primary/60">
                  <Calendar size={14} />
                  <span className="text-xs font-medium">{tournament.startDate}</span>
                </div>
                <Button 
                  size="sm" 
                  className="gap-2 cut-corner-sm h-8 text-[10px]"
                  style={{ backgroundColor: accentColor, color: 'black' }}
                >
                  {tournament.status === 'finished' ? 'Sonuçlar' : 'Kayıt Ol'}
                  <ArrowRight size={12} />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Location Centric Map Section */}
      <div className={`card-base p-6 bg-primary/5 border-primary/20 transition-all duration-500 ease-in-out ${isMapExpanded ? 'fixed inset-4 z-50 overflow-hidden !m-0 !bg-bg-card flex flex-col' : ''}`}>
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 cut-corner flex items-center justify-center text-black" style={{ backgroundColor: accentColor }}>
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Konum Merkezli Turnuvalar</h3>
              <p className="text-xs text-text-primary/60">Size en yakın turnuvaları harita üzerinde keşfedin.</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            className="cut-corner-sm text-xs gap-2 flex items-center" 
            onClick={() => setIsMapExpanded(!isMapExpanded)}
          >
            <Expand size={14} />
            {isMapExpanded ? 'Küçült' : 'Haritada Büyüt'}
          </Button>
        </div>
        
        <div className={`transition-all duration-500 ease-in-out rounded-xl overflow-hidden border border-text-primary/10 relative ${isMapExpanded ? 'h-full flex-1' : 'h-[300px]'}`}>
          <MapContainer 
            center={[41.0082, 28.9784]} 
            zoom={10} 
            style={{ height: '100%', width: '100%', zIndex: 1 }}
            zoomControl={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <MarkerClusterGroup
              chunkedLoading
              iconCreateFunction={(cluster: any) => {
                return L.divIcon({
                  html: `<div class="bg-black text-white font-bold w-10 h-10 rounded-full flex items-center justify-center border-2" style="border-color: ${accentColor}">${cluster.getChildCount()}</div>`,
                  className: 'custom-cluster-icon',
                  iconSize: [40, 40]
                });
              }}
            >
              {tournaments.map(tournament => {
                if (!tournament.lat || !tournament.lng) return null;
                return (
                  <Marker 
                    key={tournament.id}
                    position={[tournament.lat, tournament.lng]}
                    icon={createTournamentIcon(accentColor)}
                    eventHandlers={{
                      click: () => {
                        if (!isMapExpanded) {
                           setIsMapExpanded(true);
                        }
                      }
                    }}
                  >
                    <Popup className="custom-popup" closeButton={false}>
                      <div className="p-1 min-w-[200px]" onClick={(e) => e.stopPropagation()}>
                        <div className="h-24 rounded-lg overflow-hidden relative mb-3">
                          <img src={tournament.image} alt={tournament.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                          <Badge className="absolute bottom-2 left-2 !text-[10px] !bg-black uppercase border-white/20">
                            {tournament.sport}
                          </Badge>
                        </div>
                        <h4 className="font-bold text-sm text-white mb-1 leading-tight">{tournament.name}</h4>
                        <p className="text-xs text-white/60 mb-2 truncate">{tournament.location}</p>
                        
                        <div className="flex items-center gap-1 text-[10px] text-white/50 mb-3 font-mono">
                          <Calendar size={10} />
                          {tournament.startDate}
                        </div>
                        
                        <Button 
                          className="w-full h-8 text-[10px] cut-corner-sm text-black" 
                          style={{ backgroundColor: accentColor }}
                          onClick={() => {
                            setActiveTournamentId(tournament.id);
                            setIsMapExpanded(false); // Close map overlay when opening details
                          }}
                        >
                          Detayları Gör
                        </Button>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MarkerClusterGroup>
          </MapContainer>
        </div>
      </div>
      
      <AnimatePresence>
        {isMapExpanded && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            onClick={() => setIsMapExpanded(false)}
          />
        )}
      </AnimatePresence>

      <TournamentDetailsModal 
        tournament={selectedTournament} 
        accentColor={accentColor} 
        onClose={() => setActiveTournamentId(null)} 
      />
    </div>
  );
};

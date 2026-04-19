import React from 'react';
import { Trophy, MapPin, Calendar, Users, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '@/context/AppContext';
import { Badge, Button, Avatar } from '../ui/UI';

export const Tournaments: React.FC = () => {
  const { tournaments, accentColor, t, setActiveTournamentId, showToast } = useAppContext();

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
          onClick={() => showToast('Turnuva oluşturma özelliği yakında eklenecek!')}
          className="cut-corner font-bold px-6 py-3 shadow-lg hover:brightness-110 transition-all text-black"
          style={{ backgroundColor: accentColor }}
        >
          {t('create')} Turnuva
        </Button>
      </div>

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
                        <Avatar 
                          key={i} 
                          src={`https://i.pravatar.cc/100?u=${tournament.id}-${i}`} 
                          size="xs" 
                          className="border-2 border-bg-card" 
                        />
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
                  style={{ backgroundColor: accentColor, color: 'white' }}
                >
                  {tournament.status === 'finished' ? 'Sonuçlar' : 'Kayıt Ol'}
                  <ArrowRight size={12} />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Location Centric Map Section Placeholder */}
      <div className="card-base p-6 bg-primary/5 border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 cut-corner flex items-center justify-center text-white" style={{ backgroundColor: accentColor }}>
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold">Konum Merkezli Turnuvalar</h3>
              <p className="text-xs text-text-primary/60">Size en yakın turnuvaları harita üzerinde keşfedin.</p>
            </div>
          </div>
          <Button variant="outline" className="cut-corner-sm text-xs">Haritada Aç</Button>
        </div>
        <div className="h-48 bg-text-primary/5 rounded-xl border border-text-primary/10 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 opacity-20 grayscale" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80)', backgroundSize: 'cover' }} />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full flex items-center justify-center animate-bounce shadow-2xl" style={{ backgroundColor: accentColor }}>
              <MapPin size={24} className="text-white" />
            </div>
            <span className="text-sm font-bold bg-bg-card/80 px-3 py-1 rounded-full backdrop-blur-md">Yakınınızda 3 Turnuva Var</span>
          </div>
        </div>
      </div>
    </div>
  );
};

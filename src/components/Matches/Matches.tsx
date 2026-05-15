/**
 * PURPOSE:
 * Canlı, yaklaşan ve bitmiş maçların listelendiği "Maç Merkezi" (Match Center) bileşeni.
 * 
 * WHY:
 * Kullanıcıların platformdaki tüm maçları durumlarına (canlı, bitti) ve branşlarına göre
 * filtreleyip takip edebilmelerini sağlar.
 * 
 * HOW:
 * - `matches` verisini `AppContext`'ten alır.
 * - `filter` (durum) ve `selectedSport` (branş) state'leri ile maçları filtreler.
 * - Maçları `MatchCard` bileşenleri ile grid yapısında listeler.
 * - Bir maça tıklandığında `setActiveMatchId` ile maç detaylarını (`MatchDetails`) açar.
 * 
 * CONTEXT:
 * Alt navigasyondan (BottomNav) veya yan menüden (Sidebar) "Maçlar" sekmesine tıklandığında açılır.
 */
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Radio, Calendar, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { SportBranch } from '@/types';
import { SPORTS_DATA } from '@/constants';
import { Button } from '../ui/UI';
import { cn } from '@/lib/utils';
import { MatchDetails } from '../MatchDetails/MatchDetails';

import { useMatchStore } from '@/features/matches/store/useMatchStore';
import { useAuth, useData, useSocial, useSettings } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';

/**
 * PURPOSE:
 * Maçları listeleme ve filtreleme bileşeni.
 */
export const Matches: React.FC = () => {
  const { matches, loading, fetchMatches } = useMatchStore();
  const { accentColor } = useSettings();
  const { sportsData } = useData();
  const { activeMatchId, setActiveMatchId } = useUIStore();
  const [filter, setFilter] = useState<'all' | 'live' | 'upcoming' | 'finished'>('all');
  const [selectedSport, setSelectedSport] = useState<SportBranch | 'All'>('All');
  const shouldReduceMotion = useReducedMotion();
  
  React.useEffect(() => {
    if (matches.length === 0 && !loading) {
      fetchMatches();
    }
  }, [fetchMatches, matches.length, loading]);

  const mockMatches = [
    {
      id: "mock-1",
      status: "live",
      sport: "Football",
      teamA: { name: "Kartallar", score: 2, logo: "🦅" },
      teamB: { name: "Aslanlar", score: 1, logo: "🦁" },
      minute: 75,
      timestamp: "Bugün 18:00",
      channel: "Spor Smart"
    },
    {
      id: "mock-2",
      status: "live",
      sport: "Basketball",
      teamA: { name: "Dev Adamlar", score: 85, logo: "🏀" },
      teamB: { name: "Yıldızlar", score: 82, logo: "⭐" },
      minute: 38,
      timestamp: "Bugün 19:30"
    },
    {
      id: "mock-3",
      status: "upcoming",
      sport: "Tennis",
      teamA: { name: "Djokovic M.", score: 0, logo: "🎾" },
      teamB: { name: "Alcaraz C.", score: 0, logo: "🎾" },
      timestamp: "Yarın 15:00",
      channel: "Eurosport"
    },
    {
      id: "mock-4",
      status: "finished",
      sport: "Volleyball",
      teamA: { name: "File Sultanları", score: 3, logo: "👑" },
      teamB: { name: "Kuzeyin Kızları", score: 1, logo: "❄️" },
      timestamp: "Dün 20:00"
    }
  ];

  const sourceMatches = matches.length > 0 ? matches : mockMatches;
  const selectedMatch = activeMatchId ? sourceMatches.find(m => m.id === activeMatchId) : null;

  const filteredMatches = sourceMatches.filter(m => {
    const statusMatch = filter === 'all' || m.status === filter;
    const sportMatch = selectedSport === 'All' || m.sport === selectedSport;
    return statusMatch && sportMatch;
  });

  if (loading && matches.length === 0) {
    return (
      <div className="w-full py-4 px-4 space-y-8 animate-fade">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-white/5 rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="h-20 bg-white/5 rounded-3xl animate-pulse" />
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-8 w-24 bg-white/5 rounded-full shrink-0 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="h-48 bg-white/5 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-4 px-4 space-y-8 relative">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Live Matches" value="12" icon={Radio} color="text-red-500" />
        <StatCard label="Today" value="45" icon={Calendar} color="" style={{ color: accentColor }} />
        <StatCard label="Active Clubs" value="128" icon={Activity} color="" style={{ color: accentColor }} />
        <StatCard label="Total Played" value="2.4K" icon={CheckCircle2} color="" style={{ color: accentColor }} />
      </div>

      <div className="flex items-center justify-between glass cut-corner p-4">
        <h2 className="font-display text-3xl tracking-wider">MATCH CENTER</h2>
        <div className="flex gap-2">
          {['all', 'live', 'upcoming', 'finished'].map(f => (
            <Button 
              key={f}
              onClick={() => setFilter(f as any)}
              variant="glass"
              size="sm"
              className={cn(
                "px-4 py-1 text-[10px] border transition-all", 
                filter === f ? "bg-text-primary/20" : "border-text-primary/10"
              )}
              style={filter === f ? { borderColor: accentColor } : {}}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      {/* Sport Filter */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2" data-swipe-ignore="true">
        <Button 
          variant={selectedSport === 'All' ? 'primary' : 'secondary'}
          size="xs"
          onClick={() => setSelectedSport('All')}
          className="shrink-0 px-4"
        >
          Tümü
        </Button>
        {sportsData.filter(s => sourceMatches.some(m => m.sport === s.id)).map(sport => (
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

      <div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)'
        }}
      >
        {filteredMatches.map(match => (
          <motion.div
            key={match.id}
            initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, type: "spring", bounce: 0.2 }}
          >
            <MatchCard match={match} onClick={() => setActiveMatchId(match.id)} />
          </motion.div>
        ))}
      </div>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedMatch && (
            <MatchDetails match={selectedMatch as any} onClose={() => setActiveMatchId(null)} />
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; icon: any; color?: string; style?: React.CSSProperties }> = ({ label, value, icon: Icon, color, style }) => (
  <div className="logo-style-card flex flex-col items-center justify-center text-center">
    <Icon size={20} className={cn('mb-2', color)} style={style} />
    <div className="text-xl font-display">{value}</div>
    <div className="text-[10px] text-text-primary/40 uppercase tracking-widest">{label}</div>
  </div>
);

/**
 * PURPOSE:
 * Maç listesinde her bir maçı temsil eden kart bileşeni.
 * 
 * WHY:
 * Maçın durumunu (canlı, bitti), takımları, skoru ve yayın kanalını özet bir şekilde
 * göstermek için kullanılır.
 * 
 * HOW:
 * - `match` verisini prop olarak alır.
 * - Maçın durumuna göre (live) kırmızı bir gösterge (pulse) ekler.
 * - Tıklandığında maç detaylarını açmak için `onClick` prop'unu tetikler.
 */
const MatchCard: React.FC<{ match: any; onClick: () => void }> = ({ match, onClick }) => (
  <div className="logo-style-card !p-0 overflow-hidden hover:bg-text-primary/5 transition-colors cursor-pointer group relative" onClick={onClick}>
    <div className="absolute inset-0 z-0">
      <img 
        src={match.image || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'} 
        className="w-full h-full object-cover opacity-10 blur-[2px] group-hover:scale-110 transition-transform duration-700"
        alt="background"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-primary/40 to-bg-primary" />
    </div>
    <div className="relative z-10 h-32 overflow-hidden">
      <img 
        src={match.image || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        alt="match"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
      <div className="absolute top-3 left-3 flex items-center gap-2">
        <div className={cn('w-2 h-2 rounded-full', match.status === 'live' ? 'bg-red-500 live-pulse' : 'bg-text-primary/20')} />
        <span className={cn('text-[10px] font-bold uppercase tracking-widest', match.status === 'live' ? 'text-red-500' : 'text-text-primary/40')}>
          {match.status === 'live' ? `Live ${match.minute}'` : match.status}
        </span>
      </div>
      <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
        <span className="text-[10px] text-text-primary/60 font-bold uppercase tracking-widest">{match.sport}</span>
        {match.channel && (
          <div className="px-2 py-0.5 bg-text-primary/10 backdrop-blur-md rounded text-[8px] font-bold uppercase tracking-widest border border-text-primary/10">
            {match.channel}
          </div>
        )}
      </div>
    </div>

    <div className="p-4 flex items-center justify-between">
      <div className="flex flex-col items-center gap-1 w-24">
        <div className="text-2xl">{match.teamA.logo}</div>
        <span className="text-[10px] font-bold text-center truncate w-full">{match.teamA.name}</span>
      </div>

      <div className="flex flex-col items-center">
        <div className="text-3xl font-display tracking-tighter">
          {match.teamA.score} - {match.teamB.score}
        </div>
        <div className="text-[8px] text-text-primary/40 uppercase tracking-widest mt-1">{match.timestamp}</div>
      </div>

      <div className="flex flex-col items-center gap-1 w-24">
        <div className="text-2xl">{match.teamB.logo}</div>
        <span className="text-[10px] font-bold text-center truncate w-full">{match.teamB.name}</span>
      </div>
    </div>
  </div>
);

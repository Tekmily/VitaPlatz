
import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Users, Zap, X, Star, Calendar, Radio } from 'lucide-react';
import { Card, Button } from '../ui/UI';
import { cn } from '@/lib/utils';

interface SportsHubDropdownProps {
  onClose: () => void;
}

const MOCK_DATA = {
  leagues: [
    { 
      id: 'sl', 
      name: 'Süper Lig', 
      live: true, 
      logo: '⚽',
      status: 'GS 1 - 0 FB | 75\'',
      highlights: ['https://picsum.photos/seed/sl_highlight1/100/60', 'https://picsum.photos/seed/sl_highlight2/100/60']
    },
    { 
      id: 'nba', 
      name: 'NBA', 
      live: false, 
      logo: '🏀',
      status: 'Lakers 112 - 105 Suns',
      highlights: ['https://picsum.photos/seed/nba_highlight1/100/60']
    },
  ],
  teams: [
    { id: 'gs', name: 'Galatasaray', form: 'W W W D W', logo: '🦁', nextMatch: 'vs BJK - Yarin' },
    { id: 'lakers', name: 'Lakers', form: 'W L W L W', logo: '🏀', nextMatch: 'vs GSW - Cuma' },
  ],
  sports: [
    { name: 'Futbol', icon: '⚽' },
    { name: 'Basketbol', icon: '🏀' },
    { name: 'Tenis', icon: '🎾' },
    { name: 'MMA', icon: '🥊' }
  ]
};

const LeagueCard = ({ league }: any) => (
  <div className="bg-bg-secondary p-3 rounded-lg border border-text-primary/5 cursor-pointer hover:border-[var(--accent-color)] transition-all flex flex-col gap-2">
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-2">
        <div className="text-xl">{league.logo}</div>
        <span className="font-bold text-sm">{league.name}</span>
      </div>
      {league.live && <Radio size={12} className="text-red-500 animate-pulse" />}
    </div>
    <span className="text-[10px] text-text-primary/60 truncate">{league.status}</span>
    {league.highlights.length > 0 && (
      <div className="flex gap-1 mt-1">
        {league.highlights.map((h: string, i: number) => (
          <img key={i} src={h} alt="Highlight" className="w-10 h-6 rounded object-cover" referrerPolicy="no-referrer" />
        ))}
      </div>
    )}
  </div>
);

const TeamCard = ({ team }: any) => (
  <div className="flex flex-col gap-2 p-3 bg-bg-secondary rounded-lg border border-text-primary/5 hover:border-[var(--accent-color)] transition-all cursor-pointer">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="text-lg">{team.logo}</div>
        <div>
          <span className="font-bold text-sm block">{team.name}</span>
          <span className="text-[10px] text-text-primary/50">{team.nextMatch}</span>
        </div>
      </div>
      <span className="text-[10px] bg-bg-primary px-2 py-1 rounded font-mono font-bold border border-text-primary/10">{team.form}</span>
    </div>
  </div>
);

export const SportsHubDropdown: React.FC<SportsHubDropdownProps> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute top-16 right-4 sm:right-auto sm:left-20 w-[90vw] sm:w-[400px] z-[100]"
    >
      <Card className="bg-bg-primary/95 backdrop-blur-2xl border border-text-primary/10 shadow-2xl p-4">
        <div className="flex items-center justify-between mb-4 border-b border-text-primary/10 pb-4">
          <h2 className="text-lg font-black text-text-primary flex items-center gap-2">
            <Trophy className="text-[var(--accent-color)]" /> Spor Merkezi
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X size={18} />
          </Button>
        </div>

        <div className="space-y-6 overflow-y-auto max-h-[70vh] no-scrollbar">
          {/* Leagues */}
          <section>
            <h3 className="text-[10px] font-bold text-text-primary/50 uppercase tracking-widest mb-3 flex items-center gap-1">
              <Star size={12} /> Takip Edilen Ligler
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {MOCK_DATA.leagues.map(l => <LeagueCard key={l.id} league={l} />)}
            </div>
          </section>

          {/* Teams */}
          <section>
            <h3 className="text-[10px] font-bold text-text-primary/50 uppercase tracking-widest mb-3 flex items-center gap-1">
              <Users size={12} /> Favori Takımlar
            </h3>
            <div className="space-y-2">
              {MOCK_DATA.teams.map(t => <TeamCard key={t.id} team={t} />)}
            </div>
          </section>

          {/* Sports */}
          <section>
            <h3 className="text-[10px] font-bold text-text-primary/50 uppercase tracking-widest mb-3 flex items-center gap-1">
              <Zap size={12} /> Spor Branşları
            </h3>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {MOCK_DATA.sports.map(s => (
                <button key={s.name} className="flex items-center gap-2 px-4 py-1.5 bg-bg-secondary rounded-full text-xs font-bold hover:bg-[var(--accent-color)] hover:text-white transition-colors whitespace-nowrap border border-text-primary/5">
                  <span>{s.icon}</span>
                  {s.name}
                </button>
              ))}
            </div>
          </section>
        </div>
      </Card>
    </motion.div>
  );
};

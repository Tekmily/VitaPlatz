import React from 'react';
import { Card } from '../ui/UI';
import { Radio, Star, Users, Zap } from 'lucide-react';

const MOCK_DATA = {
  leagues: [
    { 
      id: 'sl', 
      name: 'Süper Lig', 
      live: true, 
      logo: '⚽',
      status: 'GS 1 - 0 FB | 75\''
    },
    { 
      id: 'nba', 
      name: 'NBA', 
      live: false, 
      logo: '🏀',
      status: 'Lakers 112 - 105 Suns'
    },
  ],
  teams: [
    { id: 'gs', name: 'Galatasaray', form: 'W W W D W', logo: '🦁' },
    { id: 'lakers', name: 'Lakers', form: 'W L W L W', logo: '🏀' },
  ],
  sports: [
    { name: 'Futbol', icon: '⚽' },
    { name: 'Basketbol', icon: '🏀' }
  ]
};

export const SportsCenterPage: React.FC = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-black text-text-primary">Spor Merkezi</h1>
      
      {/* Leagues - Card Grid */}
      <section>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary"><Star size={20} className="text-[var(--accent-color)]"/> Takip Edilen Ligler</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_DATA.leagues.map(l => (
            <Card key={l.id} className="p-4 bg-bg-secondary border-border-primary/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{l.logo}</span>
                <div>
                  <h3 className="font-bold">{l.name}</h3>
                  <p className="text-sm text-text-primary/60">{l.status}</p>
                </div>
              </div>
              {l.live && <Radio size={16} className="text-red-500 animate-pulse" />}
            </Card>
          ))}
        </div>
      </section>

      {/* Teams - Card Grid */}
      <section>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary"><Users size={20} className="text-[var(--accent-color)]"/> Favori Takımlar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_DATA.teams.map(t => (
            <Card key={t.id} className="p-4 bg-bg-secondary border-border-primary/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{t.logo}</span>
                <h3 className="font-bold">{t.name}</h3>
              </div>
              <span className="text-xs font-mono bg-bg-primary px-3 py-1 rounded shadow-inner">{t.form}</span>
            </Card>
          ))}
        </div>
      </section>

      {/* Sports Categories */}
      <section>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary"><Zap size={20} className="text-[var(--accent-color)]"/> Spor Akışı</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {MOCK_DATA.sports.map(s => (
            <Card key={s.name} className="p-4 bg-bg-secondary border-border-primary/10 text-center hover:border-[var(--accent-color)] cursor-pointer transition-colors">
              <span className="text-3xl block mb-2">{s.icon}</span>
              <span className="font-bold">{s.name}</span>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

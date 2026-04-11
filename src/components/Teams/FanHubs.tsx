import React from 'react';
import { Users, MessageSquare, Trophy } from 'lucide-react';
import { Button } from '../ui/UI';
import { RecommendedTeammates } from './RecommendedTeammates';

export const FanHubs: React.FC = () => {
  const hubs = [
    { name: 'NeonPitch Fanları', members: '12.4K', active: true },
    { name: 'Basketbol Tutkunları', members: '8.2K', active: false },
    { name: 'Tenis Severler', members: '3.1K', active: false },
    { name: 'Voleybol Ateşi', members: '5.6K', active: false },
  ];

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-display tracking-wide">Fan Hubları</h2>
      <div className="grid gap-4">
        {hubs.map((hub, idx) => (
          <div key={idx} className="central-card !p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lime-primary/10 rounded-2xl flex items-center justify-center text-lime-primary">
                <Users size={24} />
              </div>
              <div>
                <h3 className="font-bold">{hub.name}</h3>
                <p className="text-xs text-text-primary/40">{hub.members} Üye</p>
              </div>
            </div>
            <Button variant={hub.active ? 'primary' : 'outline'} size="sm">
              {hub.active ? 'Katıldın' : 'Katıl'}
            </Button>
          </div>
        ))}
      </div>
      
      <div className="mt-8">
        <h2 className="text-xl font-display tracking-wide mb-4">Senin İçin Önerilen Takım Arkadaşları</h2>
        <RecommendedTeammates />
      </div>
    </div>
  );
};

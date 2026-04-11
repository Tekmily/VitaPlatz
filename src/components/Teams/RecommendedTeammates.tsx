import React from 'react';
import { Brain, UserPlus } from 'lucide-react';
import { Button, Avatar } from '../ui/UI';

export const RecommendedTeammates: React.FC = () => {
  const teammates = [
    { name: 'Ahmet Y.', role: 'Savunma', match: '95%' },
    { name: 'Mehmet K.', role: 'Orta Saha', match: '90%' },
  ];
  return (
    <div className="central-card !p-4 space-y-3">
      <h3 className="font-bold text-sm flex items-center gap-2"><Brain size={16} className="text-lime-primary"/> AI Önerisi</h3>
      {teammates.map(t => (
        <div key={t.name} className="flex items-center justify-between">
          <div className="flex items-center gap-2"><Avatar src="https://i.pravatar.cc/150?u=1" size="sm" /> <span>{t.name}</span></div>
          <Button variant="outline" size="sm">{t.match}</Button>
        </div>
      ))}
    </div>
  );
};

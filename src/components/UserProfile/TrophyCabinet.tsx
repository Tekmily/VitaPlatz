import React from 'react';
import { Trophy } from 'lucide-react';

export const TrophyCabinet: React.FC = () => {
  const trophies = ['🏆', '🥇', '⚽', '🔥'];
  return (
    <div className="central-card !p-4">
      <h3 className="font-bold mb-2 flex items-center gap-2"><Trophy size={16}/> Kupa Dolabı</h3>
      <div className="flex gap-2">{trophies.map((t, i) => <span key={i} className="text-2xl">{t}</span>)}</div>
    </div>
  );
};

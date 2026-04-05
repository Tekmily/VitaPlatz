import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, ChevronRight } from 'lucide-react';
import { DEMO_USERS } from '@/types';
import { Avatar } from './UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

export const Leaderboard: React.FC = () => {
  const { showToast, setActiveProfileUserId } = useAppContext();
  const [filter, setFilter] = useState<'xp' | 'wins' | 'streak'>('xp');
  const sortedUsers = [...DEMO_USERS].sort((a, b) => b.xp - a.xp);
  const top3 = sortedUsers.slice(0, 3);
  const rest = sortedUsers.slice(3);

  return (
    <div className="max-w-2xl mx-auto py-4 px-4 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl tracking-wider">LEADERBOARD</h2>
        <div className="flex gap-2">
          <button 
            className={cn("px-3 py-1 glass rounded-full text-[10px] font-bold", filter === 'xp' ? "bg-lime-primary text-black" : "text-text-primary/40")}
            onClick={() => setFilter('xp')}
          >XP</button>
          <button 
            className={cn("px-3 py-1 glass rounded-full text-[10px] font-bold text-text-primary/40", filter === 'wins' ? "bg-lime-primary text-black" : "text-text-primary/40")}
            onClick={() => { setFilter('wins'); showToast('Wins filtresi yakında!'); }}
          >WINS</button>
          <button 
            className={cn("px-3 py-1 glass rounded-full text-[10px] font-bold text-text-primary/40", filter === 'streak' ? "bg-lime-primary text-black" : "text-text-primary/40")}
            onClick={() => { setFilter('streak'); showToast('Streak filtresi yakında!'); }}
          >STREAK</button>
        </div>
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-4 pt-12 pb-4">
        {/* 2nd */}
        <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={() => setActiveProfileUserId(top3[1].id)}>
          <div className="relative group-hover:-translate-y-2 transition-transform">
            <Avatar src={top3[1].avatar} size="lg" className="border-2 border-gray-400" />
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-2xl">🥈</div>
          </div>
          <div className="w-20 h-24 bg-gradient-to-t from-gray-400/20 to-gray-400/40 cut-corner flex flex-col items-center justify-center">
            <span className="text-xs font-bold">2nd</span>
            <span className="text-[10px] text-text-primary/60">{top3[1].xp} XP</span>
          </div>
        </div>

        {/* 1st */}
        <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={() => setActiveProfileUserId(top3[0].id)}>
          <div className="relative group-hover:-translate-y-2 transition-transform">
            <Avatar src={top3[0].avatar} size="xl" className="border-2 border-lime-primary" />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-3xl">👑</div>
          </div>
          <div className="w-24 h-32 bg-gradient-to-t from-lime-primary/20 to-lime-primary/40 cut-corner flex flex-col items-center justify-center">
            <span className="text-sm font-bold text-lime-primary">1st</span>
            <span className="text-xs font-bold">{top3[0].xp} XP</span>
          </div>
        </div>

        {/* 3rd */}
        <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={() => setActiveProfileUserId(top3[2].id)}>
          <div className="relative group-hover:-translate-y-2 transition-transform">
            <Avatar src={top3[2].avatar} size="lg" className="border-2 border-amber-700" />
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-2xl">🥉</div>
          </div>
          <div className="w-20 h-20 bg-gradient-to-t from-amber-700/20 to-amber-700/40 cut-corner flex flex-col items-center justify-center">
            <span className="text-xs font-bold">3rd</span>
            <span className="text-[10px] text-text-primary/60">{top3[2].xp} XP</span>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-2">
        {rest.map((user, i) => (
          <div key={user.id} className="flex items-center justify-between p-4 glass rounded-xl group hover:bg-text-primary/5 transition-colors cursor-pointer" onClick={() => setActiveProfileUserId(user.id)}>
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono font-bold text-text-primary/20 w-4">{i + 4}</span>
              <Avatar src={user.avatar} size="md" />
              <div>
                <div className="text-sm font-bold">{user.name}</div>
                <div className="text-[10px] text-text-primary/40 uppercase tracking-widest">{user.branch} • {user.level}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-mono font-bold text-lime-primary">{user.xp}</div>
                <div className="text-[8px] text-text-primary/40 uppercase tracking-widest">XP POINTS</div>
              </div>
              <ChevronRight size={16} className="text-text-primary/20 group-hover:text-text-primary transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

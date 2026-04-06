import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, ChevronRight } from 'lucide-react';
import { DEMO_USERS } from '@/types';
import { Avatar, Button } from './UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

export const Leaderboard: React.FC = () => {
  const { showToast, setActiveProfileUserId, accentColor } = useAppContext();
  const [filter, setFilter] = useState<'xp' | 'wins' | 'streak'>('xp');
  const sortedUsers = [...DEMO_USERS].sort((a, b) => b.xp - a.xp);
  const top3 = sortedUsers.slice(0, 3);
  const rest = sortedUsers.slice(3);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-12 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-black text-4xl tracking-tighter uppercase italic">Sıralama</h2>
          <p className="text-xs text-text-primary/40 font-bold uppercase tracking-[0.3em] mt-1">En İyi Oyuncular • Haftalık</p>
        </div>
        
        <div className="flex p-1 bg-text-primary/5 rounded-2xl border border-text-primary/5">
          {(['xp', 'wins', 'streak'] as const).map(f => (
            <Button
              key={f}
              onClick={() => {
                if (f !== 'xp') showToast(`${f} filtresi yakında!`);
                else setFilter(f);
              }}
              variant={filter === f ? 'primary' : 'ghost'}
              size="sm"
              className={cn(
                "px-6 py-2.5 text-[10px] rounded-xl transition-all",
                filter === f ? "shadow-lg shadow-lime-primary/20" : "text-text-primary/40 hover:text-text-primary"
              )}
            >
              {f === 'xp' ? 'XP PUANI' : f === 'wins' ? 'GALİBİYET' : 'SERİ'}
            </Button>
          ))}
        </div>
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-4 sm:gap-8 pt-16 pb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-lime-primary/5 to-transparent blur-3xl -z-10" />
        
        {/* 2nd */}
        <div className="flex flex-col items-center gap-4 cursor-pointer group" onClick={() => setActiveProfileUserId(top3[1].id)}>
          <div className="relative">
            <div className="absolute inset-0 bg-gray-400/20 blur-2xl rounded-full group-hover:bg-gray-400/40 transition-all" />
            <Avatar src={top3[1].avatar} size="lg" className="border-4 border-gray-400/30 relative z-10" />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-3xl drop-shadow-lg">🥈</div>
          </div>
          <div className="w-24 h-32 bg-text-primary/5 backdrop-blur-xl border border-text-primary/10 rounded-t-3xl flex flex-col items-center justify-center shadow-2xl group-hover:bg-text-primary/10 transition-all">
            <span className="text-xs font-black text-text-primary/40 uppercase">2. SIRA</span>
            <span className="text-sm font-black mt-1 truncate max-w-[80px]">{top3[1].name}</span>
            <span className="text-[10px] text-lime-primary font-bold mt-2">{top3[1].xp} XP</span>
          </div>
        </div>

        {/* 1st */}
        <div className="flex flex-col items-center gap-4 cursor-pointer group scale-110 -translate-y-4" onClick={() => setActiveProfileUserId(top3[0].id)}>
          <div className="relative">
            <div className="absolute inset-0 bg-lime-primary/20 blur-3xl rounded-full group-hover:bg-lime-primary/40 transition-all" />
            <Avatar src={top3[0].avatar} size="xl" className="border-4 border-lime-primary relative z-10 shadow-[0_0_30px_rgba(163,230,53,0.3)]" />
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-5xl drop-shadow-2xl animate-bounce-slow">👑</div>
          </div>
          <div className="w-32 h-44 bg-lime-primary/10 backdrop-blur-2xl border border-lime-primary/30 rounded-t-[2.5rem] flex flex-col items-center justify-center shadow-2xl group-hover:bg-lime-primary/20 transition-all">
            <span className="text-xs font-black text-lime-primary uppercase tracking-widest">ŞAMPİYON</span>
            <span className="text-lg font-black mt-1 truncate max-w-[100px]">{top3[0].name}</span>
            <span className="text-xs font-black text-text-primary mt-2">{top3[0].xp} XP</span>
          </div>
        </div>

        {/* 3rd */}
        <div className="flex flex-col items-center gap-4 cursor-pointer group" onClick={() => setActiveProfileUserId(top3[2].id)}>
          <div className="relative">
            <div className="absolute inset-0 bg-amber-700/20 blur-2xl rounded-full group-hover:bg-amber-700/40 transition-all" />
            <Avatar src={top3[2].avatar} size="lg" className="border-4 border-amber-700/30 relative z-10" />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-3xl drop-shadow-lg">🥉</div>
          </div>
          <div className="w-24 h-28 bg-text-primary/5 backdrop-blur-xl border border-text-primary/10 rounded-t-3xl flex flex-col items-center justify-center shadow-2xl group-hover:bg-text-primary/10 transition-all">
            <span className="text-xs font-black text-text-primary/40 uppercase">3. SIRA</span>
            <span className="text-sm font-black mt-1 truncate max-w-[80px]">{top3[2].name}</span>
            <span className="text-[10px] text-lime-primary font-bold mt-2">{top3[2].xp} XP</span>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {rest.map((user, i) => (
          <motion.div 
            key={user.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between p-5 bg-text-primary/5 border border-text-primary/5 rounded-3xl group hover:bg-text-primary/10 transition-all cursor-pointer relative overflow-hidden" 
            onClick={() => setActiveProfileUserId(user.id)}
          >
            <div className="flex items-center gap-6">
              <span className="text-sm font-black text-text-primary/20 w-6 italic">#{i + 4}</span>
              <div className="relative">
                <Avatar src={user.avatar} size="md" className="border-2 border-text-primary/5 group-hover:border-lime-primary transition-colors" />
                {user.isLive && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-bg-primary animate-pulse" />}
              </div>
              <div>
                <div className="text-sm font-black group-hover:text-lime-primary transition-colors">{user.name}</div>
                <div className="text-[10px] text-text-primary/40 font-bold uppercase tracking-widest mt-0.5">{user.branch} • {user.level}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-xl font-black tracking-tighter text-lime-primary">{user.xp}</div>
                <div className="text-[8px] text-text-primary/20 font-black uppercase tracking-widest">XP PUANI</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-text-primary/5 flex items-center justify-center text-text-primary/20 group-hover:text-lime-primary group-hover:bg-lime-primary/10 transition-all">
                <ChevronRight size={20} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

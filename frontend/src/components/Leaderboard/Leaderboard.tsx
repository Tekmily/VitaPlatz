/**
 * PURPOSE:
 * Kullanıcıların XP puanlarına göre sıralandığı liderlik tablosu (Leaderboard) bileşeni.
 * 
 * WHY:
 * Rekabeti teşvik etmek ve en aktif/başarılı kullanıcıları ödüllendirmek için bir sıralama sunar.
 * 
 * HOW:
 * - `DEMO_USERS` verisini XP puanına göre büyükten küçüğe sıralar.
 * - İlk 3 kullanıcıyı görsel olarak belirgin bir "Podyum" (Podium) alanında gösterir.
 * - Geri kalan kullanıcıları alt kısımda bir liste/grid halinde sıralar.
 * - Kullanıcılara tıklandığında `setActiveProfileUserId` ile profillerini açar.
 * 
 * CONTEXT:
 * Alt navigasyondan (BottomNav) veya yan menüden (Sidebar) "Sıralama" sekmesine tıklandığında açılır.
 */
import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Trophy, ChevronRight, MapPin } from 'lucide-react';
import { Avatar, Button, Badge } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

/**
 * PURPOSE:
 * Liderlik tablosu bileşeni.
 */
export const Leaderboard: React.FC = () => {
  const { showToast, setActiveProfileUserId, accentColor, tournaments, users, clubs } = useAppContext();
  const [filter, setFilter] = useState<'xp' | 'wins' | 'streak' | 'tournaments'>('xp');
  const shouldReduceMotion = useReducedMotion();
  const sortedUsers = [...users].sort((a, b) => b.xp - a.xp);
  const top3 = sortedUsers.slice(0, 3);
  const rest = sortedUsers.slice(3);

  // Allow empty states
  const TopPlayer = ({ player, rank, color, emoji }: { player?: any; rank: string; color: string; emoji: string }) => {
    if (!player) return (
      <div className="flex flex-col items-center gap-4 group scale-110 opacity-50">
        <div className="w-24 h-24 rounded-full border-2 border-dashed border-text-primary/20 flex items-center justify-center">?</div>
        <div className="w-32 h-32 central-card flex flex-col items-center justify-center px-2">
          <span className="span-accent mb-1" style={{ color }}>{rank}</span>
          <span className="text-sm font-black mt-1 text-text-primary/40">-</span>
        </div>
      </div>
    );
    return (
      <div className={`flex flex-col items-center gap-4 cursor-pointer group ${rank === 'ŞAMPİYON' ? 'scale-110 -translate-y-4' : ''}`} onClick={() => setActiveProfileUserId(player.id)}>
        <div className="relative">
          <div className={`absolute inset-0 blur-3xl rounded-full group-hover:bg-opacity-40 transition-all opacity-20`} style={{ backgroundColor: color }} />
          <Avatar src={player.avatar} size={rank === 'ŞAMPİYON' ? 'xl' : 'lg'} className={`relative z-10 ${rank === 'ŞAMPİYON' ? 'shadow-2xl' : ''}`} style={rank === 'ŞAMPİYON' ? { boxShadow: `0 0 30px ${color}4d` } as any : {}} />
          <div className={`absolute ${rank === 'ŞAMPİYON' ? '-top-10 text-5xl animate-bounce-slow' : '-top-8 text-3xl'} left-1/2 -translate-x-1/2 drop-shadow-2xl`}>{emoji}</div>
        </div>
        <div className={`w-${rank === 'ŞAMPİYON' ? '40 h-48' : '32 h-36'} central-card flex flex-col items-center justify-center transition-all px-2`} style={rank === 'ŞAMPİYON' ? { backgroundColor: `${color}1a` } : {}}>
          <span className={`span-accent mb-1 text-[10px]`} style={{ color }}>{rank}</span>
          <span className="text-lg font-black mt-1 truncate w-full text-center">{player.name}</span>
          <span className="text-xs font-black text-text-primary mt-2">{player.xp} XP</span>
        </div>
      </div>
    );
  };


  return (
    <div className="w-full px-4 md:px-8 py-8 space-y-12 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-black text-4xl tracking-tighter uppercase italic">Sıralama</h2>
          <p className="text-xs text-text-primary/40 font-bold uppercase tracking-[0.3em] mt-1">En İyi Oyuncular & Takımlar • Haftalık</p>
        </div>
        
        <div className="flex p-1 bg-text-primary/5 rounded-2xl border border-text-primary/5 overflow-x-auto no-scrollbar max-w-full">
          {(['xp', 'wins', 'tournaments'] as const).map(f => (
            <Button
              key={f}
              onClick={() => {
                if (f === 'wins') showToast(`${f} filtresi yakında!`);
                else setFilter(f);
              }}
              variant={filter === f ? 'primary' : 'ghost'}
              size="sm"
              className={cn(
                "px-6 py-2.5 text-[10px] rounded-xl transition-all whitespace-nowrap",
                filter === f ? "shadow-lg" : "text-text-primary/40 hover:text-text-primary"
              )}
              style={filter === f ? { boxShadow: `0 10px 20px ${accentColor}33` } : {}}
            >
              {f === 'xp' ? 'XP PUANI' : f === 'wins' ? 'GALİBİYET' : 'TURNUVALAR'}
            </Button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {filter === 'tournaments' ? (
          <motion.div
            key="tournament-rankings"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-12"
          >
            {tournaments.map((tournament) => (
              <div key={tournament.id} className="space-y-6">
                <div className="flex items-center justify-between border-b border-text-primary/10 pb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 cut-corner flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: accentColor }}>
                      <Trophy size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{tournament.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-text-primary/40">
                        <MapPin size={12} />
                        {tournament.location}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px]">{tournament.status === 'finished' ? 'Tamamlandı' : 'Devam Ediyor'}</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tournament.ranking?.map((rank, i) => {
                    const team = clubs.find(c => c.id === rank.teamId);
                    return (
                      <div 
                        key={rank.teamId}
                        className="flex items-center gap-4 p-4 central-card group hover:bg-text-primary/10 transition-all border border-text-primary/5"
                      >
                        <div className="text-2xl font-black italic opacity-20 w-8">#{rank.rank}</div>
                        <div className="w-12 h-12 cut-corner-sm bg-text-primary/5 flex items-center justify-center text-2xl">
                          {team?.logo || '🛡️'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold truncate">{team?.name || 'Bilinmeyen Takım'}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-[10px] font-bold text-text-primary/40">PG: {rank.matchesPlayed}</span>
                            <span className="text-[10px] font-bold text-green-500">G: {rank.wins}</span>
                            <span className="text-[10px] font-bold" style={{ color: accentColor }}>{rank.points} Puan</span>
                          </div>
                        </div>
                        {i === 0 && <span className="text-2xl">👑</span>}
                      </div>
                    );
                  })}
                  {!tournament.ranking && (
                    <div className="col-span-full py-12 text-center text-text-primary/40 italic">
                      Bu turnuva henüz başlamadı. Sıralama yakında burada olacak.
                    </div>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="xp-rankings"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-12"
          >
            {/* Podium */}
            <div className="flex items-end justify-center gap-4 sm:gap-8 pt-16 pb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-lime-primary/5 to-transparent blur-3xl -z-10" />
              
              {/* 2nd */}
              <TopPlayer player={top3[1]} rank="2. SIRA" color="#9CA3AF" emoji="🥈" />

              {/* 1st */}
              <TopPlayer player={top3[0]} rank="ŞAMPİYON" color={accentColor} emoji="👑" />

              {/* 3rd */}
              <TopPlayer player={top3[2]} rank="3. SIRA" color="#B45309" emoji="🥉" />
            </div>

            {/* List */}
            <div 
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
              style={{
                maskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)'
              }}
            >
              {rest.map((user, i) => (
                <motion.div 
                  key={user.id}
                  initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.5, type: "spring", bounce: 0.2 }}
                  className="flex flex-col items-center justify-center p-6 central-card group hover:bg-text-primary/10 transition-all cursor-pointer relative overflow-hidden text-center gap-4" 
                  onClick={() => setActiveProfileUserId(user.id)}
                >
                  <div className="absolute top-3 left-3 text-sm font-black text-text-primary/20 italic">#{i + 4}</div>
                  
                  <div className="relative mt-2">
                    <Avatar src={user.avatar} size="lg" className="transition-colors" />
                    {user.isLive && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-bg-primary animate-pulse" />}
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-black truncate w-full">{user.name}</span>
                    <span className="text-[10px] font-bold mt-1" style={{ color: accentColor }}>{user.xp} XP</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

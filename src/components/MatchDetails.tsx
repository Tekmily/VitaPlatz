import React from 'react';
import { motion } from 'motion/react';
import { X, Clock, MapPin, Users, Activity, Trophy, Share2, Bell, Star, ChevronRight, PlayCircle } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Match } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from './ui/UI';

interface MatchDetailsProps {
  match: Match;
  onClose: () => void;
}

export const MatchDetails: React.FC<MatchDetailsProps> = ({ match, onClose }) => {
  const { showToast } = useAppContext();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-[100] flex items-end sm:items-center justify-center sm:p-4 backdrop-blur-md"
    >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="bg-black/60 backdrop-blur-3xl border-t sm:border border-white/10 sm:rounded-[2.5rem] rounded-t-[2.5rem] w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] shadow-2xl"
        >
          {/* Handle for mobile */}
          <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
            <div className="w-12 h-1 bg-text-primary/10 rounded-full" />
          </div>

          {/* Header with Actions */}
          <div className="p-5 sm:p-6 border-b border-text-primary/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-lime-primary/10 rounded-xl flex items-center justify-center border border-lime-primary/20">
                <Trophy size={18} className="text-lime-primary" />
              </div>
              <div>
                <h2 className="text-base font-black tracking-tight uppercase italic">Maç Detayları</h2>
                <p className="text-[10px] text-text-primary/40 uppercase tracking-[0.2em] font-bold">{match.sport} • {match.status === 'live' ? 'CANLI' : 'YAKINDA'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={onClose} className="w-8 h-8 bg-text-primary/5 hover:bg-text-primary/10 rounded-lg flex items-center justify-center transition-all">
                <X size={16} />
              </button>
            </div>
          </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {/* Hero Scoreboard */}
          <div className="relative p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-primary/10 via-transparent to-blue-500/10 opacity-50" />
            
            <div className="relative flex items-center justify-between gap-4">
              {/* Team A */}
              <div className="flex flex-col items-center gap-4 w-1/3 group cursor-pointer">
                <div className="relative">
                  <div className="absolute inset-0 bg-lime-primary/20 blur-2xl rounded-full group-hover:bg-lime-primary/40 transition-all" />
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center text-4xl sm:text-5xl border border-white/10 shadow-xl transform group-hover:scale-110 transition-all">
                    {match.teamA.logo}
                  </div>
                </div>
                <span className="font-bold text-center text-sm sm:text-base tracking-tight">{match.teamA.name}</span>
              </div>

              {/* Score & Time */}
              <div className="flex flex-col items-center justify-center w-1/3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-5xl sm:text-6xl font-display font-black tracking-tighter text-text-primary drop-shadow-2xl">
                    {match.teamA.score}
                  </div>
                  <div className="text-2xl font-bold text-text-primary/20">-</div>
                  <div className="text-5xl sm:text-6xl font-display font-black tracking-tighter text-text-primary drop-shadow-2xl">
                    {match.teamB.score}
                  </div>
                </div>
                
                {match.status === 'live' ? (
                  <div className="px-4 py-1.5 bg-red-500/20 border border-red-500/30 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                    <span className="text-xs font-black text-red-500 tracking-widest">{match.minute}'</span>
                  </div>
                ) : (
                  <div className="px-4 py-1.5 bg-text-primary/5 border border-text-primary/10 rounded-full">
                    <span className="text-xs font-bold text-text-primary/60 tracking-widest">{match.timestamp}</span>
                  </div>
                )}
              </div>

              {/* Team B */}
              <div className="flex flex-col items-center gap-4 w-1/3 group cursor-pointer">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full group-hover:bg-blue-500/40 transition-all" />
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center text-4xl sm:text-5xl border border-white/10 shadow-xl transform group-hover:scale-110 transition-all">
                    {match.teamB.logo}
                  </div>
                </div>
                <span className="font-bold text-center text-sm sm:text-base tracking-tight">{match.teamB.name}</span>
              </div>
            </div>

            {match.channel && (
              <div className="mt-8 flex justify-center">
                <div className="px-4 py-2 bg-text-primary/5 backdrop-blur-md border border-text-primary/5 rounded-2xl flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-lime-primary shadow-[0_0_8px_rgba(163,230,53,0.8)]" />
                  <span className="text-[10px] font-black text-text-primary/80 uppercase tracking-[0.2em]">{match.channel}</span>
                </div>
              </div>
            )}
          </div>

          {/* Stats Section */}
          <div className="px-6 pb-8 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <Activity size={18} className="text-lime-primary" />
                  Maç İstatistikleri
                </h3>
                <button className="text-xs font-bold text-lime-primary hover:underline">Tümünü Gör</button>
              </div>
                            <div className="grid gap-3">
                {[
                  { label: 'Topla Oynama', a: 55, b: 45, unit: '%' },
                  { label: 'Toplam Şut', a: 12, b: 8, unit: '' },
                  { label: 'İsabetli Şut', a: 5, b: 3, unit: '' },
                  { label: 'Köşe Vuruşu', a: 4, b: 2, unit: '' },
                  { label: 'Fauller', a: 8, b: 11, unit: '' },
                ].map((stat, idx) => (
                  <div key={idx} className="bg-text-primary/5 rounded-2xl p-4 border border-text-primary/5">
                    <div className="flex justify-between text-xs font-bold mb-3 uppercase tracking-wider text-text-primary/40">
                      <span className="text-text-primary">{stat.a}{stat.unit}</span>
                      <span>{stat.label}</span>
                      <span className="text-text-primary">{stat.b}{stat.unit}</span>
                    </div>
                    <div className="flex h-2 rounded-full overflow-hidden bg-text-primary/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(stat.a / (stat.a + stat.b)) * 100}%` }}
                        className="bg-lime-primary shadow-[0_0_10px_rgba(163,230,53,0.4)]" 
                      />
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(stat.b / (stat.a + stat.b)) * 100}%` }}
                        className="bg-text-primary/20" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Venue & Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-text-primary/5 rounded-3xl p-5 border border-text-primary/5 flex items-center gap-4 group cursor-pointer hover:bg-text-primary/10 transition-all">
                <div className="w-12 h-12 bg-lime-primary/10 rounded-2xl flex items-center justify-center text-lime-primary group-hover:scale-110 transition-all">
                  <MapPin size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mb-1">Konum</div>
                  <div className="text-sm font-bold">NeonPitch Arena</div>
                </div>
                <ChevronRight size={16} className="text-text-primary/20" />
              </div>
              
              <div className="bg-text-primary/5 rounded-3xl p-5 border border-text-primary/5 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
                  <Users size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mb-1">Seyirci</div>
                  <div className="text-sm font-bold">1,240 / 1,500</div>
                </div>
              </div>
            </div>

            {/* Highlights Preview */}
            <div className="relative rounded-[2rem] overflow-hidden group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80" 
                className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-700"
                alt="highlights"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3">
                <div className="w-14 h-14 bg-lime-primary rounded-full flex items-center justify-center text-black shadow-2xl transform group-hover:scale-110 transition-all">
                  <PlayCircle size={32} fill="currentColor" />
                </div>
                <span className="font-black text-sm uppercase tracking-[0.2em]">Özeti İzle</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-6 border-t border-text-primary/5 bg-text-primary/5">
          <Button 
            className="w-full py-5 text-lg font-black uppercase tracking-widest rounded-2xl shadow-[0_10px_20px_rgba(163,230,53,0.2)]" 
            onClick={() => showToast('Canlı yayına bağlanılıyor...')}
          >
            CANLI YAYINI İZLE
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

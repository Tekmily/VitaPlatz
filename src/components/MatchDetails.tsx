import React from 'react';
import { motion } from 'motion/react';
import { X, Clock, MapPin, Users, Activity, Trophy } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Match } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from './UI';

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
      className="fixed inset-0 bg-black/80 z-[100] flex items-end sm:items-center justify-center sm:p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="glass-modal border-t sm:border border-text-primary/10 sm:rounded-3xl rounded-t-3xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-12 h-1.5 bg-text-primary/20 rounded-full" />
        </div>

        <div className="p-4 sm:p-6 border-b border-text-primary/10 flex items-center justify-between">
          <h2 className="text-xl font-bold">Match Details</h2>
          <button 
            onClick={onClose}
            className="w-8 h-8 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto no-scrollbar">
          {/* Scoreboard */}
          <div className="relative rounded-2xl overflow-hidden border border-text-primary/5 mb-6">
            <img 
              src={match.image || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'} 
              className="w-full h-48 object-cover opacity-60"
              alt="match"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-text-primary/80 uppercase tracking-wider">{match.sport}</span>
                {match.status === 'live' && (
                  <span className="text-xs font-bold text-red-500 animate-pulse flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    LIVE {match.minute}'
                  </span>
                )}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <div className="w-16 h-16 bg-text-primary/10 backdrop-blur-md rounded-full flex items-center justify-center text-3xl border border-text-primary/10">
                    {match.teamA.logo}
                  </div>
                  <span className="font-bold text-center text-sm drop-shadow-md">{match.teamA.name}</span>
                </div>
                
                <div className="flex flex-col items-center justify-center w-1/3">
                  <div className="text-4xl font-display font-bold tracking-wider drop-shadow-lg">
                    {match.teamA.score} - {match.teamB.score}
                  </div>
                  {match.channel && (
                    <div className="mt-2 px-2 py-0.5 bg-lime-primary text-black text-[8px] font-bold rounded uppercase tracking-widest">
                      {match.channel}
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <div className="w-16 h-16 bg-text-primary/10 backdrop-blur-md rounded-full flex items-center justify-center text-3xl border border-text-primary/10">
                    {match.teamB.logo}
                  </div>
                  <span className="font-bold text-center text-sm drop-shadow-md">{match.teamB.name}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4 mb-8">
            <h3 className="font-bold text-lg">Match Stats</h3>
            
            <div className="space-y-3">
              {[
                { label: 'Possession', a: 55, b: 45 },
                { label: 'Shots', a: 12, b: 8 },
                { label: 'Shots on Target', a: 5, b: 3 },
                { label: 'Corners', a: 4, b: 2 },
              ].map((stat, idx) => (
                <div key={idx} className="bg-text-primary/5 rounded-xl p-3">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-bold">{stat.a}</span>
                    <span className="text-text-primary/60">{stat.label}</span>
                    <span className="font-bold">{stat.b}</span>
                  </div>
                  <div className="flex h-1.5 rounded-full overflow-hidden bg-text-primary/10">
                    <div className="bg-lime-primary" style={{ width: `${(stat.a / (stat.a + stat.b)) * 100}%` }} />
                    <div className="bg-text-primary/40" style={{ width: `${(stat.b / (stat.a + stat.b)) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-text-primary/5 rounded-xl p-4 flex items-start gap-3 cursor-pointer hover:bg-text-primary/10 transition-colors" onClick={() => showToast('Haritada gösteriliyor...')}>
              <MapPin size={20} className="text-lime-primary shrink-0" />
              <div>
                <div className="text-xs text-text-primary/40 mb-1">Location</div>
                <div className="text-sm font-bold">NeonPitch Arena</div>
              </div>
            </div>
            <div className="bg-text-primary/5 rounded-xl p-4 flex items-start gap-3">
              <Users size={20} className="text-lime-primary shrink-0" />
              <div>
                <div className="text-xs text-text-primary/40 mb-1">Attendance</div>
                <div className="text-sm font-bold">1,240</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-text-primary/10">
          <Button className="w-full py-4 text-lg" onClick={() => showToast('Özet videosu yükleniyor...')}>Watch Highlights</Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

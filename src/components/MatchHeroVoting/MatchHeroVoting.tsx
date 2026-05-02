import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Check, Brain, Share2, Coins } from 'lucide-react';
import { Button, Avatar } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

interface MatchHeroVotingProps {
  match: any;
}

export const MatchHeroVoting: React.FC<MatchHeroVotingProps> = ({ match }) => {
  const { showToast } = useAppContext();
  const [votedId, setVotedId] = React.useState<number | null>(null);
  const [isFinished, setIsFinished] = React.useState(false);

  const candidates = [
    { id: 1, name: 'Arda Güler', role: 'Orta Saha', stats: '1 Gol, 2 Asist', avatar: 'https://i.pravatar.cc/150?u=arda', votes: 45 },
    { id: 2, name: 'Kerem A.', role: 'Forvet', stats: '2 Gol', avatar: 'https://i.pravatar.cc/150?u=kerem', votes: 38 },
    { id: 3, name: 'Ferdi K.', role: 'Defans', stats: '5 Top Çalma', avatar: 'https://i.pravatar.cc/150?u=ferdi', votes: 17 },
  ];

  const handleVote = (id: number) => {
    setVotedId(id);
    showToast('Oyunuz kaydedildi! AI Scout sonuçları analiz ediyor...');
    
    // Simulate finish after vote
    setTimeout(() => {
      setIsFinished(true);
      showToast('Oylama tamamlandı! Sonuçlar feed\'e gönderildi.');
    }, 2000);
  };

  return (
    <div className="central-card !p-6 space-y-6 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4">
        <Brain size={24} className="text-lime-primary opacity-20" />
      </div>

      <div className="space-y-1">
        <h3 className="text-xl font-black italic uppercase tracking-tight flex items-center gap-2">
          <Trophy size={20} className="text-yellow-500" />
          Maçın Kahramanı
        </h3>
        <p className="text-[10px] text-text-primary/40 uppercase tracking-widest font-bold">
          AI Scout tarafından belirlenen adaylar arasından seçimini yap
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div 
            key="voting"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            {candidates.map((player) => (
              <button
                key={player.id}
                onClick={() => !votedId && handleVote(player.id)}
                disabled={votedId !== null}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all relative group overflow-hidden",
                  votedId === player.id 
                    ? "bg-lime-primary border-lime-primary text-black" 
                    : "bg-white/5 border-white/5 hover:border-white/20"
                )}
              >
                <Avatar src={player.avatar} size="md" className={votedId === player.id ? "border-black" : "border-white/10"} />
                <div className="flex-1 text-left">
                  <div className="font-bold text-sm">{player.name}</div>
                  <div className={cn("text-[10px] font-black uppercase tracking-widest", votedId === player.id ? "text-black/60" : "text-text-primary/40")}>
                    {player.role} • {player.stats}
                  </div>
                </div>
                {votedId === player.id && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-lime-primary"
                  >
                    <Check size={14} />
                  </motion.div>
                )}
              </button>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center space-y-4 py-4"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full animate-pulse" />
              <Avatar src={candidates[0].avatar} size="xl" className="ring-4 ring-yellow-500 shadow-2xl relative z-10" />
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center border-4 border-bg-card shadow-xl z-20">
                <Star size={20} className="text-black fill-current" />
              </div>
            </div>
            
            <div>
              <div className="text-2xl font-black italic uppercase tracking-tighter">{candidates[0].name}</div>
              <div className="text-xs font-bold text-lime-primary uppercase tracking-widest mt-1">Maçın Kahramanı Seçildi!</div>
              <div className="flex items-center justify-center gap-1 mt-2 text-yellow-500 font-bold text-sm">
                <Coins size={16} /> +50 VtCoin Kazandı
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="primary" size="sm" className="gap-2 cut-corner">
                <Share2 size={14} /> Paylaş
              </Button>
              <div className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                {candidates[0].votes}% Oy Aldı
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

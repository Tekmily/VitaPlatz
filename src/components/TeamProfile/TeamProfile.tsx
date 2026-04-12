import React from 'react';
import { motion } from 'motion/react';
import { X, Shield, Users, Trophy, Star, MapPin, Calendar, MessageSquare, Heart } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button } from '../ui/UI';
import { cn } from '@/lib/utils';
import { TeamChemistryMeter } from '../TeamChemistry/TeamChemistryMeter';

interface TeamProfileProps {
  team: any;
  onClose: () => void;
}

export const TeamProfile: React.FC<TeamProfileProps> = ({ team, onClose }) => {
  const { showToast, currentUser } = useAppContext();
  
  const [joinStatus, setJoinStatus] = React.useState(team.joinStatus || 'none');

  const handleJoinRequest = () => {
    if (joinStatus === 'none') {
      setJoinStatus('pending');
      showToast('Katılma isteği gönderildi!');
    } else if (joinStatus === 'pending') {
      setJoinStatus('none');
      showToast('Katılma isteği iptal edildi.');
    } else if (joinStatus === 'joined') {
      setJoinStatus('none');
      showToast('Takımdan ayrıldınız.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="modal-content max-w-2xl h-[85vh] sm:h-[80vh]"
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 sm:hidden absolute top-0 z-10">
          <div className="w-12 h-1.5 bg-text-primary/20 rounded-full" />
        </div>

        {/* Header Cover */}
        <div className="relative h-48 shrink-0">
          <img 
            src={`https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1000&q=80`} 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary to-transparent" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-black/40 backdrop-blur-md hover:bg-black/60 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pb-safe">
          <div className="px-6 relative -mt-12">
            {/* Team Info */}
            <div className="flex justify-between items-end mb-4">
              <div className="w-24 h-24 glass rounded-3xl flex items-center justify-center text-5xl border-4 border-bg-primary bg-text-primary/10">
                {team.logo}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="px-6" onClick={() => showToast('Takım takip ediliyor!')}>Follow</Button>
                <Button 
                  className={cn("px-6", joinStatus === 'joined' ? "bg-red-500 hover:bg-red-600" : joinStatus === 'pending' ? "bg-yellow-600" : "bg-lime-primary")} 
                  onClick={handleJoinRequest}
                >
                  {joinStatus === 'joined' ? 'Takımdan Ayrıl' : joinStatus === 'pending' ? 'Beklemede (İptal et)' : 'Join Request'}
                </Button>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                {team.name}
                <Shield size={18} className="text-lime-primary" />
              </h2>
              <div className="flex items-center gap-4 text-sm text-text-primary/60 mt-2">
                <span className="flex items-center gap-1"><MapPin size={14} /> Istanbul, TR</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> Est. 2023</span>
              </div>
              <p className="text-sm mt-4 text-text-primary/80 leading-relaxed max-w-lg">
                {team.bio}
              </p>
            </div>

            {/* Team Chemistry Meter */}
            <div className="mb-8">
              <TeamChemistryMeter team={team} size="md" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div className="logo-style-item text-center">
                <div className="text-2xl font-display text-lime-primary">{team.members}</div>
                <div className="text-[10px] text-text-primary/40 uppercase tracking-widest mt-1">Members</div>
              </div>
              <div className="logo-style-item text-center">
                <div className="text-2xl font-display">{team.wins}</div>
                <div className="text-[10px] text-text-primary/40 uppercase tracking-widest mt-1">Wins</div>
              </div>
              <div className="logo-style-item text-center">
                <div className="text-2xl font-display">{team.points}</div>
                <div className="text-[10px] text-text-primary/40 uppercase tracking-widest mt-1">Points</div>
              </div>
              <div className="logo-style-item text-center">
                <div className="text-2xl font-display text-cyan-400">#{Math.floor(Math.random() * 10) + 1}</div>
                <div className="text-[10px] text-text-primary/40 uppercase tracking-widest mt-1">Rank</div>
              </div>
            </div>

            {/* Conditional Content */}
            {joinStatus === 'joined' ? (
              <>
                {/* Roster */}
                <div className="mb-8">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><Users size={18} /> Team Roster</h3>
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between logo-style-item cursor-pointer hover:bg-text-primary/10 transition-colors" onClick={() => showToast('Oyuncu profili yakında!')}>
                        <div className="flex items-center gap-3">
                          <Avatar src={`https://i.pravatar.cc/150?u=player${team.id}${i}`} size="sm" />
                          <div>
                            <div className="text-sm font-bold flex items-center gap-1">
                              Player Name {i + 1}
                              {i === 0 && <Star size={12} className="text-yellow-400 fill-yellow-400" />}
                            </div>
                            <div className="text-[10px] text-text-primary/40">{i === 0 ? 'Captain' : 'Player'}</div>
                          </div>
                        </div>
                        <div className="text-xs font-bold text-lime-primary">Lvl {Math.floor(Math.random() * 20) + 10}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Matches */}
                <div>
                  <h3 className="font-bold mb-4 flex items-center gap-2"><Trophy size={18} /> Recent Matches</h3>
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between logo-style-item cursor-pointer hover:bg-text-primary/10 transition-colors" onClick={() => showToast('Maç detayları yakında!')}>
                        <div className="flex items-center gap-4">
                          <div className="text-2xl">{team.logo}</div>
                          <div className="text-xl font-display tracking-tighter">
                            <span className={i === 0 ? "text-lime-primary" : ""}>{i === 0 ? 3 : 1}</span>
                            <span className="mx-2 text-text-primary/40">-</span>
                            <span>{i === 0 ? 1 : 2}</span>
                          </div>
                          <div className="text-2xl">🛡️</div>
                        </div>
                        <div className="text-[10px] text-text-primary/40 uppercase tracking-widest">
                          {i === 0 ? 'Win' : 'Loss'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team Comments */}
                <div className="mt-8">
                  <h3 className="font-bold mb-4 flex items-center gap-2"><MessageSquare size={18} className="text-lime-primary" /> Team Wall</h3>
                  <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
                    {[1, 2].map(i => (
                      <div key={i} className="logo-style-item space-y-3">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <Avatar src={`https://i.pravatar.cc/150?u=teamuser${i}`} size="sm" />
                            <div>
                              <div className="text-xs font-bold">Üye {i}</div>
                              <div className="text-[10px] text-text-primary/40">{i}g önce</div>
                            </div>
                          </div>
                          <button className="text-text-primary/20 hover:text-red-500 transition-colors">
                            <Heart size={14} />
                          </button>
                        </div>
                        <p className="text-xs text-text-primary/80 leading-relaxed italic">
                          {i === 1 ? "Haftalık antrenman programı belli oldu mu? Katılmak istiyorum." : 
                           "Son maçtaki performansımız harikaydı, tüm takımı tebrik ederim! 🏆"}
                        </p>
                        <div className="flex items-center gap-4 pt-2 border-t border-text-primary/5">
                          <button className="text-[10px] font-bold text-text-primary/40 hover:text-lime-primary transition-colors">Beğen</button>
                          <button className="text-[10px] font-bold text-text-primary/40 hover:text-lime-primary transition-colors">Yanıtla</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="relative mt-4">
                    <input 
                      type="text" 
                      placeholder="Takım duvarına bir şeyler yaz..."
                      className="w-full bg-text-primary/5 border border-text-primary/10 rounded-2xl px-4 py-3 text-sm focus:border-lime-primary outline-none transition-all"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-lime-primary font-bold text-xs uppercase tracking-widest">Paylaş</button>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center text-text-primary/60 py-10">
                <p>Takım aktivitelerini görmek için takıma katılın.</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

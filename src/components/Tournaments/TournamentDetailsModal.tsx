import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, MapPin, Calendar, Info, Users, Share2, Star, Zap, Save, ChevronRight, AlertCircle } from 'lucide-react';
import { Button, Badge, Avatar } from '../ui/UI';
import { TournamentBracket } from './TournamentBracket';
import { Tournament, TournamentMatch } from '@/types';
import { DataRepository } from '@/services/api/repository';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

interface TournamentDetailsModalProps {
  tournament: Tournament | null;
  onClose: () => void;
  accentColor: string;
}

export const TournamentDetailsModal: React.FC<TournamentDetailsModalProps> = ({ 
  tournament: initialTournament, 
  onClose, 
  accentColor 
}) => {
  const { setTournaments } = useAppContext();
  const [localTournament, setLocalTournament] = useState<Tournament | null>(initialTournament);
  const [selectedMatch, setSelectedMatch] = useState<TournamentMatch | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  if (!localTournament) return null;

  const handleUpdateMatch = async (updatedMatch: TournamentMatch) => {
    if (!localTournament) return;

    const newMatches = (localTournament.matches || []).map(m => m.id === updatedMatch.id ? updatedMatch : m);
    
    try {
      setIsUpdating(true);
      await DataRepository.updateTournament(localTournament.id, {
        teams: localTournament.teams,
        matches: newMatches,
        status: localTournament.status
      });

      const updatedT = { ...localTournament, matches: newMatches };
      setLocalTournament(updatedT);
      setTournaments(prev => prev.map(t => t.id === localTournament.id ? updatedT : t));
      setSelectedMatch(null);
    } catch (err) {
      console.error("Failed to update tournament:", err);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-6xl max-h-[90vh] bg-bg-card rounded-[2.5rem] border border-white/10 overflow-hidden flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="relative h-64 md:h-80 flex-shrink-0">
            <img 
              src={localTournament.image} 
              alt={localTournament.name} 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-black/40" />
            
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/10 text-white transition-all hover:scale-110 z-10"
            >
              <X size={20} />
            </button>

            <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <Badge className="mb-3" style={{ backgroundColor: accentColor }}>{localTournament.sport}</Badge>
                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">{localTournament.name}</h2>
                <div className="flex flex-wrap items-center gap-4 text-white/60">
                   <div className="flex items-center gap-1.5 bg-white/5 py-1 px-3 rounded-full border border-white/5">
                      <MapPin size={14} />
                      <span className="text-xs font-bold uppercase tracking-wider">{localTournament.location}</span>
                   </div>
                   <div className="flex items-center gap-1.5 bg-white/5 py-1 px-3 rounded-full border border-white/5">
                      <Calendar size={14} />
                      <span className="text-xs font-bold uppercase tracking-wider">{localTournament.startDate}</span>
                   </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                 <Button variant="outline" className="rounded-2xl border-white/10 bg-white/5 backdrop-blur-md px-6">
                    <Share2 size={18} className="mr-2" /> Paylaş
                 </Button>
                 <Button className="rounded-2xl px-6 font-bold shadow-lg" style={{ backgroundColor: accentColor }}>
                    Katıl (Kayıt Ol)
                 </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Column: Infos & Teams */}
              <div className="space-y-8">
                <section className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 flex items-center gap-2">
                    <Info size={14} /> Detaylar
                  </h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Ödül Havuzu', value: localTournament.reward, color: accentColor },
                      { label: 'Organizasyon', value: localTournament.organizer },
                      { label: 'Katılımcı', value: `${localTournament.participants} / ${localTournament.maxParticipants}` }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                        <span className="text-[11px] font-bold uppercase tracking-widest opacity-40">{item.label}</span>
                        <span className="text-sm font-black" style={item.color ? { color: item.color } : {}}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 flex items-center gap-2">
                    <Users size={14} /> Takımlar
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {(localTournament.teams || []).map(team => (
                      <div key={team.id} className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <span className="text-xl group-hover:scale-110 transition-transform">{team.logo}</span>
                          <span className="text-xs font-black tracking-tight">{team.name}</span>
                        </div>
                        <ChevronRight size={14} className="opacity-20 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right Column: Bracket */}
              <div className="lg:col-span-2 space-y-6">
                 <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 flex items-center gap-2">
                      <Zap size={14} style={{ color: accentColor }} /> Turnuva Ağacı
                    </h3>
                    <div className="flex items-center gap-4">
                       <div className="flex items-center gap-3 px-3 py-1 rounded-full bg-white/5 border border-white/5">
                          <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">Sistem</span>
                          <span className="text-[9px] font-black text-white uppercase tracking-widest">Tek Eleminasyon</span>
                       </div>
                    </div>
                 </div>
                 
                 <TournamentBracket 
                   matches={localTournament.matches} 
                   teams={localTournament.teams} 
                   accentColor={accentColor} 
                   canEdit={true}
                   onMatchClick={(match) => setSelectedMatch(match)}
                 />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Match Update Modal Overlay */}
        <AnimatePresence>
          {selectedMatch && (
            <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedMatch(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-bg-card rounded-[2.5rem] border border-white/10 p-8 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h4 className="text-2xl font-black tracking-tighter">Skor Güncelle</h4>
                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Maç ID: #{selectedMatch.id}</p>
                  </div>
                  <button onClick={() => setSelectedMatch(null)} className="p-2 rounded-full hover:bg-white/5 transition-colors opacity-40 hover:opacity-100">
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Team A */}
                  <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl">
                        {localTournament.teams.find(t => t.id === selectedMatch.teamAId)?.logo || '👤'}
                      </div>
                      <span className="font-bold truncate">{localTournament.teams.find(t => t.id === selectedMatch.teamAId)?.name || 'Belli Değil'}</span>
                    </div>
                    <input 
                      type="number" 
                      value={selectedMatch.teamAScore}
                      onChange={(e) => setSelectedMatch({...selectedMatch, teamAScore: parseInt(e.target.value) || 0})}
                      className="w-16 bg-white/10 border border-white/20 rounded-xl p-3 text-center font-black focus:outline-none focus:ring-2 focus:ring-white/20"
                    />
                  </div>

                  <div className="flex justify-center opacity-20"><Zap size={20} /></div>

                  {/* Team B */}
                  <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl">
                        {localTournament.teams.find(t => t.id === selectedMatch.teamBId)?.logo || '👤'}
                      </div>
                      <span className="font-bold truncate">{localTournament.teams.find(t => t.id === selectedMatch.teamBId)?.name || 'Belli Değil'}</span>
                    </div>
                    <input 
                      type="number" 
                      value={selectedMatch.teamBScore}
                      onChange={(e) => setSelectedMatch({...selectedMatch, teamBScore: parseInt(e.target.value) || 0})}
                      className="w-16 bg-white/10 border border-white/20 rounded-xl p-3 text-center font-black focus:outline-none focus:ring-2 focus:ring-white/20"
                    />
                  </div>

                  {/* Status */}
                  <div className="pt-4 border-t border-white/5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-3 block">Maç Durumu</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['upcoming', 'live', 'finished'] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedMatch({...selectedMatch, status: s})}
                          className={cn(
                            "py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                            selectedMatch.status === s ? "bg-white text-black border-white" : "bg-white/5 border-white/10 opacity-60 hover:bg-white/10"
                          )}
                        >
                          {s === 'upcoming' ? 'Yakında' : s === 'live' ? 'Canlı' : 'Bitti'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedMatch.status === 'finished' && (
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex items-start gap-3">
                      <AlertCircle size={18} className="text-yellow-500 mt-0.5 flex-shrink-0" />
                      <p className="text-[10px] text-yellow-500 font-bold uppercase leading-relaxed tracking-tight">
                        Maç bittiğinde kazanan takım belirlenir. Lütfen skorların doğruluğunu teyit edin.
                      </p>
                    </div>
                  )}

                  <Button 
                    className="w-full py-6 rounded-2xl font-black text-lg shadow-xl"
                    style={{ backgroundColor: accentColor }}
                    loading={isUpdating}
                    onClick={() => {
                      const winnerId = selectedMatch.teamAScore > selectedMatch.teamBScore 
                        ? selectedMatch.teamAId 
                        : (selectedMatch.teamBScore > selectedMatch.teamAScore ? selectedMatch.teamBId : undefined);
                      handleUpdateMatch({
                        ...selectedMatch, 
                        winnerId: selectedMatch.status === 'finished' ? winnerId : undefined
                      });
                    }}
                    disabled={selectedMatch.status === 'finished' && selectedMatch.teamAScore === selectedMatch.teamBScore}
                  >
                    <Save size={20} className="mr-2" /> Kaydet
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </AnimatePresence>
  );
};

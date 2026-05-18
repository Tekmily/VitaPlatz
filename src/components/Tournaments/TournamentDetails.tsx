import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, Trophy, Users, Info, ChevronRight, Share2, Star, UserPlus, UserCheck } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { TournamentMatches } from './TournamentMatches';
import { TournamentBracket } from './TournamentBracket';
import { Badge, Button, Avatar } from '../ui/UI';

export const TournamentDetails: React.FC = () => {
  const { activeTournamentId, setActiveTournamentId, tournaments, accentColor, currentUser, followTournament, unfollowTournament, clubs } = useAppContext();
  
  const tournament = tournaments.find(t => t.id === activeTournamentId);

  if (!tournament) return null;

  return (
    <AnimatePresence>
      {activeTournamentId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveTournamentId(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl h-[90vh] bg-bg-card rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header / Cover */}
            <div className="relative h-64 md:h-80 flex-shrink-0">
              <img 
                src={tournament.image} 
                alt={tournament.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/20 to-transparent" />
              
              <div className="absolute top-6 right-16 flex gap-2 z-10">
                <button 
                  onClick={() => {
                     const isFollowing = currentUser?.followedTournaments?.includes(tournament.id);
                     if (isFollowing) unfollowTournament(tournament.id);
                     else followTournament(tournament.id);
                  }}
                  className="px-4 h-10 rounded-full backdrop-blur-md border flex items-center justify-center font-bold text-sm transition-all"
                  style={{ 
                    backgroundColor: currentUser?.followedTournaments?.includes(tournament.id) ? 'transparent' : accentColor,
                    color: currentUser?.followedTournaments?.includes(tournament.id) ? 'white' : 'black',
                    borderColor: currentUser?.followedTournaments?.includes(tournament.id) ? 'rgba(255,255,255,0.2)' : accentColor
                  }}
                >
                  {currentUser?.followedTournaments?.includes(tournament.id) ? (
                    <UserCheck size={18} />
                  ) : (
                    <UserPlus size={18} />
                  )}
                </button>
              </div>

              <button 
                onClick={() => setActiveTournamentId(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-black/40 transition-all z-10"
              >
                <X size={20} />
              </button>

              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <div className="flex gap-2">
                  <Badge className="badge-primary !bg-black !text-white border border-white/20 backdrop-blur-md uppercase tracking-widest text-[10px]">
                    {tournament.sport}
                  </Badge>
                  <Badge style={{ backgroundColor: accentColor, color: 'black' }} className="uppercase tracking-widest text-[10px]">
                    {tournament.reward}
                  </Badge>
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight leading-none italic uppercase">
                  {tournament.name}
                </h2>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Stats & Info */}
                <div className="md:col-span-2 space-y-8">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-text-primary/5 border border-text-primary/5 flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">Durum</span>
                      <span className="font-bold flex items-center gap-2">
                        <div className={cn("w-2 h-2 rounded-full", tournament.status === 'ongoing' ? 'bg-green-500 animate-pulse' : 'bg-blue-500')} />
                        {tournament.status === 'upcoming' ? 'Yakında' : tournament.status === 'ongoing' ? 'Canlı' : 'Tamamlandı'}
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-text-primary/5 border border-text-primary/5 flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">Katılımcılar</span>
                      <span className="font-bold uppercase tracking-tight">{tournament.participants} / {tournament.maxParticipants}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-text-primary/5 border border-text-primary/5 flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">Tarih</span>
                      <span className="font-bold uppercase tracking-tight">{tournament.startDate}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Info size={20} style={{ color: accentColor }} />
                      Turnuva Hakkında
                    </h3>
                    <p className="text-text-primary/70 leading-relaxed">
                      {tournament.name}, {tournament.location} bölgesindeki en yetenekli {tournament.sport} oyuncularını bir araya getiriyor. 
                      {tournament.organizer} tarafından düzenlenen bu prestijli etkinlikte, kazanan takım {tournament.reward} büyük ödülünün sahibi olacak.
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-text-primary/10">
                    <h3 className="text-xl font-bold flex items-center gap-2 text-white italic uppercase tracking-tighter">
                      <Trophy size={20} style={{ color: accentColor }} />
                      Turnuva Ağacı (Bracket)
                    </h3>
                    <TournamentBracket 
                      matches={tournament.matches || []} 
                      teams={tournament.teams || []} 
                      accentColor={accentColor} 
                    />
                  </div>

                  <TournamentMatches tournamentId={tournament.id} />

                  {tournament.ranking && (
                    <div className="space-y-4 pt-4 border-t border-text-primary/10">
                      <h3 className="text-xl font-bold flex items-center gap-2 text-white italic uppercase tracking-tighter">
                        <Trophy size={20} style={{ color: accentColor }} />
                        Mevcut Sıralama
                      </h3>
                      <div className="space-y-3">
                        {tournament.ranking.map((rank) => {
                          const team = clubs.find(c => c.id === rank.teamId);
                          return (
                            <div key={rank.teamId} className="flex items-center gap-4 p-4 bg-text-primary/5 rounded-2xl border border-text-primary/5 hover:bg-text-primary/10 transition-all">
                              <div className="text-2xl font-black italic text-text-primary/20 w-8">#{rank.rank}</div>
                              <div className="w-12 h-12 cut-corner-sm bg-black/20 flex items-center justify-center text-2xl">
                                {team?.logo || '🛡️'}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-bold truncate">{team?.name}</h4>
                                <div className="flex items-center gap-3 mt-1 text-[10px] font-bold text-text-primary/40">
                                  <span>{rank.wins} Galibiyet</span>
                                  <span>{rank.losses} Mağlubiyet</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-black" style={{ color: accentColor }}>{rank.points} Puan</div>
                                <div className="text-[10px] font-bold text-text-primary/20">{rank.matchesPlayed} Maç</div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: Actions & Map */}
                <div className="space-y-8">
                  <div className="card-base p-6 border-primary/20 space-y-6">
                    <div className="space-y-4">
                      <Button className="w-full cut-corner !py-4 font-black italic uppercase tracking-widest text-black" style={{ backgroundColor: accentColor }}>
                        Şimdi Kayıt Ol
                      </Button>
                      <Button variant="outline" className="w-full cut-corner !py-4 font-bold gap-2">
                        <Share2 size={18} />
                        Arkadaşlarını Davet Et
                      </Button>
                    </div>
                    <div className="flex items-center justify-center gap-4 text-text-primary/40">
                      <div className="flex flex-col items-center">
                        <span className="text-xl font-black text-text-primary italic">12</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Kayıtlı Takım</span>
                      </div>
                      <div className="w-px h-8 bg-text-primary/10" />
                      <div className="flex flex-col items-center">
                        <span className="text-xl font-black text-text-primary italic">4</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Boş Yer</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-black uppercase tracking-widest text-text-primary/40">Konum</h4>
                    <div className="h-40 rounded-2xl bg-text-primary/5 overflow-hidden relative group">
                      <div className="absolute inset-0 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80)', backgroundSize: 'cover' }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: accentColor }}>
                          <MapPin size={20} className="text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 bg-bg-card/80 backdrop-blur-md p-3 rounded-xl border border-white/10">
                        <p className="text-xs font-bold truncate">{tournament.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Footer shadow fade */}
            <div className="h-6 w-full bg-gradient-to-t from-bg-card to-transparent absolute bottom-0 left-0 pointer-events-none" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Clock, CheckCircle2, Edit3 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TournamentMatch, TournamentTeam } from '@/types';

interface TournamentBracketProps {
  matches: TournamentMatch[];
  teams: TournamentTeam[];
  accentColor?: string;
  onMatchClick?: (match: TournamentMatch) => void;
  canEdit?: boolean;
}

export const TournamentBracket: React.FC<TournamentBracketProps> = ({ 
  matches = [], 
  teams = [], 
  accentColor = '#3b82f6',
  onMatchClick,
  canEdit = false
}) => {
  // Ensure we have arrays
  const safeMatches = Array.isArray(matches) ? matches : [];
  const safeTeams = Array.isArray(teams) ? teams : [];

  // Group matches by round
  const rounds = safeMatches.reduce((acc, match) => {
    const round = match.round || 1;
    if (!acc[round]) acc[round] = [];
    acc[round].push(match);
    return acc;
  }, {} as Record<number, TournamentMatch[]>);

  const roundNumbers = Object.keys(rounds).map(Number).sort((a, b) => a - b);
  const totalRounds = roundNumbers.length > 0 ? Math.max(...roundNumbers) : 0;

  const getTeam = (teamId?: string) => {
    if (!teamId || teamId === 'TBD') return null;
    return safeTeams.find(t => t.id === teamId) || null;
  };

  const getTeamName = (teamId?: string) => {
    const team = getTeam(teamId);
    if (!teamId || teamId === 'TBD') return 'Belli Değil';
    return team ? team.name : 'Unknown Team';
  };

  const getTeamLogo = (teamId?: string) => {
    const team = getTeam(teamId);
    return team ? team.logo : null;
  };

  if (safeMatches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white/5 rounded-[2rem] border border-white/10">
        <Trophy size={48} className="text-white/10 mb-4" />
        <p className="text-white/40 font-medium tracking-wide">Henüz maç ağacı oluşturulmadı.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-x-auto pb-8 scrollbar-hide">
      <div className="flex gap-16 min-w-max p-4 items-start">
        {roundNumbers.map((round) => {
          const roundMatches = rounds[round] || [];
          
          return (
            <div key={`round-${round}`} className="flex flex-col gap-12" style={{ width: '280px' }}>
              <div className="flex items-center gap-2 mb-4 px-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">
                  {round === totalRounds ? 'FİNAL' : round === totalRounds - 1 ? 'YARI FİNAL' : `${round}. TUR`}
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              {roundMatches.sort((a, b) => a.position - b.position).map((match) => (
                <div key={match.id} className="relative group">
                  {/* Connector Lines */}
                  {round < totalRounds && (
                    <svg className="absolute left-full top-1/2 w-16 h-24 -translate-y-1/2 pointer-events-none opacity-20" style={{ zIndex: -1 }}>
                       <path 
                         d={`M 0 48 L 32 48 L 32 ${match.position % 2 === 0 ? '-48' : '144'} L 64 ${match.position % 2 === 0 ? '-48' : '144'}`}
                         fill="none"
                         stroke="white"
                         strokeWidth="2"
                         className="transition-colors group-hover:stroke-white/40"
                       />
                    </svg>
                  )}

                  <motion.div
                    whileHover={{ scale: 1.02, y: -2 }}
                    onClick={() => canEdit && onMatchClick?.(match)}
                    className={cn(
                      "relative bg-white/5 backdrop-blur-sm border rounded-2xl overflow-hidden transition-all duration-300",
                      match.status === 'live' ? "ring-2 shadow-lg" : "hover:border-white/20",
                      match.status === 'live' ? "" : "border-white/10",
                      canEdit && "cursor-pointer"
                    )}
                    style={match.status === 'live' ? { boxShadow: `0 0 15px ${accentColor}40`, borderColor: accentColor } : {}}
                  >
                    {/* Progress Bar for Live Match */}
                    {match.status === 'live' && (
                       <div className="absolute top-0 left-0 w-full h-0.5 bg-white/10">
                          <motion.div 
                            className="h-full"
                            style={{ backgroundColor: accentColor }}
                            animate={{ width: ['0%', '100%'] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                          />
                       </div>
                    )}

                    {/* Match Header */}
                    <div className="flex items-center justify-between px-3 py-2 bg-white/5 border-b border-white/5">
                      <div className="flex items-center gap-1.5">
                        {match.status === 'live' ? (
                          <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                            <span className="text-[9px] font-black text-red-500 uppercase tracking-tighter">CANLI</span>
                          </div>
                        ) : match.status === 'finished' ? (
                          <CheckCircle2 size={12} className="text-green-500" />
                        ) : (
                          <Clock size={12} className="text-white/40" />
                        )}
                        <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest ml-1">M{match.id.slice(-3)}</span>
                      </div>
                      
                      {canEdit && (
                        <Edit3 size={12} className="text-white/20 group-hover:text-white/60 transition-colors" />
                      )}
                    </div>

                    {/* Teams */}
                    <div className="p-3 flex flex-col gap-1.5">
                      {[
                        { id: match.teamAId, score: match.teamAScore, isWinner: match.winnerId === match.teamAId },
                        { id: match.teamBId, score: match.teamBScore, isWinner: match.winnerId === match.teamBId }
                      ].map((t, i) => {
                        const name = getTeamName(t.id);
                        const logo = getTeamLogo(t.id);
                        const isTbd = t.id === 'TBD';

                        return (
                          <div 
                            key={i} 
                            className={cn(
                              "flex items-center justify-between gap-3 p-2 rounded-xl transition-colors",
                              t.isWinner ? "bg-white/10" : "bg-transparent",
                              isTbd ? "opacity-30" : "opacity-100"
                            )}
                          >
                            <div className="flex items-center gap-2.5 flex-1 min-w-0">
                              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center overflow-hidden flex-shrink-0 border border-white/10 shadow-inner">
                                {logo ? (
                                  <img src={logo} alt="" className="w-full h-full object-cover" />
                                ) : (
                                  <span className="text-[10px] font-black text-white/20">?</span>
                                )}
                              </div>
                              <span className={cn(
                                "text-xs truncate font-bold tracking-tight",
                                t.isWinner ? "text-white" : "text-white/50"
                              )}>
                                {name}
                              </span>
                            </div>
                            <div className={cn(
                              "text-sm font-black tabular-nums w-6 text-right",
                              t.isWinner ? "text-white" : "text-white/20"
                            )}>
                              {match.status === 'upcoming' ? '-' : t.score}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

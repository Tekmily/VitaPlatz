import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Trophy, Star, Shield, ChevronRight, Brain, UserPlus } from 'lucide-react';
import { Button, Avatar } from '../ui/UI';
import { SportBranch, DEMO_TEAMS, DEMO_USERS } from '@/types';
import { SPORTS_DATA } from '@/constants';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export const Teams: React.FC = () => {
  const { showToast, setActiveTeamId } = useAppContext();
  const [selectedSport, setSelectedSport] = useState<SportBranch | 'All'>('All');

  const filteredTeams = selectedSport === 'All' 
    ? DEMO_TEAMS 
    : DEMO_TEAMS.filter(t => t.branch === selectedSport);

  return (
    <div className="w-full py-4 space-y-6">
      <div className="flex items-center justify-between px-4 md:px-8">
        <h2 className="font-display text-3xl tracking-wider uppercase">Takımlar</h2>
        <Button variant="primary" size="sm" onClick={() => showToast('Takım oluşturma yakında!')}>Takım Oluştur</Button>
      </div>

      {/* Sport Filter */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 md:px-8 pb-2" data-swipe-ignore="true">
        <Button 
          variant={selectedSport === 'All' ? 'primary' : 'secondary'}
          size="xs"
          onClick={() => setSelectedSport('All')}
          className="shrink-0 px-4"
        >
          Tümü
        </Button>
        {SPORTS_DATA.filter(s => DEMO_TEAMS.some(t => t.branch === s.id)).map(sport => (
          <Button 
            key={sport.id}
            variant={selectedSport === sport.id ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => setSelectedSport(sport.id as any)}
            className="shrink-0 px-4"
          >
            {sport.name}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 px-4 md:px-8">
        {filteredTeams.map(team => (
          <TeamCard key={team.id} team={team} onClick={() => setActiveTeamId(team.id)} />
        ))}
      </div>
    </div>
  );
};

const TeamCard: React.FC<{ team: any; onClick: () => void }> = ({ team, onClick }) => {
  const { showToast } = useAppContext();
  const [isRequested, setIsRequested] = useState(false);

  const handleJoinClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isRequested) {
      setIsRequested(false);
      showToast('Katılma isteği iptal edildi');
    } else {
      setIsRequested(true);
      showToast('Katılma isteği gönderildi');
    }
  };

  return (
    <div className="central-card group cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between mb-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className="logo-container group-hover:scale-110">
            {team.logo}
          </div>
          <div>
            <h3 className="font-bold text-xl">{team.name}</h3>
            <div className="flex items-center gap-2 text-text-primary/40 text-xs mt-1">
              <Shield size={12} className="text-lime-primary" />
              {team.branch} Club
            </div>
          </div>
        </div>
        <Button variant="glass" size="icon" className="rounded-full">
          <ChevronRight size={20} />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="stats-box">
          <div className="text-lg font-display text-lime-primary">{team.members}</div>
          <div className="text-[8px] text-text-primary/40 uppercase tracking-widest">Members</div>
        </div>
        <div className="stats-box">
          <div className="text-lg font-display text-lime-primary">{team.wins}</div>
          <div className="text-[8px] text-text-primary/40 uppercase tracking-widest">Wins</div>
        </div>
        <div className="stats-box">
          <div className="text-lg font-display text-lime-primary">{team.xp}</div>
          <div className="text-[8px] text-text-primary/40 uppercase tracking-widest">XP</div>
        </div>
      </div>

      <div className="mb-6 ai-scout-box">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-black text-lime-primary uppercase tracking-tighter flex items-center gap-1">
            <Brain size={10} /> AI Scout Score
          </span>
          <span className="text-xs font-bold text-white">{(85 + team.id * 2)}/100</span>
        </div>
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-lime-primary" style={{ width: `${85 + team.id * 2}%` }} />
        </div>
        <p className="text-[9px] text-text-primary/40 mt-2 italic">
          "Bu takım hücum varyasyonlarında %{(90 - team.id)} başarı oranına sahip."
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {[...Array(4)].map((_, i) => (
            <Avatar key={i} src={`https://i.pravatar.cc/100?u=team${team.id}${i}`} size="sm" />
          ))}
          <div className="w-8 h-8 rounded-full glass border-2 border-black flex items-center justify-center text-[10px] font-bold">
            +{team.members - 4}
          </div>
        </div>
        <Button 
          variant={isRequested ? "warning" : "outline"} 
          size="sm" 
          className={cn("h-8 text-[10px] min-w-[100px]", isRequested ? "" : "card-action-btn")} 
          onClick={handleJoinClick}
        >
          {isRequested ? 'İstek Beklemede' : 'Join Team'}
        </Button>
      </div>
    </div>
  );
};

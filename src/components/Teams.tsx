import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Trophy, Star, Shield, ChevronRight } from 'lucide-react';
import { Card, Button, Avatar } from './ui/UI';
import { SportBranch, DEMO_TEAMS } from '@/types';
import { useAppContext } from '@/context/AppContext';

export const Teams: React.FC = () => {
  const { showToast, setActiveTeamId } = useAppContext();

  return (
    <div className="max-w-4xl mx-auto py-4 px-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl tracking-wider">ELITE CLUBS</h2>
        <Button variant="primary" size="sm" onClick={() => showToast('Takım oluşturma yakında!')}>Create Team</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DEMO_TEAMS.map(team => (
          <TeamCard key={team.id} team={team} onClick={() => setActiveTeamId(team.id)} />
        ))}
      </div>
    </div>
  );
};

const TeamCard: React.FC<{ team: any; onClick: () => void }> = ({ team, onClick }) => {
  const { showToast } = useAppContext();
  return (
    <Card className="p-6 group cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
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
        <div className="text-center">
          <div className="text-lg font-display">{team.members}</div>
          <div className="text-[8px] text-text-primary/40 uppercase tracking-widest">Members</div>
        </div>
        <div className="text-center border-x border-text-primary/5">
          <div className="text-lg font-display text-lime-primary">{team.wins}</div>
          <div className="text-[8px] text-text-primary/40 uppercase tracking-widest">Wins</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-display">{team.xp}</div>
          <div className="text-[8px] text-text-primary/40 uppercase tracking-widest">XP</div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {[...Array(4)].map((_, i) => (
            <Avatar key={i} src={`https://i.pravatar.cc/100?u=team${team.id}${i}`} size="sm" className="border-2 border-black" />
          ))}
          <div className="w-8 h-8 rounded-full glass border-2 border-black flex items-center justify-center text-[10px] font-bold">
            +{team.members - 4}
          </div>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-[10px]" onClick={(e) => { e.stopPropagation(); showToast('Katılma isteği gönderildi'); }}>Join Team</Button>
      </div>
    </Card>
  );
};

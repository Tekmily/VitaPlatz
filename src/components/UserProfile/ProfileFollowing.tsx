import React, { useState } from 'react';
import { Shield, Users, Trophy, MapPin } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { ClubLogo } from '../ui/ClubLogo';
import { Avatar, Button } from '../ui/UI';
import { cn } from '@/lib/utils';
import { SPORT_ROLES } from '@/constants/roles';

interface ProfileFollowingProps {
  user: any;
  accentColor: string;
}

export const ProfileFollowing: React.FC<ProfileFollowingProps> = ({ user, accentColor }) => {
  const { setActiveProfileUserId, setActiveTournamentId, clubs, users, tournaments, courts } = useAppContext();
  const [filter, setFilter] = useState<'clubs' | 'users' | 'tournaments' | 'courts'>('clubs');

  const followedClubs = clubs.filter(t => (user.followedClubs || []).includes(t.id));
  const followedUsers = users.filter(u => (user.following || []).includes(u.id));
  const followedTournaments = tournaments.filter(t => (user.followedTournaments || []).includes(t.id));
  const followedCourts = courts.filter(c => (user.followedCourts || []).includes(c.id));

  return (
    <div className="space-y-6 pb-20">
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        <Button 
          variant="ghost" 
          size="sm"
          className={cn("shrink-0", filter === 'clubs' ? "bg-white/10" : "opacity-50 hover:opacity-100")}
          onClick={() => setFilter('clubs')}
        >
          <Shield size={16} className="mr-2" /> Kulüpler ({followedClubs.length})
        </Button>
        <Button 
          variant="ghost" 
          size="sm"
          className={cn("shrink-0", filter === 'users' ? "bg-white/10" : "opacity-50 hover:opacity-100")}
          onClick={() => setFilter('users')}
        >
          <Users size={16} className="mr-2" /> Kullanıcılar ({followedUsers.length})
        </Button>
        <Button 
          variant="ghost" 
          size="sm"
          className={cn("shrink-0", filter === 'tournaments' ? "bg-white/10" : "opacity-50 hover:opacity-100")}
          onClick={() => setFilter('tournaments')}
        >
          <Trophy size={16} className="mr-2" /> Turnuvalar ({followedTournaments.length})
        </Button>
        <Button 
          variant="ghost" 
          size="sm"
          className={cn("shrink-0", filter === 'courts' ? "bg-white/10" : "opacity-50 hover:opacity-100")}
          onClick={() => setFilter('courts')}
        >
          <MapPin size={16} className="mr-2" /> Tesisler ({followedCourts.length})
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filter === 'clubs' && followedClubs.map(team => (
          <div 
            key={team.id} 
            className="logo-style-card group cursor-pointer hover:border-[var(--accent-color)] transition-all"
            style={{ '--accent-color': accentColor } as any}
            onClick={() => setActiveProfileUserId(team.id)}
          >
            <div className="flex items-center gap-4">
              <ClubLogo 
                teamName={team.name} 
                fallbackLogo={team.logo} 
                size="md" 
                className="group-hover:rotate-6 transition-transform" 
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <h4 className="font-bold text-white truncate">{team.name}</h4>
                </div>
                <div className="text-[10px] text-white/40 uppercase font-black tracking-widest">{team.branch}</div>
              </div>
            </div>
          </div>
        ))}
        {filter === 'clubs' && followedClubs.length === 0 && (
          <div className="col-span-full text-center py-20 logo-style-card">
            <Shield size={48} className="mx-auto text-text-primary/10 mb-4" />
            <p className="text-text-primary/40 italic font-medium">Takip ettiğiniz kulüp yok.</p>
          </div>
        )}

        {filter === 'users' && followedUsers.map(u => (
          <div 
            key={u.id} 
            className="logo-style-card group cursor-pointer hover:border-[var(--accent-color)] transition-all flex items-center gap-4"
            style={{ '--accent-color': accentColor } as any}
            onClick={() => setActiveProfileUserId(u.id)}
          >
            <Avatar 
              src={u.avatar} 
              size="md" 
              sportEmoji={u.branch ? (SPORT_ROLES[u.branch as keyof typeof SPORT_ROLES]?.[0]?.emoji || '🏅') : undefined}
            />
            <div className="flex-1">
              <h4 className="font-bold text-white truncate">{u.name}</h4>
              <div className="text-[10px] text-white/40 uppercase font-black tracking-widest">@{u.username}</div>
            </div>
          </div>
        ))}
        {filter === 'users' && followedUsers.length === 0 && (
          <div className="col-span-full text-center py-20 logo-style-card">
            <Users size={48} className="mx-auto text-text-primary/10 mb-4" />
            <p className="text-text-primary/40 italic font-medium">Takip ettiğiniz kullanıcı yok.</p>
          </div>
        )}

        {filter === 'tournaments' && followedTournaments.map(t => (
          <div 
            key={t.id} 
            className="logo-style-card group cursor-pointer hover:border-[var(--accent-color)] transition-all flex flex-col justify-center"
            style={{ '--accent-color': accentColor } as any}
            onClick={() => setActiveTournamentId(t.id)}
          >
            <h4 className="font-bold text-white truncate">{t.name}</h4>
            <div className="text-[10px] text-white/40 uppercase font-black tracking-widest">{t.sport}</div>
          </div>
        ))}
        {filter === 'tournaments' && followedTournaments.length === 0 && (
          <div className="col-span-full text-center py-20 logo-style-card">
            <Trophy size={48} className="mx-auto text-text-primary/10 mb-4" />
            <p className="text-text-primary/40 italic font-medium">Takip ettiğiniz turnuva yok.</p>
          </div>
        )}

        {filter === 'courts' && followedCourts.map(c => (
          <div 
            key={c.id} 
            className="logo-style-card group cursor-pointer flex flex-col justify-center"
          >
            <h4 className="font-bold text-white truncate">{c.name}</h4>
            <div className="text-[10px] text-white/40 uppercase font-black tracking-widest">{c.location}</div>
          </div>
        ))}
        {filter === 'courts' && followedCourts.length === 0 && (
          <div className="col-span-full text-center py-20 logo-style-card">
            <MapPin size={48} className="mx-auto text-text-primary/10 mb-4" />
            <p className="text-text-primary/40 italic font-medium">Takip ettiğiniz tesis yok.</p>
          </div>
        )}
      </div>
    </div>
  );
};

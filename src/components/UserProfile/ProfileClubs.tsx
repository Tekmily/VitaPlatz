import React from 'react';
import { Shield } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { ClubLogo } from '../ui/ClubLogo';
import { DEMO_CLUBS } from '@/types';

interface ProfileClubsProps {
  user: any;
  accentColor: string;
}

export const ProfileClubs: React.FC<ProfileClubsProps> = ({ user, accentColor }) => {
  const { setActiveClubId } = useAppContext();

  const followedClubs = DEMO_CLUBS.filter(t => (user.followedClubs || []).includes(t.id));

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Shield size={20} style={{ color: accentColor }} />
          Taraftarı Olduğun Kulüpler
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {followedClubs.map(team => (
          <div 
            key={team.id} 
            className="logo-style-card group cursor-pointer hover:border-[var(--accent-color)] transition-all"
            style={{ '--accent-color': accentColor } as any}
            onClick={() => setActiveClubId(team.id)}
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
                  {team.isVerified && (
                    <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center text-[6px] text-white shrink-0">
                      ✓
                    </div>
                  )}
                </div>
                <div className="text-[10px] text-white/40 uppercase font-black tracking-widest">{team.branch}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-black" style={{ color: accentColor }}>{team.points}</div>
                <div className="text-[8px] text-white/40 uppercase font-bold">Puan</div>
              </div>
            </div>
          </div>
        ))}
        {followedClubs.length === 0 && (
          <div className="col-span-full text-center py-20 logo-style-card">
            <Shield size={48} className="mx-auto text-text-primary/10 mb-4" />
            <p className="text-text-primary/40 italic font-medium">Henüz bir takımın taraftarı değilsiniz.</p>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * PURPOSE:
 * Uygulamadaki tüm kulüplerin (Clubs) listelendiği ve filtrelenebildiği ana bileşen.
 * 
 * WHY:
 * Kullanıcıların farklı spor branşlarındaki kulüpleri keşfetmesi, incelemesi ve
 * takip etmesi/katılması için bir arayüz sağlar.
 * 
 * HOW:
 * - `selectedSport` state'i ile branş bazlı filtreleme yapar.
 * - `clubs` verisini kullanarak kulüp kartlarını (`ClubCard`) grid yapısında listeler.
 * - Kulüp kartına tıklandığında `setActiveClubId` ile kulüp profilini açar.
 * 
 * CONTEXT:
 * Sol menüden (Sidebar) veya alt menüden (BottomNav) "Kulüpler" sekmesine tıklandığında açılır.
 */
import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPin, Star } from 'lucide-react';
import { Button, Avatar, GridSkeleton } from '../ui/UI';
import { ClubLogo } from '../ui/ClubLogo';
import { SportBranch } from '@/types';
import { SPORTS_DATA } from '@/constants';
import { useAuth, useData, useSocial, useSettings } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { useClubStore } from '@/features/clubs/store/useClubStore';
import { cn, formatNumber } from '@/lib/utils';

/**
 * PURPOSE:
 * Kulüpleri listeleme ve filtreleme bileşeni.
 */
export const Clubs: React.FC = () => {
  const { clubs, loading, fetchClubs } = useClubStore();
  const [selectedSport, setSelectedSport] = useState<SportBranch | 'All'>('All');
  const shouldReduceMotion = useReducedMotion();
  const { accentColor, t } = useSettings();
  const { showToast } = useSocial();
  const { openProfile, setActiveClubId, setActiveOverlay } = useUIStore();
  const { currentUser } = useAuth();

  const canCreateClub = currentUser?.role === 'admin' || currentUser?.role === 'owner' || currentUser?.appRole === 'ClubManager';

  useEffect(() => {
    if (clubs.length === 0 && !loading) {
      fetchClubs();
    }
  }, [fetchClubs, clubs.length, loading]);

  const mockClubs = [
    { id: "mock-club-1", name: "Anadolu Aslanları", branch: "Football", location: "Kadıköy, İstanbul", members: 1250, wins: 45, points: 142, isVerified: true, bio: "Amatör ligin efsanesi.", logo: "🦁" },
    { id: "mock-club-2", name: "Potanın Devleri", branch: "Basketball", location: "Beşiktaş, İstanbul", members: 850, wins: 32, points: 98, isVerified: true, bio: "Her hafta düzenli turnuva düzenliyoruz.", logo: "🏀" },
    { id: "mock-club-3", name: "File Sultanları", branch: "Volleyball", location: "Şişli, İstanbul", members: 420, wins: 28, points: 84, isVerified: false, bio: "Voleybol tutkunları burada buluşuyor.", logo: "🏐" },
    { id: "mock-club-4", name: "Kortun Kralları", branch: "Tennis", location: "Sarıyer, İstanbul", members: 210, wins: 15, points: 45, isVerified: false, bio: "Ödüllü tenis kulübü.", logo: "🎾" },
  ];

  const sourceClubs = clubs.length > 0 ? clubs : mockClubs;

  if (loading && clubs.length === 0) {
    return (
      <div className="w-full py-4 space-y-6">
        <div className="flex items-center justify-between px-4 md:px-8">
          <div className="h-8 w-48 bg-white/5 rounded-lg animate-pulse" />
          <div className="h-10 w-32 bg-white/5 rounded-xl animate-pulse" />
        </div>
        <div className="px-4 md:px-8">
           <GridSkeleton items={10} />
        </div>
      </div>
    );
  }

  const filteredTeams = selectedSport === 'All' 
    ? sourceClubs 
    : sourceClubs.filter(t => t.branch === selectedSport);

  return (
    <div className="w-full py-4 space-y-6">
      <div className="flex items-center justify-between px-4 md:px-8">
        <h2 className="font-display text-3xl tracking-wider uppercase">Kulüpler</h2>
        {canCreateClub && (
          <Button variant="primary" size="sm" onClick={() => showToast('Kulüp oluşturma yakında!')}>Kulüp Oluştur</Button>
        )}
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
        {SPORTS_DATA.filter(s => sourceClubs.some(t => t.branch === s.id)).map(sport => (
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

      <div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 px-4 md:px-8"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)'
        }}
      >
        {filteredTeams.map(team => (
          <motion.div
            key={team.id}
            initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, type: "spring", bounce: 0.2 }}
          >
            <ClubCard team={team} onClick={() => { setActiveClubId(team.id); setActiveOverlay('club-details'); }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/**
 * PURPOSE:
 * Kulüp listesinde her bir kulübü temsil eden kart bileşeni.
 * 
 * WHY:
 * Kulübün kapak fotoğrafını, logosunu, adını, istatistiklerini (kimya, galibiyet oranı)
 * ve takipçi sayısını özet bir şekilde göstermek için kullanılır.
 * 
 * HOW:
 * - `team` verisini prop olarak alır.
 * - `videoService` üzerinden kulübün branşına uygun dinamik bir kapak fotoğrafı çeker.
 * - Takip et/Takipten çık işlevini barındırır.
 * - Tıklandığında kulüp profiline gitmek için `onClick` prop'unu tetikler.
 */
const ClubCard: React.FC<{ team: any; onClick: () => void }> = ({ team, onClick }) => {
  const { showToast, getImage, accentColor, currentUser, followClub, unfollowClub } = { ...useSocial(), ...useSettings(), ...useAuth(), ...useData() };
  const [teamPhoto, setTeamPhoto] = useState<string | null>(null);

  React.useEffect(() => {
    const fetchMedia = async () => {
      const photo = await getImage(`${team.branch} team sports stadium`);
      setTeamPhoto(photo);
    };
    fetchMedia();
  }, [team.branch, getImage]);

  const isFollowing = currentUser?.followedClubs?.includes(team.id);

  const handleFollowClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFollowing) {
      unfollowClub(team.id);
    } else {
      followClub(team.id);
    }
  };

  const chemistryScore = 70 + (team.id % 25);
  const winRate = 60 + (team.id % 35);

  const getEmoji = (branch: string) => {
    switch(branch) {
      case 'Football': return '⚽';
      case 'Basketball': return '🏀';
      case 'Tennis': return '🎾';
      case 'Volleyball': return '🏐';
      case 'Padel': return '🎾';
      case 'Table Tennis': return '🏓';
      default: return '🏆';
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="relative group cursor-pointer overflow-hidden cut-corner-sm bg-white/5 border border-white/5 transition-all duration-500 shadow-xl flex flex-col h-full" 
      style={{ '--hover-border': accentColor } as any}
      onClick={onClick}
    >
      {/* Cover Photo Area */}
      <div className="relative h-32 overflow-hidden">
        <img 
          src={teamPhoto || `https://picsum.photos/seed/${team.id}/400/200`} 
          alt={team.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary to-transparent" />
        
        {/* Branch Tag with Emoji */}
        <div className="absolute top-3 right-3 px-3 py-1 bg-white backdrop-blur-md rounded-full shadow-xl flex items-center gap-1.5 border-2" style={{ borderColor: accentColor }}>
          <span className="text-xs">{getEmoji(team.branch)}</span>
          <span className="text-[10px] font-black text-black uppercase tracking-widest">{team.branch}</span>
        </div>

        {/* Popularity Indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-0.5 backdrop-blur-md rounded-full shadow-lg" style={{ backgroundColor: accentColor }}>
          <Star size={10} className="text-black fill-black" />
          <span className="text-[9px] font-black text-black">POPÜLER</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative z-10 p-5 flex-1 flex flex-col">
        {/* Logo and Name Section */}
        <div className="flex items-start gap-4 mb-4 -mt-10">
          <ClubLogo 
            teamName={team.name} 
            fallbackLogo={team.logo} 
            size="lg" 
            className="border-bg-secondary group-hover:rotate-6 transition-transform relative z-20" 
          />
          <div className="pt-10">
            <div className="flex items-center gap-1.5">
              <h3 className="font-display font-bold text-xl text-white transition-colors leading-tight group-hover:text-lime-primary">{team.name}</h3>
              {team.isVerified && (
                <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-[8px] text-white shadow-lg shadow-blue-500/20 shrink-0" title="Tanınmış Kulüp">
                  ✓
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 text-[10px] text-text-primary/40 font-bold uppercase tracking-wider">
              <MapPin size={10} />
              {team.location || 'Istanbul, TR'}
            </div>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-xs text-text-primary/60 line-clamp-2 mb-4 italic">
          {team.bio || "Şehrin en dinamik takımı! Yeni yetenekler arıyoruz ve her hafta düzenli maçlar yapıyoruz."}
        </p>

        {/* Stats Grid - Prominent Data (Reverse Contrast) */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-white p-2.5 rounded-2xl text-center shadow-lg group-hover:bg-opacity-95 transition-all transform group-hover:scale-105 duration-300">
            <div className="text-base font-black text-black leading-none mb-1">{formatNumber(team.members)}</div>
            <div className="text-[9px] text-black/70 uppercase font-black tracking-tighter">Üye</div>
          </div>
          <div className="bg-white p-2.5 rounded-2xl text-center shadow-lg group-hover:bg-opacity-95 transition-all transform group-hover:scale-105 duration-300">
            <div className="text-base font-black text-black leading-none mb-1">{formatNumber(team.wins)}</div>
            <div className="text-[9px] text-black/70 uppercase font-black tracking-tighter">Galibiyet</div>
          </div>
          <div className="bg-white p-2.5 rounded-2xl text-center shadow-lg group-hover:bg-opacity-95 transition-all transform group-hover:scale-105 duration-300">
            <div className="text-base font-black text-black leading-none mb-1">{formatNumber(team.points)}</div>
            <div className="text-[9px] text-black/70 uppercase font-black tracking-tighter">Puan</div>
          </div>
        </div>

        {/* Form and Followers */}
        <div className="flex items-center justify-between mb-5 mt-auto">
          <div className="flex flex-col gap-1">
            <span className="text-[8px] text-white/40 uppercase font-bold">Son Form</span>
            <div className="flex gap-1">
              {['W', 'W', 'L', 'W', 'D'].map((res, i) => (
                <div key={i} className={cn(
                  "w-4 h-4 rounded-sm flex items-center justify-center text-[8px] font-bold",
                  res === 'W' ? "bg-green-500 text-white" : res === 'L' ? "bg-red-500 text-white" : "bg-gray-500 text-white"
                )}>
                  {res}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[8px] text-white/40 uppercase font-bold">Taraftar</span>
            <div className="flex -space-x-2">
              {[...Array(3)].map((_, i) => (
                <Avatar key={i} src={`https://i.pravatar.cc/100?u=club${team.id}${i}`} size="xs" className="border-2 border-bg-secondary" />
              ))}
              <div className="w-6 h-6 rounded-full bg-bg-card border border-white/10 flex items-center justify-center text-[8px] font-bold text-white/60">
                +12
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Button 
          variant={isFollowing ? "secondary" : "primary"} 
          size="sm" 
          className={cn(
            "w-full h-10 text-[10px] font-black uppercase tracking-widest shadow-lg transition-all duration-300",
            !isFollowing ? "text-black" : "text-white"
          )}
          style={!isFollowing ? { backgroundColor: accentColor, boxShadow: `0 10px 15px -3px ${accentColor}33` } : {}}
          onClick={handleFollowClick}
        >
          {isFollowing ? 'Taraftarlıktan Çık' : 'Taraftar Ol'}
        </Button>
      </div>

      {/* Hover Decorative Glow */}
      <div 
        className="absolute -bottom-10 -right-10 w-32 h-32 blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-full"
        style={{ backgroundColor: accentColor }}
      />
    </motion.div>
  );
};

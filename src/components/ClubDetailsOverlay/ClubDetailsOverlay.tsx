import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from '@/components/ui/UI';
import { Trophy, ChevronLeft, Calendar, FileText, Medal, Users, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ContentRenderer } from '@/components/ContentRenderer/ContentRenderer';

export const ClubDetailsOverlay: React.FC = () => {
  const { 
    activeClubId, 
    setActiveClubId, 
    clubs, 
    accentColor, 
    currentUser, 
    followClub, 
    unfollowClub,
    requestClubMembership,
    leaveClubMembership,
    posts,
    setActiveOverlay
  } = useAppContext();

  const [activeTab, setActiveTab] = useState<'info' | 'posts' | 'achievements'>('info');

  if (!activeClubId) return null;

  const club = clubs.find(c => c.id === activeClubId);
  if (!club) return null;

  const isFollowing = currentUser?.followedClubs?.includes(club.id);
  const membership = currentUser?.clubMemberships?.find((m: any) => m.clubId === club.id);
  const isMember = !!membership;
  const membershipStatus = membership?.status;

  const handleFollowClick = () => {
    if (isFollowing) {
      unfollowClub(club.id);
    } else {
      followClub(club.id);
    }
  };

  const handleJoinClick = () => {
    if (isMember) {
      leaveClubMembership(club.id);
    } else {
      requestClubMembership(club.id);
    }
  };

  // Simulated data for achievements
  const achievements = [
    { year: 2023, title: 'Şampiyon', event: 'Ulusal Lig', type: 'trophy' },
    { year: 2022, title: 'Finalist', event: 'Bölgesel Kupa', type: 'medal' },
    { year: 2024, title: 'Çeyrek Final', event: 'Avrupa Şampiyonası', type: 'star' }
  ];

  // Group by year
  const groupedAchievements = achievements.reduce((acc, curr) => {
    if (!acc[curr.year]) acc[curr.year] = [];
    acc[curr.year].push(curr);
    return acc;
  }, {} as any);

  // Get club posts
  const clubPosts = posts.filter(p => p.clubId === club.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-[100] w-full h-full flex flex-col overflow-y-auto no-scrollbar bg-bg-sidebar"
      >
        <div className="relative w-full h-48 md:h-64 shrink-0">
          <img 
            src={`https://picsum.photos/seed/${club.id}/800/400`} 
            alt={club.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary to-transparent" />
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-4 left-4 bg-black/50 hover:bg-black text-white rounded-full z-10"
            onClick={() => setActiveClubId(null)}
          >
            <ChevronLeft />
          </Button>
        </div>

        <div className="px-6 md:px-8 relative -mt-16 z-20 shrink-0">
          <div className="flex justify-between items-end mb-4">
            <Avatar 
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${club.name}`} 
              size="xl" 
              className="border-4 border-bg-secondary bg-bg-secondary w-24 h-24 shadow-2xl"
            />
            <div className="flex items-center gap-2 mb-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setActiveOverlay('club-chat')}
              >
                <Users size={16} className="mr-2" />
                Sohbeti Aç
              </Button>
              <Button 
                variant={isFollowing ? 'secondary' : 'primary'} 
                size="sm"
                onClick={handleFollowClick}
                style={!isFollowing ? { backgroundColor: accentColor } : {}}
              >
                <Star size={16} className="mr-2" />
                {isFollowing ? 'Taraftarlıktan Çık' : 'Taraftar Ol'}
              </Button>
              <Button 
                variant={isMember ? 'outline' : 'primary'} 
                size="sm"
                onClick={handleJoinClick}
                style={!isMember && isFollowing ? { backgroundColor: accentColor } : {}}
              >
                <Users size={16} className="mr-2" />
                {isMember ? (membershipStatus === 'pending' ? 'İstek Gönderildi' : 'Üyelikten Ayrıl') : 'Kulübe Üye Ol'}
              </Button>
            </div>
          </div>

          <div className="mb-6">
            <h1 className="text-3xl font-display font-black tracking-tight">{club.name}</h1>
            <p className="text-text-primary/60 text-sm mt-1">{club.branch} Kategorisi</p>
            <p className="text-text-primary mt-4 max-w-lg leading-relaxed">
              {club.name}, köklü tarihi ve yenilikçi oyun anlayışıyla {club.branch} camiasına yön veren lider kulüplerden biridir.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-text-primary/10 mb-6 px-2">
            {['info', 'achievements', 'posts'].map((t) => (
              <button 
                key={t}
                onClick={() => setActiveTab(t as any)}
                className={cn(
                  "pb-3 text-sm font-bold uppercase tracking-wider transition-colors relative",
                  activeTab === t ? "text-text-primary" : "text-text-primary/40 hover:text-text-primary/80"
                )}
              >
                {t === 'info' && 'Bilgi'}
                {t === 'achievements' && 'Başarılar'}
                {t === 'posts' && 'Akış'}
                {activeTab === t && (
                  <motion.div 
                    layoutId="clubTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-1 rounded-t-full"
                    style={{ backgroundColor: accentColor }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 px-6 md:px-8 pb-8 max-w-5xl">
          {activeTab === 'info' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-text-primary/5 p-6 rounded-2xl border border-text-primary/5">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-text-primary/10 pb-2">
                  <FileText size={18} /> Detaylı Bilgi
                </h3>
                <p className="text-text-primary/80 leading-relaxed text-sm">
                  Biz {club.name} olarak rekabetçi arenada kendimizi kanıtlamayı ve genç yetenekleri sektöre kazandırmayı hedefliyoruz. Yeni sezonda şampiyonluk umuduyla teknik direktörümüzle yoğun bir antrenman programındayız.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-text-primary/20 before:to-transparent animate-in fade-in slide-in-from-bottom-4 duration-500">
              {Object.keys(groupedAchievements).sort((a,b) => Number(b) - Number(a)).map(year => (
                <div key={year} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-bg-sidebar bg-white text-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow" style={{ color: accentColor }}>
                    <Calendar size={16} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-text-primary/10 bg-text-primary/5 shadow-xl">
                    <span className="font-display text-2xl font-black mb-1 opacity-80" style={{ color: accentColor }}>{year}</span>
                    <div className="space-y-2 mt-2">
                      {groupedAchievements[year].map((ach: any, idx: number) => (
                        <div key={idx} className="flex flex-col gap-1">
                          <span className="text-text-primary font-bold flex items-center gap-2">
                            {ach.type === 'trophy' && <Trophy size={14} className="text-yellow-400" />}
                            {ach.type === 'medal' && <Medal size={14} className="text-gray-400" />}
                            {ach.type === 'star' && <Star size={14} className="text-orange-400" />}
                            {ach.title}
                          </span>
                          <span className="text-xs text-text-primary/60">{ach.event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'posts' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {clubPosts.length > 0 ? clubPosts.map(post => (
                <ContentRenderer key={post.id} item={post} accentColor={accentColor} />
              )) : (
                <div className="py-12 text-center text-text-primary/40 flex flex-col items-center">
                  <Trophy size={48} className="mb-4 opacity-20" />
                  <p>Bu kulüp henüz bir şey paylaşmadı.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

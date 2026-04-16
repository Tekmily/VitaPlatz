/**
 * PURPOSE:
 * Seçilen bir kulübün detaylı profilini gösteren tam ekran overlay bileşeni.
 * 
 * WHY:
 * Kullanıcıların kulüp hakkında bilgi almasını, üyelerini görmesini, kimya skorunu
 * incelemesini ve kulübe katılma/takip etme istekleri göndermesini sağlar.
 * 
 * HOW:
 * - `team` prop'u ile gösterilecek kulüp verisini alır.
 * - `activeTab` state'i ile Hakkında, Fotoğraflar, Üyeler gibi alt sekmeleri yönetir.
 * - `ClubChemistryMeter` bileşeni ile kulübün takım kimyasını görselleştirir.
 * - `requestClubMembership` ve `followClub` gibi context fonksiyonları ile etkileşimleri yönetir.
 * 
 * CONTEXT:
 * `Clubs` sekmesinden bir kulüp kartına tıklandığında açılır.
 */
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, Users, Trophy, Star, MapPin, Calendar, MessageSquare, Heart, ChevronRight, UserPlus, Camera } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button } from '../ui/UI';
import { ClubLogo } from '../ui/ClubLogo';
import { cn } from '@/lib/utils';
import { ClubChemistryMeter } from '../ClubChemistry/ClubChemistryMeter';

interface ClubProfileProps {
  team: any;
  onClose: () => void;
}

/**
 * PURPOSE:
 * Kulüp profil bileşeni.
 */
export const ClubProfile: React.FC<ClubProfileProps> = ({ team, onClose }) => {
  const { showToast, currentUser, accentColor, t, requestClubMembership, leaveClubMembership, followClub, unfollowClub, setActiveProfileUserId, setActiveOverlay } = useAppContext();
  const [activeTab, setActiveTab] = React.useState<'about' | 'photos' | 'members' | 'reviews' | 'followers'>('about');
  
  const membership = currentUser.clubMemberships?.find(m => m.clubId === team.id);
  const isFollowing = currentUser.followedClubs?.includes(team.id);

  const handleJoinRequest = () => {
    if (!membership) {
      requestClubMembership(team.id);
    } else if (membership.status === 'pending') {
      leaveClubMembership(team.id);
      showToast('Üyelik isteği iptal edildi');
    } else if (membership.status === 'joined') {
      leaveClubMembership(team.id);
      showToast('Kulüpten ayrıldınız');
    }
  };

  const handleFollowToggle = () => {
    if (isFollowing) {
      unfollowClub(team.id);
    } else {
      followClub(team.id);
    }
  };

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

  const tabs = [
    { id: 'about', label: 'Hakkında', icon: Shield },
    { id: 'photos', label: 'Fotoğraflar', icon: Camera },
    { id: 'members', label: 'Üyeler', icon: Users },
    { id: 'reviews', label: 'Değerlendirmeler', icon: Star },
    { id: 'followers', label: 'Taraftarlar', icon: Users },
  ];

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
        className="modal-content max-w-2xl h-[90vh] sm:h-[85vh] flex flex-col overflow-hidden"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 30%, var(--bg-card))` }}
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 sm:hidden absolute top-0 z-10">
          <div className="w-12 h-1.5 bg-text-primary/20 rounded-full" />
        </div>

        {/* Header Cover */}
        <div className="relative h-56 shrink-0">
          <img 
            src={`https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80`} 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute top-4 right-4 flex gap-2 z-20">
            <button 
              onClick={onClose}
              className="w-10 h-10 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Profile Info Overlay */}
          <div className="absolute bottom-0 left-0 w-full p-6 flex items-end gap-6">
            <ClubLogo 
              teamName={team.name} 
              fallbackLogo={team.logo} 
              size="xl" 
              className="border-4 border-white/10 relative z-10" 
            />
            <div className="flex-1 pb-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{getEmoji(team.branch)}</span>
                <h2 className="text-3xl font-display font-black text-white italic uppercase tracking-tighter leading-none">
                  {team.name}
                </h2>
                {team.isVerified && (
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white shadow-lg shadow-blue-500/20 shrink-0" title="Tanınmış Kulüp">
                    ✓
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4 text-xs font-bold text-white/60 uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><MapPin size={12} style={{ color: accentColor }} /> {team.location || 'Istanbul, TR'}</span>
                <span className="flex items-center gap-1.5"><Trophy size={12} className="text-orange-500" /> {team.wins} Galibiyet</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-black/20">
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-lg font-black text-white leading-none">{team.members}</div>
              <div className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Üye</div>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="text-center">
              <div className="text-lg font-black text-white leading-none">1.2K</div>
              <div className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Taraftar</div>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="text-center">
              <div className="text-lg font-black leading-none" style={{ color: accentColor }}>{team.points}</div>
              <div className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Puan</div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant={isFollowing ? "secondary" : "primary"} 
              className="px-6 h-10 font-black uppercase italic tracking-tighter"
              style={!isFollowing ? { backgroundColor: accentColor } : {}}
              onClick={handleFollowToggle}
            >
              {isFollowing ? 'Taraftarlıktan Çık' : 'Taraftar Ol'}
            </Button>
            <Button 
              variant={!membership ? "primary" : membership.status === 'pending' ? "warning" : "secondary"} 
              className={cn(
                "px-8 h-10 font-black uppercase italic tracking-tighter",
                membership?.status === 'pending' ? "bg-yellow-500 text-black hover:bg-yellow-400" : ""
              )}
              style={!membership ? { backgroundColor: accentColor } : {}}
              onClick={handleJoinRequest}
            >
              {!membership ? 'Üye Ol' : membership.status === 'pending' ? 'İstek Gönderildi' : 'Üyelikten Çık'}
            </Button>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex border-b border-white/5 px-4 bg-black/10 overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-4 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative flex items-center gap-2 shrink-0",
                activeTab === tab.id ? "" : "text-white/40 hover:text-white/60"
              )}
              style={activeTab === tab.id ? { color: accentColor } : {}}
            >
              <tab.icon size={14} />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute bottom-0 left-0 w-full h-1" 
                  style={{ backgroundColor: accentColor }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-6">
          <AnimatePresence mode="wait">
            {activeTab === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-10"
              >
                {/* History & Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase italic tracking-tight flex items-center gap-2">
                      <div className="w-1.5 h-6" style={{ backgroundColor: accentColor }} />
                      Kulüp Tarihçesi
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      2023 yılında bir grup spor tutkunu tarafından kurulan {team.name}, kısa sürede şehrin en prestijli topluluklarından biri haline geldi. Misyonumuz, her seviyeden sporcuyu bir araya getirerek profesyonel bir ortamda gelişimlerini desteklemektir.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <ClubChemistryMeter club={team} size="md" />
                  </div>
                </div>

                {/* History Tree / Timeline */}
                <div className="space-y-6">
                  <h3 className="text-lg font-black uppercase italic tracking-tight flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-cyan-400" />
                    Kulüp Tarih Ağacı
                  </h3>
                  <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                    {[
                      { year: '2023', title: 'Kulüp Kuruluşu', desc: '12 kurucu üye ile Istanbul\'da ilk adımlar atıldı.', icon: Shield, color: 'accent' },
                      { year: '2024', title: 'İlk Şampiyonluk', desc: 'Yerel ligde namağlup şampiyonluk elde edildi.', icon: Trophy, color: 'text-orange-500' },
                      { year: '2025', title: 'Kadro Genişlemesi', desc: 'Aktif üye sayısı 50\'ye ulaştı, 3 yeni branş eklendi.', icon: Users, color: 'text-cyan-400' },
                      { year: '2026', title: 'Yönetim Değişimi', desc: 'Yeni yönetim kurulu ile profesyonelleşme süreci başladı.', icon: Star, color: 'text-purple-400' },
                    ].map((item, idx) => (
                      <div key={idx} className="relative">
                        <div className={cn("absolute -left-[29px] top-1 w-6 h-6 rounded-full bg-bg-card border-2 border-white/10 flex items-center justify-center z-10 shadow-lg", item.color === 'accent' ? "" : item.color)} style={item.color === 'accent' ? { color: accentColor } : {}}>
                          <item.icon size={12} />
                        </div>
                        <div className="bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition-all group">
                          <div className="flex items-center justify-between mb-1">
                            <span className={cn("text-xs font-black tracking-widest", item.color === 'accent' ? "" : item.color)} style={item.color === 'accent' ? { color: accentColor } : {}}>{item.year}</span>
                            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <ChevronRight size={14} />
                            </div>
                          </div>
                          <h4 className="text-sm font-bold text-white mb-1">{item.title}</h4>
                          <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Management */}
                <div className="space-y-6">
                  <h3 className="text-lg font-black uppercase italic tracking-tight flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-purple-500" />
                    Yönetim Kadrosu
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { id: '1', name: 'Ahmet Yılmaz', role: 'Başkan', avatar: 'https://i.pravatar.cc/150?u=admin1' },
                      { id: '3', name: 'Sude Kaya', role: 'Genel Sekreter', avatar: 'https://i.pravatar.cc/150?u=admin2' },
                      { id: '2', name: 'Can Özkan', role: 'Sportif Direktör', avatar: 'https://i.pravatar.cc/150?u=admin3' },
                    ].map((admin, idx) => (
                      <div 
                        key={idx} 
                        className="bg-white/5 border border-white/5 p-4 rounded-2xl flex flex-col items-center text-center gap-3 cursor-pointer hover:bg-white/10 transition-all group"
                        onClick={() => {
                          setActiveProfileUserId(admin.id);
                          setActiveOverlay('profile');
                        }}
                      >
                        <Avatar src={admin.avatar} size="md" className="group-hover:scale-110 transition-transform" />
                        <div>
                          <div className="text-xs font-bold text-white transition-colors group-hover:text-[var(--accent-color)]" style={{ '--accent-color': accentColor } as any}>{admin.name}</div>
                          <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{admin.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'photos' && (
              <motion.div
                key="photos"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-3"
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-white/5 group relative cursor-pointer">
                    <img 
                      src={`https://picsum.photos/seed/team-gallery-${i}/400/400`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      alt="Gallery"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Star size={24} className="text-white" />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'members' && (
              <motion.div
                key="members"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-3"
              >
                {[
                  { id: '1', name: 'Yusuf Tekmil', role: 'Kaptan', level: 'Pro', avatar: 'https://i.pravatar.cc/150?u=yusuf' },
                  { id: '4', name: 'Emre Can', role: 'Oyuncu', level: 'Adv', avatar: 'https://i.pravatar.cc/150?u=emre' },
                  { id: '6', name: 'Mert Demir', role: 'Oyuncu', level: 'Int', avatar: 'https://i.pravatar.cc/150?u=mert' },
                  { id: '2', name: 'Ali Vefa', role: 'Oyuncu', level: 'Pro', avatar: 'https://i.pravatar.cc/150?u=ali' },
                  { id: '3', name: 'Selin Su', role: 'Oyuncu', level: 'Adv', avatar: 'https://i.pravatar.cc/150?u=selin' },
                ].map((member, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer group"
                    onClick={() => {
                      setActiveProfileUserId(member.id);
                      setActiveOverlay('profile');
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <Avatar src={member.avatar} size="md" className="group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="text-sm font-bold text-white transition-colors group-hover:text-[var(--accent-color)]" style={{ '--accent-color': accentColor } as any}>{member.name}</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{member.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-xs font-black" style={{ color: accentColor }}>{member.level}</div>
                        <div className="text-[8px] text-white/40 uppercase font-bold">Seviye</div>
                      </div>
                      <ChevronRight size={16} className="text-white/20 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* Rating Summary */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl flex items-center justify-between">
                  <div>
                    <div className="text-5xl font-black text-white italic tracking-tighter">4.8</div>
                    <div className="flex gap-1 my-2">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} className={i < 4 ? "text-yellow-400 fill-yellow-400" : "text-white/20"} />)}
                    </div>
                    <div className="text-xs text-white/40 font-bold uppercase tracking-widest">128 Değerlendirme</div>
                  </div>
                  <Button variant="primary" size="sm" onClick={() => showToast('Yorum yapma yakında!')}>Yorum Yap</Button>
                </div>

                {/* Reviews List */}
                <div className="space-y-4">
                  {[
                    { user: 'Kaan Demir', rating: 5, text: 'Harika bir topluluk, antrenmanlar çok verimli geçiyor.', time: '2 gün önce' },
                    { user: 'Selin Yılmaz', rating: 4, text: 'Yönetim çok ilgili, sahalar her zaman hazır.', time: '1 hafta önce' },
                  ].map((review, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <Avatar src={`https://i.pravatar.cc/150?u=rev${idx}`} size="sm" />
                          <div>
                            <div className="text-xs font-bold text-white">{review.user}</div>
                            <div className="text-[10px] text-white/40">{review.time}</div>
                          </div>
                        </div>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => <Star key={i} size={10} className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-white/20"} />)}
                        </div>
                      </div>
                      <p className="text-xs text-white/70 leading-relaxed italic">"{review.text}"</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'followers' && (
              <motion.div
                key="followers"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-2 gap-4"
              >
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-all cursor-pointer group">
                    <Avatar src={`https://i.pravatar.cc/150?u=follower${i}`} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-white truncate transition-colors group-hover:text-[var(--accent-color)]" style={{ '--accent-color': accentColor } as any}>Taraftar {i + 1}</div>
                      <div className="text-[9px] text-white/40 uppercase tracking-widest font-bold">@user_{i}</div>
                    </div>
                    <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
                      <UserPlus size={14} className="text-white/40" />
                    </Button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

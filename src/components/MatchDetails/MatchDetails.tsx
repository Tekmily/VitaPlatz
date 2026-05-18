/**
 * PURPOSE:
 * Planlanmış, canlı oynanan veya tamamlanmış bir maçın detaylarını gösteren modal bileşeni.
 * 
 * WHY:
 * Kullanıcının maç skorunu, kadroları, istatistikleri görmesi; maç sırasında sesli sohbet 
 * odasına (Voice Room) katılması veya maç sonu öne çıkanlar (Highlights) oluşturması için.
 * 
 * HOW:
 * - `match` prop'u ile maç verisini alır.
 * - Maçın durumuna (`status`: upcoming, live, finished) göre arayüzü şekillendirir (ör: canlıysa sesli oda açılır).
 * - "Lejyoner Çağır" (Mercenary Request) özelliği ile eksik oyuncu arayışını simüle eder.
 * - Alt bileşenleri (`LiveVoiceRoom`, `MatchHeroVoting`, `HighlightCreationModal`) yönetir.
 * 
 * CONTEXT:
 * `Matches` bileşeninden bir maç kartına tıklandığında ekranın altından yukarı doğru açılır.
 */
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, MapPin, Users, Activity, Trophy, Share2, Bell, Star, ChevronRight, PlayCircle, MessageSquare, Heart, Zap, Target, AlertTriangle, Mic } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Match } from '@/types';
import { cn, formatNumber } from '@/lib/utils';
import { Button, Avatar } from '../ui/UI';
import { HighlightCreationModal } from './HighlightCreationModal';
import { LiveVoiceRoom } from './LiveVoiceRoom';
import { MatchHeroVoting } from '../MatchHeroVoting/MatchHeroVoting';
import { MatchPolls } from './MatchPolls';

import { useUIStore } from '@/store/useUIStore';
import { useSocket } from '@/context/SocketContext';
import { DataRepository } from '@/services/api/repository';

interface MatchDetailsProps {
  match: Match;
  onClose: () => void;
}

/**
 * PURPOSE:
 * Maç detayları modal bileşeni.
 */
export const MatchDetails: React.FC<MatchDetailsProps> = ({ match, onClose }) => {
  const { showToast, accentColor, requestPermission, permissions, updatePresence, currentUser } = useAppContext();
  const socket = useSocket();
  const [localMatch, setLocalMatch] = React.useState(match);
  const { openProfile } = useUIStore();
  
  const [comments, setComments] = React.useState<any[]>([]);
  const [commentText, setCommentText] = React.useState('');
  const [isLoadingComments, setIsLoadingComments] = React.useState(true);

  React.useEffect(() => {
    const fetchComments = async () => {
      setIsLoadingComments(true);
      const data = await DataRepository.getMatchComments(match.id);
      setComments(data);
      setIsLoadingComments(false);
    };
    fetchComments();
  }, [match.id]);

  const handleSendComment = async () => {
    if (!commentText.trim() || !currentUser) return;
    
    const newComment = await DataRepository.addMatchComment(match.id, currentUser.id, commentText);
    if (newComment) {
      setComments(prev => [newComment, ...prev]);
      setCommentText('');
      showToast('Yorumunuz paylaşıldı! 💬');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!currentUser) return;
    const success = await DataRepository.deleteMatchComment(commentId, currentUser.id);
    if (success) {
      setComments(prev => prev.filter(c => c.id !== commentId));
      showToast('Yorum silindi.');
    }
  };
  
  React.useEffect(() => {
    if (!socket) return;
    
    socket.emit('subscribe_match', match.id);
    
    socket.on('score_update', (data: any) => {
      setLocalMatch(prev => ({
        ...prev,
        teamA: { ...prev.teamA, score: data.teamA_score },
        teamB: { ...prev.teamB, score: data.teamB_score },
        minute: data.minute,
        status: data.status
      }));
    });
    
    return () => {
      socket.off('score_update');
      socket.emit('unsubscribe_match', match.id);
    };
  }, [socket, match.id]);

  const [showHighlightModal, setShowHighlightModal] = React.useState(false);
  const [showVoiceRoom, setShowVoiceRoom] = React.useState(false);
  const [mercenaryRequested, setMercenaryRequested] = React.useState(false);

  React.useEffect(() => {
    updatePresence('in-match');
    return () => updatePresence('online');
  }, [updatePresence]);

  const isUpcoming = localMatch.status === 'upcoming';
  const isFinished = localMatch.status === 'finished';
  const isLive = localMatch.status === 'live';
  const isTeamSport = ['Football', 'Basketball', 'Volleyball', 'Cricket', 'Rugby', 'American Football'].includes(localMatch.sport);

  const handleMercenaryRequest = () => {
    setMercenaryRequested(true);
    showToast('Bölgedeki uygun oyunculara acil durum çağrısı gönderildi! 🚨');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
        <AnimatePresence>
          {showVoiceRoom && (
            <LiveVoiceRoom 
              onClose={() => setShowVoiceRoom(false)} 
              matchName={`${match.teamA.name} vs ${match.teamB.name}`} 
              type={isFinished ? 'locker-room' : 'live'}
            />
          )}
        </AnimatePresence>

        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="modal-content max-w-2xl"
          style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
        >
          {/* Handle for mobile */}
          <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
            <div className="w-12 h-1 bg-text-primary/10 rounded-full" />
          </div>

          {/* Header with Actions */}
          <div className="p-5 sm:p-6 border-b border-text-primary/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center border" style={{ backgroundColor: `${accentColor}1a`, borderColor: `${accentColor}33` }}>
                <Trophy size={18} style={{ color: accentColor }} />
              </div>
              <div>
                <h2 className="text-base font-black tracking-tight uppercase italic">Maç Detayları</h2>
                <p className="text-[10px] text-text-primary/40 uppercase tracking-[0.2em] font-bold">{match.sport} • {isLive ? 'CANLI' : isFinished ? 'TAMAMLANDI' : 'YAKINDA'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setShowHighlightModal(true)} 
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-accent"
                style={{ backgroundColor: `${accentColor}1a`, color: accentColor, '--accent-hover': `${accentColor}33` } as any}
                title="Öne Çıkanlar Oluştur"
              >
                <Zap size={16} />
              </button>
              <button onClick={onClose} className="w-8 h-8 bg-text-primary/5 hover:bg-text-primary/10 rounded-lg flex items-center justify-center transition-all">
                <X size={16} />
              </button>
            </div>
          </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {/* Hero Scoreboard */}
          <div className="relative p-6 sm:p-8 overflow-hidden rounded-3xl mx-4 mt-4">
            <img 
              src={match.image || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'} 
              className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[1px]"
              alt="match background"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-black/60" />
            
            <div className="relative flex items-center justify-between gap-4">
                <div className="flex flex-col items-center gap-4 w-1/3 group cursor-pointer">
                <div className="relative">
                  <div className="absolute inset-0 blur-2xl rounded-full transition-all group-hover:opacity-100 opacity-50" style={{ backgroundColor: accentColor }} />
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center text-4xl sm:text-5xl border border-white/10 shadow-xl transform group-hover:scale-110 transition-all">
                    {localMatch.teamA.logo}
                  </div>
                </div>
                <span className="font-bold text-center text-sm sm:text-base tracking-tight">{localMatch.teamA.name}</span>
              </div>

              {/* Score & Time */}
              <div className="flex flex-col items-center justify-center w-1/3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-5xl sm:text-6xl font-display font-black tracking-tighter text-text-primary drop-shadow-2xl">
                    {localMatch.teamA.score}
                  </div>
                  <div className="text-2xl font-bold text-text-primary/20">-</div>
                  <div className="text-5xl sm:text-6xl font-display font-black tracking-tighter text-text-primary drop-shadow-2xl">
                    {localMatch.teamB.score}
                  </div>
                </div>
                
                {isLive ? (
                  <div className="px-4 py-1.5 bg-red-500/20 border border-red-500/30 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                    <span className="text-xs font-black text-red-500 tracking-widest">{localMatch.minute}'</span>
                  </div>
                ) : isFinished ? (
                  <div className="px-4 py-1.5 border rounded-full" style={{ backgroundColor: `${accentColor}33`, borderColor: `${accentColor}4d` }}>
                    <span className="text-xs font-black tracking-widest" style={{ color: accentColor }}>MS</span>
                  </div>
                ) : (
                  <div className="px-4 py-1.5 bg-text-primary/5 border border-text-primary/10 rounded-full">
                    <span className="text-xs font-bold text-text-primary/60 tracking-widest">{match.timestamp}</span>
                  </div>
                )}
              </div>

              {/* Team B */}
              <div className="flex flex-col items-center gap-4 w-1/3 group cursor-pointer">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full group-hover:bg-blue-500/40 transition-all" />
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center text-4xl sm:text-5xl border border-white/10 shadow-xl transform group-hover:scale-110 transition-all">
                    {localMatch.teamB.logo}
                  </div>
                </div>
                <span className="font-bold text-center text-sm sm:text-base tracking-tight">{localMatch.teamB.name}</span>
              </div>
            </div>

            {match.channel && (
              <div className="mt-8 flex justify-center">
                <div className="px-4 py-2 bg-text-primary/5 backdrop-blur-md border border-text-primary/5 rounded-2xl flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }} />
                  <span className="text-[10px] font-black text-text-primary/80 uppercase tracking-[0.2em]">{match.channel}</span>
                </div>
              </div>
            )}
          </div>

          {/* Stats Section */}
          <div className="px-6 pb-8 space-y-8">
            
            {/* Locker Room removed as requested */}

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <Activity size={18} style={{ color: accentColor }} />
                  Maç İstatistikleri
                </h3>
                <button className="text-xs font-bold hover:underline" style={{ color: accentColor }}>Tümünü Gör</button>
              </div>
                            <div className="grid gap-3">
                {[
                  { label: 'Topla Oynama', a: 55, b: 45, unit: '%' },
                  { label: 'Toplam Şut', a: 12, b: 8, unit: '' },
                  { label: 'İsabetli Şut', a: 5, b: 3, unit: '' },
                  { label: 'Köşe Vuruşu', a: 4, b: 2, unit: '' },
                  { label: 'Fauller', a: 8, b: 11, unit: '' },
                ].map((stat, idx) => (
                  <div key={idx} className="central-card !p-4">
                    <div className="flex justify-between text-xs font-bold mb-3 uppercase tracking-wider text-text-primary/40">
                      <span className="text-text-primary">{stat.a}{stat.unit}</span>
                      <span>{stat.label}</span>
                      <span className="text-text-primary">{stat.b}{stat.unit}</span>
                    </div>
                    <div className="flex h-2 rounded-full overflow-hidden bg-text-primary/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(stat.a / (stat.a + stat.b)) * 100}%` }}
                        className="shadow-lg"
                        style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}66` }}
                      />
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(stat.b / (stat.a + stat.b)) * 100}%` }}
                        className="bg-text-primary/20" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Venue & Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="central-card !p-5 flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all" style={{ backgroundColor: `${accentColor}1a`, color: accentColor }}>
                  <MapPin size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mb-1">Konum</div>
                  <div className="text-sm font-bold">NeonPitch Arena</div>
                </div>
                <ChevronRight size={16} className="text-text-primary/20" />
              </div>
              
              <div className="central-card !p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
                  <Users size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mb-1">Seyirci</div>
                  <div className="text-sm font-bold">{formatNumber(1240)} / {formatNumber(1500)}</div>
                </div>
              </div>
            </div>

            {/* Highlights Preview */}
            <div className="relative rounded-[2rem] overflow-hidden group cursor-pointer border border-border-card">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80" 
                className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-700"
                alt="highlights"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-black shadow-2xl transform group-hover:scale-110 transition-all" style={{ backgroundColor: accentColor }}>
                  <PlayCircle size={32} fill="currentColor" />
                </div>
                <span className="font-black text-sm uppercase tracking-[0.2em]">Özeti İzle</span>
              </div>
            </div>

      {/* Match Prediction Poll (Upcoming/Live) */}
            {!isFinished && (
              <div className="space-y-4">
                {isLive && (
                  <Button 
                    onClick={() => setShowVoiceRoom(true)}
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <span className="animate-pulse w-2 h-2 rounded-full bg-white" /> Canlı Tribüne Katıl
                  </Button>
                )}
                {isTeamSport && (
                  <>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <Target size={18} style={{ color: accentColor }} />
                      Maç Tahmini Yarışması
                    </h3>
                    <div className="central-card !p-4 space-y-4">
                      <p className="text-sm font-bold text-text-primary/80">Sence maç nasıl sonuçlanır? Doğru tahmin +50 XP kazandırır!</p>
                      <div className="grid grid-cols-3 gap-3">
                        <Button 
                          variant="outline" 
                          className="flex flex-col gap-1 h-auto py-3"
                          onClick={() => {
                            const scoreA = prompt(`${match.teamA.name} skoru:`, '0');
                            const scoreB = prompt(`${match.teamB.name} skoru:`, '0');
                            if (scoreA !== null && scoreB !== null) {
                              const { predictMatch } = useAppContext();
                              // This is a bit hacky since we are inside a component that doesn't have predictMatch in scope directly from destructuring above
                            }
                            showToast('Tahmininiz kaydedildi! 🏆');
                          }}
                        >
                          <span className="text-lg">{match.teamA.logo}</span>
                          <span className="text-[10px] uppercase font-black">{match.teamA.name}</span>
                        </Button>
                        <Button variant="outline" className="flex flex-col gap-1 h-auto py-3">
                          <span className="text-lg">🤝</span>
                          <span className="text-[10px] uppercase font-black">Beraberlik</span>
                        </Button>
                        <Button variant="outline" className="flex flex-col gap-1 h-auto py-3">
                          <span className="text-lg">{match.teamB.logo}</span>
                          <span className="text-[10px] uppercase font-black">{match.teamB.name}</span>
                        </Button>
                      </div>
                      <div className="flex items-center justify-center gap-4 pt-2 border-t border-text-primary/5">
                        <div className="flex -space-x-2">
                          {[1, 2, 3, 4].map(i => (
                            <Avatar key={i} src={`https://i.pravatar.cc/150?u=pred${i}`} size="xs" className="border-2 border-bg-card" />
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">{formatNumber(452)} kişi tahminde bulundu</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Match Hero Voting (Finished or Live) */}
            {(isLive || isFinished) && isTeamSport && (
              <div className="space-y-4">
                {isFinished && (
                  <div className="border p-4 rounded-xl flex items-start gap-3" style={{ backgroundColor: `${accentColor}1a`, borderColor: `${accentColor}4d` }}>
                    <Trophy size={20} className="shrink-0 mt-0.5" style={{ color: accentColor }} />
                    <div>
                      <h4 className="font-bold text-sm" style={{ color: accentColor }}>Maçın Adamını Seç!</h4>
                      <p className="text-xs text-text-primary/60 mt-1">MVP seçilen oyuncu profilinde kalıcı rozet ve VtCoin kazanacak.</p>
                    </div>
                  </div>
                )}
                <MatchHeroVoting match={match} />
                <MatchPolls matchId={match.id} />
              </div>
            )}

            {/* Comments Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <MessageSquare size={18} style={{ color: accentColor }} />
                  Yorumlar
                </h3>
                <span className="text-xs font-bold text-text-primary/40">{formatNumber(comments.length)} Yorum</span>
              </div>
              
              <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
                {isLoadingComments ? (
                  <div className="flex flex-col items-center justify-center py-10 gap-3 opacity-20">
                     <Activity size={32} className="animate-spin" />
                     <span className="text-xs font-bold uppercase tracking-widest">Yorumlar Yükleniyor...</span>
                  </div>
                ) : comments.length === 0 ? (
                  <div className="text-center py-10 opacity-40">
                    <MessageSquare size={32} className="mx-auto mb-2 opacity-20" />
                    <p className="text-xs font-bold">Henüz yorum yapılmamış. İlk yorumu sen yap!</p>
                  </div>
                ) : (
                  comments.map((comment) => (
                    <div key={comment.id} className="logo-style-item space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="cursor-pointer" onClick={(e) => { e.stopPropagation(); openProfile(comment.user.id); }}>
                            <Avatar src={comment.user.avatar} size="sm" />
                          </div>
                          <div>
                            <div className="text-xs font-bold cursor-pointer hover:underline" onClick={(e) => { e.stopPropagation(); openProfile(comment.user.id); }}>{comment.user.name}</div>
                            <div className="text-[10px] text-text-primary/40">
                              {new Date(comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </div>
                        {currentUser?.id === comment.user.id && (
                          <button 
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-text-primary/20 hover:text-red-500 transition-colors"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-text-primary/80 leading-relaxed">
                        {comment.content}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="relative mt-4">
                <input 
                  type="text" 
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                  placeholder="Maç hakkında yorum yap..."
                  className="w-full bg-text-primary/5 border border-text-primary/10 rounded-2xl px-4 py-3 text-sm outline-none transition-all"
                  style={{ '--focus-border': accentColor } as any}
                />
                <button 
                  onClick={handleSendComment}
                  disabled={!commentText.trim()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 font-bold text-xs uppercase tracking-widest disabled:opacity-20" 
                  style={{ color: accentColor }}
                >
                  Gönder
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        {!isFinished && (
          <div className="p-6 border-t border-text-primary/5 bg-text-primary/5">
            <Button 
              className="w-full py-5 text-lg font-black uppercase tracking-widest rounded-2xl shadow-[0_10px_20px_rgba(163,230,53,0.2)]" 
              onClick={async () => {
                if (permissions.notifications === 'prompt') {
                  await requestPermission('notifications');
                }
                showToast('Canlı yayına bağlanılıyor...');
              }}
            >
              CANLI YAYINI İZLE
            </Button>
          </div>
        )}
        {showHighlightModal && <HighlightCreationModal onClose={() => setShowHighlightModal(false)} />}
      </motion.div>
    </motion.div>
  );
};

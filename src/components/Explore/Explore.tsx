// © Yusuf Tekmil - All Rights Reserved
import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, TrendingUp, Grid, Play, Image as ImageIcon, FileText, Send, Heart, MessageCircle, X, Wifi } from 'lucide-react';
import { Avatar, Button } from '../ui/UI';
import { useUIStore } from '@/store/useUIStore';
import { cn, formatNumber } from '@/lib/utils';
import { useUI, useAuth, useData, useSettings, useSocial } from '@/context/AppContext';
import { ContentItem, UserPrivacySettings } from '@/types';
import { User } from '@/types/user';
import { SPORT_ROLES } from '@/constants/roles';

const LiveStreamSlider: React.FC<{ liveUsers: User[] }> = ({ liveUsers }) => {
  const { t } = useSettings();
  if (!liveUsers || liveUsers.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4 px-4">
        <Wifi size={16} className="text-red-500" />
        <h2 className="text-sm font-black uppercase tracking-widest text-text-primary">{t('live_streams') || 'Canlı Yayınlar'}</h2>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar px-4" style={{ touchAction: 'pan-x' }}>
        {liveUsers.map(user => (
          <motion.div
            key={user.id}
            className="shrink-0 w-32 aspect-[3/4] cut-corner overflow-hidden cursor-pointer border border-red-500/30 relative"
            whileHover={{ scale: 1.05 }}
          >
            <img src={user.avatar} className="w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-2 flex flex-col justify-end">
              <span className="text-[10px] font-bold text-white truncate">{user.name}</span>
            </div>
            <div className="absolute top-1 left-1 bg-red-600 text-[8px] font-bold text-white px-1 rounded">LIVE</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const getTrendingHashtags = (posts: ContentItem[]): string[] => {
  const tagCounts: Record<string, number> = {};
  posts.forEach(post => {
    (post.hashtags || []).forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  return Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([tag]) => `#${tag}`);
}

export const Explore: React.FC = () => {
  const { posts, users, userMap } = useData();
  const { showToast, likePost } = useSocial();
  const { currentUser } = useAuth();
  const { accentColor, t } = useSettings();
  const { openProfile } = useUIStore();
  
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [contentType, setContentType] = useState<'all' | 'video' | 'photo' | 'text'>('all');
  const [commentText, setCommentText] = useState('');
  
  const TRENDING_HASHTAGS = useMemo(() => getTrendingHashtags(posts || []), [posts]);

  // Explore Algorithm: Recency, Engagement, Hashtag Relevance
  const exploreFeed = useMemo(() => {
    const postScores = (posts || [])
      .filter(p => {
        const author = userMap[p.authorId];
        if (!author) return p.visibility === 'public';

        // Check author privacy
        if (author.id === currentUser?.id) return true;
        const privacy = (author.privacySettings || { profileVisibility: 'public' }) as UserPrivacySettings;
        
        // If profile is hidden from everyone or non-followers, hide from Explore
        if (privacy.profileVisibility === 'private') {
           if (privacy.visibilityScope === 'everyone') return false;
           const isFollowing = currentUser?.following?.includes(author.id);
           if (privacy.visibilityScope === 'non_followers' && !isFollowing) return false;
           if (privacy.visibilityScope === 'contacts') {
             const isMutual = isFollowing && (author as any).following?.includes(currentUser.id);
             if (!isMutual) return false;
           }
        }
        
        if (privacy.profileVisibility === 'followers') {
           const isFollowing = currentUser?.following?.includes(author.id);
           if (!isFollowing) return false;
        }

        return p.visibility === 'public';
      })
      .map(post => {
        // Pre-calculate score once
        const ageHours = (Date.now() - new Date(post.timestamp).getTime()) / 3600000;
        const recencyScore = Math.max(0, 24 - ageHours) * 2;
        const engagementScore = (post.likes * 1) + (post.comments * 2) + (post.shares * 3);
        
        // Location Bonus
        const author = userMap[post.authorId];
        const isSameLocation = currentUser?.location && (
            author?.location === currentUser.location || 
            post.eventDetails?.location === currentUser.location
          );
        const locationBonus = isSameLocation ? 2000 : 0;
        const hashtagBonus = selectedTag && (post.hashtags || []).includes(selectedTag.replace('#', '')) ? 5000 : 0;
        
        let score = recencyScore + engagementScore + locationBonus + hashtagBonus;
        if (post.isMVP) score *= 1.5;

        return { item: post, score };
      });

  // 2. Live streams handled in LiveStreamSlider
  
  // 3. Combine and sort
  return postScores
      .sort((a, b) => b.score - a.score)
      .filter((mixedItem: any) => {
        const post = mixedItem.item as ContentItem;
        if (selectedTag) {
          if (!(post.hashtags || []).includes(selectedTag.replace('#', ''))) return false;
        }
        if (contentType !== 'all') {
           if (contentType === 'video' && post.mediaType !== 'video') return false;
           if (contentType === 'photo' && post.mediaType !== 'image') return false;
           if (contentType === 'text' && post.mediaType !== undefined) return false;
        }
        return true;
      });
  }, [posts, selectedTag, contentType, currentUser?.location]);

  useEffect(() => {
    if (selectedContent) {
      const updated = posts.find(p => p.id === selectedContent.id);
      if (updated) setSelectedContent(updated);
    }
  }, [posts, selectedContent?.id]);

  return (
    <div className="w-full py-4 space-y-6 px-4 md:px-8 relative">
      <div className="flex items-center gap-4 mb-6">
        <div className="h-px bg-text-primary/10 flex-1" />
        <span className="text-xs font-bold text-text-primary/40 uppercase tracking-widest">Keşfet</span>
        <div className="h-px bg-text-primary/10 flex-1" />
      </div>

      <div className="md:hidden flex items-center bg-bg-primary border border-text-primary/10 rounded-2xl px-4 py-3">
        <Search size={20} className="text-text-primary/40" />
        <input 
          type="text" 
          placeholder={t('search_placeholder')} 
          className="bg-transparent border-none outline-none ml-3 text-sm w-full text-text-primary"
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              showToast(`${t('searching')}: ${(e.target as HTMLInputElement).value}`);
            }
          }}
        />
      </div>

      <LiveStreamSlider liveUsers={users ? users.filter(u => u.isLive) : []} />

      <div className="space-y-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar" style={{ touchAction: 'pan-y' }} data-swipe-ignore="true">
          <Button 
            variant="ghost"
            size="sm"
            className={cn(
              "shrink-0 px-6 py-3 text-[11px] font-bold uppercase tracking-widest cut-corner transition-colors",
              selectedTag === null 
                ? "bg-lime-primary text-black hover:bg-lime-primary/90" 
                : "bg-black/5 hover:bg-black/10 text-text-primary"
            )}
            onClick={() => setSelectedTag(null)}
          >
            {t('all')}
          </Button>
          {TRENDING_HASHTAGS.map((tag, index) => (
            <Button 
              key={`${tag}-${index}`} 
              variant="ghost"
              size="sm"
              className={cn(
                "shrink-0 px-6 py-3 text-[11px] font-bold tracking-widest cut-corner transition-colors uppercase",
                selectedTag === tag 
                  ? "bg-lime-primary text-black hover:bg-lime-primary/90" 
                  : "bg-black/5 hover:bg-black/10 text-text-primary"
              )}
              onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
            >
              {tag}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-lime-primary" />
          <h2 className="text-sm font-black uppercase tracking-widest text-text-primary">{t('agenda') || 'Gündemdekiler'}</h2>
        </div>
        <div className="flex bg-black/5 p-1 cut-corner">
          <button 
            onClick={() => setContentType('all')}
            className={cn("p-2 transition-all hover:bg-black/5", contentType === 'all' && "bg-bg-primary shadow-sm text-lime-primary")}
            title={t('all')}
          >
            <Grid size={16} />
          </button>
          <button 
            onClick={() => setContentType('video')}
            className={cn("p-2 transition-all hover:bg-black/5", contentType === 'video' && "bg-bg-primary shadow-sm text-lime-primary")}
            title={t('video') || 'Video'}
          >
            <Play size={16} />
          </button>
          <button 
            onClick={() => setContentType('photo')}
            className={cn("p-2 transition-all hover:bg-black/5", contentType === 'photo' && "bg-bg-primary shadow-sm text-lime-primary")}
            title={t('photo') || 'Fotoğraf'}
          >
            <ImageIcon size={16} />
          </button>
          <button 
            onClick={() => setContentType('text')}
            className={cn("p-2 transition-all hover:bg-black/5", contentType === 'text' && "bg-bg-primary shadow-sm text-lime-primary")}
            title={t('text') || 'Metin'}
          >
            <FileText size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:grid-cols-3">
        {exploreFeed.map((item: any, index) => {
          if (item._isLiveCard) {
            const user = item;
            return (
              <motion.div
                key={`live-${user.id}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="relative aspect-[3/4] cut-corner overflow-hidden group hover:scale-105 cursor-pointer border border-red-500/30 transition-all duration-300 shadow-sm hover:shadow-xl live-pulse"
              >
                <div className="w-full h-full relative p-[2px] bg-gradient-to-tr from-red-600 to-orange-500">
                  <div className="w-full h-full cut-corner overflow-hidden border border-background bg-black">
                    <img 
                      src={user.avatar || undefined} 
                      alt={user.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80" 
                    />
                  </div>
                </div>
                
                <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
                  <div className="bg-red-600 text-[10px] font-black text-white px-2 py-1 rounded-sm border border-background shadow-lg flex items-center gap-1 uppercase tracking-widest">
                    LIVE
                  </div>
                  <div className="bg-black/80 backdrop-blur-md px-2 py-1 text-[10px] font-bold text-white rounded-sm">
                    <span className="flex items-center gap-1 opacity-80">
                      <Search size={10} /> {formatNumber(user.viewerCount || 0)}
                    </span>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end">
                   <h3 className="text-white font-black text-sm uppercase tracking-wider mb-1 drop-shadow-md truncate">{user.name}</h3>
                </div>
              </motion.div>
            );
          }

          const post = item as ContentItem;
          const user = userMap[post.authorId] || users[0] || { id: post.authorId, name: 'Unknown User', avatar: '' };
          return (
            <motion.div
              key={`post-${post.id}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedContent(post)}
              className="relative aspect-[3/4] cut-corner overflow-hidden group cursor-pointer bg-bg-card border border-text-primary/10 hover:border-lime-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              {post.mediaType === 'video' ? (
                <div className="w-full h-full relative">
                  { (post.thumbnailUrl || post.media) ? (
                    <img src={post.thumbnailUrl || post.media} alt={post.content} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="w-full h-full bg-black/10 flex items-center justify-center">
                       <Play className="opacity-20 w-16 h-16" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2 p-1.5 bg-black/50 backdrop-blur-md cut-corner text-white shadow-lg">
                    <Play size={14} className="fill-current" />
                  </div>
                </div>
              ) : (post.mediaType === 'image' && post.media) ? (
                <img 
                  src={post.media} 
                  alt={post.content}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-bg-primary to-bg-card p-4 flex flex-col items-center justify-center text-center relative overflow-hidden group-hover:from-bg-primary group-hover:to-lime-primary/10 transition-colors">
                  <div className="absolute -right-4 -bottom-4 opacity-5 rotate-12 transition-transform duration-700 group-hover:scale-150 group-hover:rotate-45">
                    <FileText size={120} />
                  </div>
                  <FileText className="opacity-40 mb-3" size={32} style={{ color: accentColor }} />
                  <p className="text-sm font-bold opacity-80 leading-snug line-clamp-4 relative z-10">{post.content}</p>
                </div>
              )}
              
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-2 cursor-pointer" onClick={(e) => { e.stopPropagation(); if (user) openProfile(user.id); }}>
                  <Avatar 
                    src={user?.avatar} 
                    size="xs" 
                    sportEmoji={(user as any)?.branch ? (SPORT_ROLES[(user as any).branch as keyof typeof SPORT_ROLES]?.[0]?.emoji || '🏅') : undefined}
                  />
                  <span className="text-[10px] font-bold text-white drop-shadow-md truncate">{user?.name}</span>
                </div>
                <h3 className="text-white font-black text-sm uppercase tracking-wider mb-2 drop-shadow-md line-clamp-1">{post.hashtags && post.hashtags.length > 0 ? `#${post.hashtags[0]}` : 'Feed'}</h3>
                <div className="flex items-center gap-4 text-white/90">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold">
                    <Heart size={14} className={(post.likedBy || []).includes(currentUser?.id || '') ? "fill-red-500 text-red-500" : ""} />
                    {formatNumber(post.likes)}
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] font-bold">
                    <MessageCircle size={14} />
                    {formatNumber(post.comments)}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {(exploreFeed || []).length === 0 && (
        <div className="py-20 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-lime-primary/10 rounded-full mb-6">
            <Search size={40} className="text-lime-primary opacity-50" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-widest text-text-primary mb-2">{t('content_not_found') || 'İçerik Bulunamadı'}</h3>
          <p className="text-text-primary/60 max-w-md mx-auto">
            {t('content_not_found_desc') || 'Seçtiğiniz filtrelere uygun içerik bulunmuyor. Lütfen farklı etiketler deneyin.'}
          </p>
          <Button variant="outline" className="mt-8" onClick={() => { setSelectedTag(null); setContentType('all'); }}>
            {t('clear_filters') || 'Filtreleri Temizle'}
          </Button>
        </div>
      )}

      {selectedContent && createPortal(
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-0 md:p-4 lg:p-8"
          >
            <button 
              onClick={() => setSelectedContent(null)}
              className="absolute top-4 right-4 md:top-8 md:right-8 z-50 text-white/50 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full"
            >
              <X size={24} />
            </button>

            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-5xl h-[100dvh] md:h-[85vh] bg-bg-card md:rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative"
            >
              <div className="w-full md:w-3/5 bg-black h-[50vh] md:h-full relative flex items-center justify-center shrink-0">
                {(selectedContent.mediaType === 'video' && selectedContent.media) ? (
                  <video 
                     src={selectedContent.media} 
                     className="w-full h-full object-contain"
                     controls
                     autoPlay
                     loop
                  />
                ) : (selectedContent.mediaType === 'image' && selectedContent.media) ? (
                  <img src={selectedContent.media} alt={selectedContent.content} className="w-full h-full object-contain" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-bg-primary to-bg-card text-text-primary p-8 flex flex-col items-center justify-center text-center">
                     <p className="text-xl md:text-2xl font-bold leading-relaxed">{selectedContent.content}</p>
                  </div>
                )}
              </div>

              <div className="w-full md:w-2/5 h-[50vh] md:h-full flex flex-col bg-bg-primary">
                <div className="p-4 md:p-6 border-b border-text-primary/10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={(e) => { e.stopPropagation(); openProfile(selectedContent.authorId); }}>
                      <Avatar 
                        src={userMap[selectedContent.authorId]?.avatar || undefined} 
                        size="md" 
                        sportEmoji={userMap[selectedContent.authorId]?.branch ? (SPORT_ROLES[userMap[selectedContent.authorId].branch]?.[0]?.emoji || '🏅') : undefined}
                      />
                      <div>
                        <div className="font-bold text-sm text-text-primary uppercase tracking-wider">{userMap[selectedContent.authorId]?.name || 'Kullanıcı'}</div>
                        <div className="text-[10px] text-text-primary/60">{new Date(selectedContent.timestamp).toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-text-primary/90 leading-relaxed max-h-32 overflow-y-auto no-scrollbar">{selectedContent.content}</p>
                  
                  <div className="flexflex-wrap gap-2 mt-3">
                    {(selectedContent.hashtags || []).map((t, index) => (
                      <span key={`${t}-${index}`} className="text-xs text-lime-primary font-bold mr-2">#{t}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 mt-6">
                    <button 
                      onClick={() => likePost(selectedContent.id)}
                      className="btn-base flex items-center gap-2 group"
                    >
                      <Heart size={20} className={cn("transition-transform group-hover:scale-110", (selectedContent.likedBy || []).includes(currentUser?.id || '') ? "text-red-500 fill-red-500" : "text-text-primary/40")} />
                      <span className="text-sm font-bold text-text-primary">{formatNumber(selectedContent.likes)}</span>
                    </button>
                    <div className="flex items-center gap-2 text-text-primary/40">
                      <MessageCircle size={20} className="text-lime-primary" />
                      <span className="text-sm font-bold text-text-primary">{formatNumber(selectedContent.comments)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-bg-card mt-auto border-t border-text-primary/10 shrink-0">
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (commentText.trim()) {
                        showToast(t('comment_success') || 'Yorum başarıyla gönderildi!');
                        if (selectedContent) {
                          setSelectedContent({
                            ...selectedContent,
                            comments: (selectedContent.comments || 0) + 1
                          });
                        }
                        setCommentText('');
                      }
                    }}
                    className="flex items-center gap-2 bg-bg-primary border border-text-primary/10 rounded-full pl-4 pr-1.5 py-1.5 focus-within:border-lime-primary/50 transition-colors"
                  >
                    <input 
                      type="text" 
                      placeholder={t('write_comment') || t('add_comment') || "Bir yorum yaz..."} 
                      className="bg-transparent border-none outline-none text-sm w-full text-text-primary font-medium"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                    />
                    <button 
                      type="submit"
                      disabled={!commentText.trim()}
                      className="btn-base w-8 h-8 rounded-full bg-lime-primary text-black flex items-center justify-center shrink-0 disabled:opacity-50 transition-transform active:scale-95 hover:bg-lime-primary/90"
                    >
                      <Send size={14} className="ml-[-2px] mt-[1px]" />
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

// © Yusuf Tekmil - All Rights Reserved
/**
 * PURPOSE:
 * Uygulamanın ana akış (Feed) ekranını oluşturur.
 * 
 * WHY:
 * Kullanıcıların takip ettikleri kişilerin gönderilerini, hikayelerini (Stories)
 * ve canlı yayınlarını görebilecekleri merkezi bir alan sağlamak için gereklidir.
 * 
 * HOW:
 * - Üst kısımda yatay kaydırılabilir bir hikaye/canlı yayın çubuğu bulunur.
 * - Alt kısımda dikey olarak kaydırılabilir gönderi kartları (`PostCard`) listelenir.
 * - Gönderiler, sabitlenmiş (pinned) olanlar en üstte olacak şekilde zaman damgasına göre sıralanır.
 * 
 * CONTEXT:
 * Kullanıcı uygulamayı açtığında veya alt navigasyondan "Feed" sekmesine tıkladığında görüntülenir.
 */
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Dumbbell, MessageCircle, Share2, Bookmark, MoreHorizontal, PlusSquare, Gift, UserPlus, UserCheck, Eye, Activity, Brain, Flame, Zap, Target, Trophy, History, Repeat, Pin, PinOff, Sparkles, Bell, Send, Plus, MapPin, Clock, Play } from 'lucide-react';
import { Post, User } from '@/types';
import { SPORT_ROLES } from '@/constants/roles';
import { Avatar, Button } from '../ui/UI';
import { StoryViewer } from '../StoryViewer/StoryViewer';
import { StoryShareOverlay } from '../StoryShareOverlay/StoryShareOverlay';
import { MediaPlayer } from '../MediaPlayer/MediaPlayer';
import { MediaRenderer } from './MediaRenderer';
import { cn, isVideoUrl, formatNumber } from '@/lib/utils';
import { FeedSkeleton } from './FeedSkeleton';
import { censorText } from '@/lib/moderation';
import { useModerationStore } from '@/features/moderation/store/useModerationStore';
import { useAuth, useData, useSocial, useSettings } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { useFeedStore } from '@/features/feed/store/useFeedStore';

import { FeedDistributor } from '@/core/content/pipeline';

/**
 * PURPOSE:
 * Ana akış bileşeni. Gönderileri ve hikayeleri listeler.
 * 
 * HOW:
 * - `sortedPosts` ile gönderileri sıralar (sabitlenmişler üstte).
 * - Hikayeler (Stories) ve Canlı Yayınlar (Live) için yatay bir liste sunar.
 * - Gönderiler için `PostCard` bileşenini kullanarak dikey bir liste oluşturur.
 */
export const Feed: React.FC = () => {
  const { users, userMap } = useData();
  const { posts, loading, fetchFeed } = useFeedStore();
  const { 
    setActiveTab, setActiveOverlay, setPendingStoryMedia, 
    setStartReelId, activePostId, openProfile, setActiveSheet
  } = useUIStore();
  const { showToast, repostPost, togglePinPost } = useSocial();
  const { currentUser } = useAuth();
  const { t, accentColor } = useSettings();

  const [selectedStoryUser, setSelectedStoryUser] = React.useState<any | null>(null);
  const stories = React.useMemo(() => {
    let rawStories = (users || []).filter(u => u.hasStory || u.isLive);
    
    return rawStories.sort((a, b) => {
      const aFollowed = (currentUser?.following || []).includes(a.id) || (currentUser?.followedClubs || []).includes(a.id);
      const bFollowed = (currentUser?.following || []).includes(b.id) || (currentUser?.followedClubs || []).includes(b.id);
      
      // Live overrides normal stories
      if (a.isLive && !b.isLive) return -1;
      if (!a.isLive && b.isLive) return 1;

      // Followed overrides non-followed
      if (aFollowed && !bFollowed) return -1;
      if (!aFollowed && bFollowed) return 1;

      // Viewers
      if (a.isLive && b.isLive) {
        return (b.viewerCount || 0) - (a.viewerCount || 0);
      }

      return 0; // Default fallback
    });
  }, [currentUser, users]);

  const listRef = useRef<any>(null);
  const shouldReduceMotion = useReducedMotion();
  const [feedPage, setFeedPage] = React.useState(1);
  const itemsPerPage = 10;

  const sortedPosts = React.useMemo(() => {
    if (!posts || !currentUser) return [];
    
    // Pass user follows to the algorithm
    let feed = FeedDistributor.getFeedForUser(
      currentUser.id, 
      posts, 
      currentUser.following || [], 
      currentUser.followedClubs || []
    );

    // Ensure variety in authors: Rotate authors for demonstration if authorId is consistent
    const availableUsers = users.filter(u => u.id !== currentUser.id);
    if (availableUsers.length > 0) {
      feed = feed.map((post, i) => ({
        ...post,
        authorId: availableUsers[i % availableUsers.length].id
      }));
    }

    // Keep the pins functionally active
    return feed.sort((a: Post, b: Post) => {
      // First priority: Pinned posts
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;

      return 0; // The algorithm has already sorted the rest by score
    });
  }, [posts, currentUser, currentUser?.following, currentUser?.followedClubs]);

  const { mainFeed, pureReels } = React.useMemo(() => {
    if (!sortedPosts) return { mainFeed: [], pureReels: [] };
    const purePosts: Post[] = sortedPosts.filter(p => !p.type || ['post', 'longVideo', 'image', 'video', 'photo', 'text'].includes(p.type));
    const pureReelsList = sortedPosts.filter(p => p.type === 'reel');
    
    // Inject Reels horizontal sections (10 reels at a time) into the main feed!
    const augmentedFeed: any[] = [];
    const chunkSize = 10;
    
    let reelsIndex = 0;
    for (let i = 0; i < purePosts.length; i++) {
        augmentedFeed.push(purePosts[i]);
        
        // Every 10 posts, insert a chunk of 10 reels
        if ((i + 1) % 10 === 0 && reelsIndex < pureReelsList.length) {
            const reelsChunk = pureReelsList.slice(reelsIndex, reelsIndex + 10);
            if (reelsChunk.length > 0) {
                augmentedFeed.push({
                    type: 'reels-carousel',
                    id: `carousel-${reelsIndex}`,
                    reels: reelsChunk
                });
            }
            reelsIndex += 10;
        }
    }

    return { mainFeed: augmentedFeed, pureReels: pureReelsList };
  }, [sortedPosts]);

  const feedToShow = React.useMemo(() => mainFeed.slice(0, feedPage * itemsPerPage), [mainFeed, feedPage, itemsPerPage]);

  useEffect(() => {
    if (posts.length === 0 && !loading) {
      fetchFeed();
    }
  }, [fetchFeed, posts.length, loading]);

  useEffect(() => {
    if (activePostId) {
      // In a virtualized list, we'd need to find the index of the post
      // and use listRef.current.scrollToItem(index)
    }
  }, [activePostId]);

  if (loading && posts.length === 0) {
    return <FeedSkeleton />;
  }

  return (
    <div className="w-full h-full flex flex-col bg-background overflow-hidden relative">
      <AnimatePresence>
        {selectedStoryUser && (
          <StoryViewer 
            initialUser={selectedStoryUser}
            allStoriesUsers={stories}
            onClose={() => setSelectedStoryUser(null)} 
          />
        )}
      </AnimatePresence>

      {/* Stories & Live Section */}
      <div className="w-full border-b border-white/5 bg-background/40 flex-shrink-0">
        <div 
          className="flex overflow-x-auto no-scrollbar px-2 py-4 gap-6 items-center"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)'
          }}
        >
          {/* Create Story Button */}
          <motion.div 
            className="flex flex-col items-center gap-2 shrink-0 ml-2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "50px" }}
            transition={{ duration: 0.2 }}
          >
            <div 
              onClick={() => {
                setPendingStoryMedia(null);
                setActiveOverlay('story-create');
              }}
              className="w-16 h-16 cut-corner border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer transition-all group bg-white/5"
              style={{ borderColor: `${accentColor}33` }}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all" style={{ backgroundColor: `${accentColor}1a` }}>
                <Plus size={20} style={{ color: accentColor }} className="group-hover:scale-110 transition-all" />
              </div>
            </div>
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Senin</span>
          </motion.div>

          {/* Live Users - Featured Style */}
          {stories.filter(u => u.isLive).map((user) => {
            const branchEmoji = SPORT_ROLES[user.branch]?.[0]?.emoji || '🏅';
            return (
              <motion.div 
                key={user.id} 
                className="flex flex-col items-center gap-2 shrink-0"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "50px" }}
                transition={{ duration: 0.2 }}
              >
                <div 
                  className="w-16 h-16 cut-corner p-[2px] bg-gradient-to-tr from-red-600 to-orange-500 cursor-pointer hover:scale-105 transition-transform relative group live-pulse"
                  onClick={() => setSelectedStoryUser(user)}
                >
                  <div className="w-full h-full cut-corner overflow-hidden border-2 border-background">
                    {user.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full bg-text-primary/10 flex items-center justify-center text-xs text-white/40">👤</div>
                    )}
                  </div>
                  {/* Branch Badge */}
                  <div className="absolute -top-1 -right-1 bg-background rounded-full p-0.5 border border-white/10 z-20 text-[10px]">
                    {branchEmoji}
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-red-600 text-[8px] font-black text-white px-2 py-0.5 rounded-sm border border-background shadow-lg z-10 flex items-center gap-1">
                    LIVE
                    <span className="text-[8px] font-bold text-white/80">{formatNumber(user.viewerCount || 0)}</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest truncate w-16 text-center">
                  {user.name.split(' ')[0]}
                </span>
              </motion.div>
            );
          })}

          {/* Regular Stories */}
          {stories.filter(u => !u.isLive).map((user) => {
            const branchEmoji = SPORT_ROLES[user.branch]?.[0]?.emoji || '🏅';
            return (
              <motion.div 
                key={user.id} 
                className="flex flex-col items-center gap-2 shrink-0"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "50px" }}
                transition={{ duration: 0.2 }}
              >
                <div 
                  className="w-16 h-16 cut-corner p-[2px] cursor-pointer hover:scale-105 transition-transform relative group"
                  style={{ backgroundColor: accentColor }}
                  onClick={() => setSelectedStoryUser(user)}
                >
                  <div className="w-full h-full cut-corner overflow-hidden border-2 border-background">
                    {user.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full bg-text-primary/10 flex items-center justify-center text-xs text-white/40">👤</div>
                    )}
                  </div>
                  {/* Branch Badge */}
                  <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5 border border-white/10 z-20 text-[10px]">
                    {branchEmoji}
                  </div>
                </div>
                <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest truncate w-16 text-center">
                  {user.name.split(' ')[0]}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Posts */}
      <div 
        className="flex-1 w-full overflow-y-auto no-scrollbar"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)'
        }}
      >
        {feedToShow.length > 0 ? (
          <div className="columns-1 md:columns-2 gap-4 w-full px-2 py-4 space-y-4">
            {feedToShow.filter(Boolean).map((post) => (
              <motion.div 
                key={post.id} 
                className="break-inside-avoid mb-4"
                style={{ contentVisibility: 'auto', containIntrinsicSize: '0 500px' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ duration: 0.3 }}
              >
                {post.type === 'reels-carousel' ? (
                  <div className="w-full py-4 border border-white/5 bg-background/20 rounded-2xl mb-4">
                    <div className="px-4 mb-2 flex items-center justify-between">
                      <h3 className="text-xs font-black uppercase tracking-widest text-white/60">Reels Akışı</h3>
                    </div>
                    <div className="flex overflow-x-auto no-scrollbar px-2 gap-3">
                       {post.reels.map((reel: any) => (
                          <div 
                            key={reel.id} 
                            className="w-32 h-56 shrink-0 rounded-2xl overflow-hidden cursor-pointer relative border border-white/5"
                            onClick={() => {
                              setStartReelId(reel.id);
                              setActiveTab('reels');
                            }}
                          >
                            <video 
                              src={`${reel.media}#t=0.1`} 
                              className="w-full h-full object-cover" 
                              muted 
                              playsInline
                              preload="metadata"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                               <p className="text-[10px] font-bold text-white truncate">{userMap[reel.authorId]?.name || 'User'}</p>
                            </div>
                          </div>
                       ))}
                    </div>
                  </div>
                ) : (
                  <PostCard post={post} />
                )}
              </motion.div>
            ))}

            {/* Infinite Scroll Trigger */}
            {feedToShow.length < mainFeed.length && (
              <div 
                 className="w-full py-10 flex items-center justify-center break-inside-avoid col-span-full"
                 ref={node => {
                   if (!node) return;
                   const observer = new IntersectionObserver(entries => {
                     if (entries[0].isIntersecting) {
                       setFeedPage(p => p + 1);
                       observer.disconnect();
                     }
                   });
                   observer.observe(node);
                 }}
              >
                 <Activity className="animate-spin opacity-50" size={24} />
              </div>
            )}
          </div>
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center text-text-primary/40 gap-4 py-20">
            <Activity size={48} className="opacity-20 animate-pulse" />
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-widest">Henüz gönderi yok</p>
              <p className="text-xs opacity-60 mt-1">Akış şu an boş görünüyor.</p>
              <p className="text-[10px] opacity-40 mt-4">Debug: {posts?.length || 0} posts found in context</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => fetchFeed()} className="mt-4">
              Akışı Yenile
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * PURPOSE:
 * Akışta (Feed) listelenen her bir gönderiyi temsil eden kart bileşeni.
 * 
 * WHY:
 * Kullanıcıların gönderi içeriğini (metin, medya), yazar bilgilerini görmesini ve
 * beğenme, yorum yapma, paylaşma gibi etkileşimlerde bulunmasını sağlar.
 * 
 * HOW:
 * - Gönderi verisini (`post`) prop olarak alır.
 * - Yazar bilgilerini `userMap` içinden bulur.
 * - Medya varsa (resim veya video) `MediaPlayer` veya `img` etiketi ile gösterir.
 * - Beğeni, yorum, paylaşım ve kaydetme eylemlerini yönetir.
 * - Performans için `React.memo` ile sarmalanmıştır (sadece proplar değiştiğinde yeniden render edilir).
 */

/**
 * PURPOSE:
 * PostCard içinde etkileşimi yöneten ve optimize eden bar bileşeni.
 * 
 * WHY:
 * Beğeni, yorum, paylaşım gibi etkileşimlerin sadece bu küçük parçanın
 * yeniden render edilmesiyle güncellenmesini sağlar.
 */
const PostInteractionBar = React.memo(({ 
  liked, reposted, sharedStory, fired, onLike, onComment, onShareStory, onRepost, onFire,
  likeCount, commentCount, repostCount, fireCount, storyShareCount
}: { 
  liked: boolean; 
  reposted: boolean;
  sharedStory: boolean;
  fired?: boolean;
  onLike: () => void; 
  onComment: () => void; 
  onShareStory: () => void; 
  onRepost: () => void;
  onFire?: () => void;
  likeCount: number;
  commentCount: number;
  repostCount: number;
  fireCount: number;
  storyShareCount: number;
}) => {
  const { t, accentColor } = useSettings();
  
  return (
      <div className="flex items-center justify-start gap-2 px-2 pb-3 overflow-x-auto no-scrollbar">
           {/* Sporty Like */}
           <button 
             onClick={onLike}
             title={liked ? t('unlike') : t('like')}
             className={cn(
               "group flex items-center gap-1.5 transition-all shrink-0 p-1 rounded-lg", 
               liked ? "scale-105 bg-accent-primary/10" : "text-text-primary/60 hover:text-accent-primary hover:bg-accent-primary/5"
             )}
             style={liked ? { color: accentColor } : {}}
           >
             <Dumbbell size={18} fill={liked ? accentColor : "none"} strokeWidth={2} className={cn(liked && "drop-shadow-[0_0_8px_rgba(var(--accent-rgb),0.5)]")} />
             <span className={cn("text-[11px] font-black", liked && "text-accent-primary")}>{formatNumber(likeCount)}</span>
           </button>

           {/* Comment */}
           <button 
             onClick={onComment}
             title={t('comment')}
             className="group flex items-center gap-1.5 text-text-primary/60 hover:text-blue-400 transition-all shrink-0 p-1 rounded-lg hover:bg-blue-500/5"
           >
             <MessageCircle size={18} />
             <span className="text-[11px] font-black">{formatNumber(commentCount)}</span>
           </button>

           {/* Repost */}
           <button 
             onClick={onRepost}
             title={t('repost')}
             className={cn(
               "group flex items-center gap-1.5 transition-all shrink-0 p-1 rounded-lg", 
               reposted ? "text-green-500 scale-105 bg-green-500/10" : "text-text-primary/60 hover:text-green-400 hover:bg-green-500/5"
             )}
             style={reposted ? { color: '#10b981' } : {}}
           >
             <Repeat size={18} strokeWidth={reposted ? 3 : 2} className={cn(reposted && "drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]")} />
             <span className={cn("text-[11px] font-black", reposted && "text-green-500")}>{formatNumber(repostCount)}</span>
           </button>

           {/* Fire - Special Interaction */}
           {onFire && (
             <button 
               onClick={onFire}
               className={cn(
                 "group flex items-center gap-1.5 transition-all shrink-0 p-1 rounded-lg", 
                 fired ? "text-orange-500 scale-110 bg-orange-500/10" : "text-text-primary/60 hover:text-orange-500 hover:bg-orange-500/5"
               )}
               style={fired ? { color: '#f97316' } : {}}
             >
               <Flame size={18} fill={fired ? "#f97316" : "none"} className={cn(fired && "animate-pulse drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]")} />
               <span className={cn("text-[11px] font-black", fired && "text-orange-500")}>{formatNumber(fireCount)}</span>
             </button>
           )}

           {/* Share Story */}
           <button 
             onClick={onShareStory}
             title={t('share_story')}
             className={cn(
               "group flex items-center gap-1.5 transition-all shrink-0 p-1 rounded-lg", 
               sharedStory ? "text-orange-500 scale-105 bg-orange-500/10" : "text-text-primary/60 hover:text-orange-400 hover:bg-orange-500/5"
             )}
             style={sharedStory ? { color: '#f97316' } : {}}
           >
             <Zap size={18} fill={sharedStory ? "currentColor" : "none"} className={cn(sharedStory && "drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]")} />
             <span className={cn("text-[11px] font-black", sharedStory && "text-orange-500")}>{formatNumber(storyShareCount)}</span>
           </button>
      </div>
  );
});

const PostCard: React.FC<{ post: Post }> = React.memo(({ post }) => {
  if (!post) return null;
  const { blockedWords, isFilteringEnabled } = useModerationStore();
  const { 
    showToast,
    followUser, unfollowUser, savePost, 
    repostPost, likePost, togglePinPost,
    sharePostToStory
  } = useSocial();

  const { currentUser } = useAuth();
  const { userMap } = useData();
  
  const { 
    setActiveTab, setActiveOverlay, setPendingStoryMedia, 
    setStartReelId, activePostId, openProfile, setActivePostId,
    setActiveSheet
  } = useUIStore();

  const { t, accentColor } = useSettings();

  const user = React.useMemo(() => 
    userMap[post.authorId] || { id: post.authorId, name: 'Unknown User', avatar: '', username: 'unknown', branch: 'Football', sportRole: 'Player' }, 
    [userMap, post.authorId]
  ) as User;
  
  const roleInfo = React.useMemo(() => 
    user.branch ? SPORT_ROLES[user.branch as any]?.find((r: any) => r.name === user.sportRole) : null,
    [user.branch, user.sportRole]
  );
  const [isCommentsExpanded, setIsCommentsExpanded] = React.useState(false);
  const [isSharesExpanded, setIsSharesExpanded] = React.useState(false);
  const [isStorySharesExpanded, setIsStorySharesExpanded] = React.useState(false);
  const [isRepostsExpanded, setIsRepostsExpanded] = React.useState(false);
  const [showStoryShare, setShowStoryShare] = React.useState(false);
  
  /**
   * PURPOSE:
   * Generates a stable fire count for the post.
   */
  const fireCountBase = React.useMemo(() => {
    let hash = 0;
    for (let i = 0; i < post.id.length; i++) {
      hash = post.id.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash % 100);
  }, [post.id]);

  const isFollowing = currentUser?.following?.includes(user.id);
  const initialIsSaved = currentUser?.savedPosts?.includes(post.id);
  const initialLiked = post.likedBy?.includes(currentUser?.id || '');
  const initialIsReposted = post.repostedBy?.includes(currentUser?.id || '');
  const initialIsSharedToStory = post.storySharedBy?.includes(currentUser?.id || '');

  const [isLiked, setIsLiked] = React.useState(!!initialLiked);
  const [likeCount, setLikeCount] = React.useState(post.likes || 0);

  const [isReposted, setIsReposted] = React.useState(!!initialIsReposted);
  const [repostCount, setRepostCount] = React.useState(post.reposts || 0);

  const [isPinned, setIsPinned] = React.useState(!!post.isPinned);

  const [isSharedToStory, setIsSharedToStory] = React.useState(!!initialIsSharedToStory);
  const [storyShareCount, setStoryShareCount] = React.useState(post.storyShares?.count || 0);

  const [isFired, setIsFired] = React.useState(false);
  const [fireCount, setFireCount] = React.useState(fireCountBase);

  // Sync state when props change
  React.useEffect(() => {
    setIsLiked(!!initialLiked);
    setLikeCount(post.likes || 0);
    setIsReposted(!!initialIsReposted);
    setRepostCount(post.reposts || 0);
    setIsPinned(!!post.isPinned);
    setIsSharedToStory(!!initialIsSharedToStory);
    setStoryShareCount(post.storyShares?.count || 0);
  }, [post.id, initialLiked, post.likes, initialIsReposted, post.reposts, post.isPinned, initialIsSharedToStory, post.storyShares?.count]);

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAction = (action: string) => {
    setIsMenuOpen(false);
    switch(action) {
        case 'edit':
            showToast('Düzenleme özellikleri aktif edildi.');
            break;
        case 'delete':
            showToast('Gönderi silindi.');
            break;
        case 'pin':
            handlePin();
            break;
        case 'report':
            showToast('Gönderi bildirildi.');
            break;
    }
  };

  /**
   * PURPOSE:
   * Handles pinning a post.
   */
  const handlePin = () => {
    setIsPinned(!isPinned);
    togglePinPost(post.id);
  };

  /**
   * PURPOSE:
   * Handles reposting a post.
   */
  const handleRepost = () => {
    setIsReposted(!isReposted);
    setRepostCount(prev => isReposted ? prev - 1 : prev + 1);
    repostPost(post.id);
  };

  /**
   * PURPOSE:
   * Handles sharing the post media to the user's story.
   */
  const handleShareToStory = () => {
    if (isSharedToStory) {
        // Toggle off
        setIsSharedToStory(false);
        setStoryShareCount(prev => Math.max(0, prev - 1));
        sharePostToStory(post.id);
        return;
    }

    if (!post.media) {
      showToast('Bu gönderide paylaşılacak medya bulunamadı.');
      return;
    }

    const isSuitable = post.type === 'reel' || Math.random() > 0.5;

    if (isSuitable) {
      setIsSharedToStory(true);
      setStoryShareCount(prev => prev + 1);
      sharePostToStory(post.id);
    } else {
      setPendingStoryMedia(post.media);
      setActiveOverlay('story-create');
      showToast('Format uygun değil, lütfen düzenleyin.');
    }
  };

  const handleLike = () => {
      setIsLiked(!isLiked);
      setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
      likePost(post.id);
  };

  const handleFollow = () => {
    if (isFollowing) {
      unfollowUser(user.id);
    } else {
      followUser(user.id);
    }
  };

  const handleUserClick = () => {
    openProfile(user.id);
  };

  return (
    <div className="logo-style-card !p-0 overflow-hidden">
      {post.isRepost && post.originalAuthorId && (
        <div className="px-4 pt-3 pb-1 flex items-center gap-2 text-text-primary/40">
          <Repeat size={14} />
          <span className="text-[10px] font-bold">
            {userMap[post.originalAuthorId]?.name || 'Unknown User'} tarafından paylaşılan gönderiyi yeniden paylaştı
          </span>
        </div>
      )}
      <AnimatePresence>
        {showStoryShare && <StoryShareOverlay onClose={() => setShowStoryShare(false)} />}
      </AnimatePresence>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={handleUserClick}>
          <div className="z-[100] bg-transparent">
            <Avatar 
              src={user.avatar} 
              size="md" 
              roleEmoji={roleInfo?.emoji} 
              roleName={roleInfo?.name}
              sportEmoji={user.branch ? (SPORT_ROLES[user.branch]?.[0]?.emoji || '🏅') : undefined}
            />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-sm text-dynamic-dark">{user.name}</span>
              {roleInfo && (
                <span className="text-[10px] font-bold ml-1 px-1.5 py-0.5 rounded-full" style={{ color: accentColor, backgroundColor: `${accentColor}1a` }}>
                  {roleInfo.emoji} {user.sportRole}
                </span>
              )}
              {user.isVerified && <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center text-[8px]">✓</div>}
              {post.isMVP && (
                <div className="flex items-center gap-1 bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border border-yellow-500/30 ml-1">
                  <Trophy size={10} /> MVP
                </div>
              )}
              {user.id !== currentUser?.id && (
                <Button 
                   onClick={(e) => { e.stopPropagation(); handleFollow(); }}
                   variant="glass"
                   size="xs"
                   className={cn(
                     "ml-2 h-7 w-7 p-0 flex items-center justify-center transition-all",
                     isFollowing ? "bg-accent-primary/10 border-accent-primary/20" : "text-text-primary/40 hover:text-text-primary"
                   )}
                   style={isFollowing ? { color: accentColor } : {}}
                >
                  {isFollowing ? <UserCheck size={14} /> : <UserPlus size={14} />}
                </Button>
              )}
            </div>
            <span className="text-xs text-text-primary/40">@{user.username} • {post.timestamp}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 relative" ref={menuRef}>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-text-primary/40 hover:text-text-primary h-8 w-8" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <MoreHorizontal size={20} />
          </Button>
          
          {isMenuOpen && (
            <div className="absolute right-0 top-10 z-50 min-w-[200px] max-w-[250px] bg-white border-2 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-1.5">
                <button 
                  onClick={() => handleAction('edit')} 
                  className="w-full text-left text-[11px] font-black uppercase tracking-widest text-black hover:bg-black hover:text-white p-2.5 rounded-xl transition-all flex items-center justify-between gap-2"
                >
                  Düzenle <Plus size={14} />
                </button>
                <div className="h-px bg-black/10 my-0.5" />
                <button 
                  onClick={() => handleAction('report')} 
                  className="w-full text-left text-[11px] font-black uppercase tracking-widest text-black hover:bg-red-500 hover:text-white p-2.5 rounded-xl transition-all flex items-center justify-between gap-2"
                >
                  Bildir <Bell size={14} />
                </button>
                <button 
                  onClick={() => handleAction('pin')} 
                  className="w-full text-left text-[11px] font-black uppercase tracking-widest text-black hover:bg-black hover:text-white p-2.5 rounded-xl transition-all flex items-center justify-between gap-2"
                >
                  {isPinned ? 'Sabitlendi' : 'Sabitle'} <Pin size={14} fill={isPinned ? "currentColor" : "none"} />
                </button>
                <button 
                  onClick={() => handleAction('delete')} 
                  className="w-full text-left text-[11px] font-black uppercase tracking-widest text-red-600 hover:bg-red-600 hover:text-white p-2.5 rounded-xl transition-all flex items-center justify-between gap-2"
                >
                  Sil <PinOff size={14} />
                </button>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 pb-3">
        <p className="text-sm text-dynamic-dark leading-relaxed">
          {isFilteringEnabled ? censorText(post.content || '', blockedWords) : post.content}
        </p>
      </div>

      {post.media && (
        <div className="px-4 pb-4">
          <MediaRenderer post={post} accentColor={accentColor} />
        </div>
      )}


      <PostInteractionBar 
        liked={isLiked}
        reposted={isReposted}
        sharedStory={isSharedToStory}
        fired={isFired}
        onLike={handleLike}
        onComment={() => setIsCommentsExpanded(!isCommentsExpanded)}
        onShareStory={handleShareToStory}
        onRepost={handleRepost}
        onFire={() => {
          setIsFired(!isFired);
          setFireCount(prev => isFired ? prev - 1 : prev + 1);
        }}
        likeCount={likeCount}
        commentCount={post.comments}
        repostCount={repostCount}
        fireCount={fireCount}
        storyShareCount={storyShareCount}
      />


      {/* Expandable Comments */}
      <AnimatePresence>
        {isCommentsExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-text-primary/5 border-y border-text-primary/5"
            data-swipe-ignore="true"
          >
            <div className="p-4 space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex gap-3">
                  <div className="cursor-pointer" onClick={(e) => { e.stopPropagation(); openProfile('user_' + (i+10)); }}>
                    <Avatar src={`https://i.pravatar.cc/150?u=${i + 10}`} size="sm" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="bg-text-primary/5 p-3 rounded-2xl">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-bold cursor-pointer hover:underline" onClick={(e) => { e.stopPropagation(); openProfile('user_' + (i+10)); }}>Sporcu {i}</span>
                        <span className="text-[8px] text-text-primary/20">{i}s önce</span>
                      </div>
                      <p className="text-[11px] text-text-primary/80 leading-tight">Harika bir içerik olmuş! Bu motivasyonla devam. 🚀</p>
                    </div>
                    <div className="flex items-center gap-4 px-2">
                      <button className="btn-base text-[9px] font-bold text-text-primary/40 hover:text-text-primary flex items-center gap-1" style={{ color: 'inherit' }}>
                        <Dumbbell size={10} /> {t('like')}
                      </button>
                      <button className="btn-base text-[9px] font-bold text-text-primary/40 hover:text-text-primary">
                        {t('reply')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <Button 
                variant="secondary"
                size="sm"
                className="w-full text-[10px] font-bold cut-corner-sm border border-transparent hover:border-text-primary/10"
                style={{ color: accentColor, backgroundColor: `${accentColor}1a` }}
                onClick={() => setActiveSheet('comments')}
              >
                {t('view_all_comments')}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Story Shares */}
      <AnimatePresence>
        {isStorySharesExpanded && post.storyShares && post.storyShares.users.length > 0 && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-text-primary/5 border-y border-text-primary/5"
            data-swipe-ignore="true"
          >
            <div className="p-4 space-y-3 max-h-[200px] overflow-y-auto no-scrollbar">
              <div className="flex items-center gap-2 mb-2">
                <PlusSquare size={12} className="text-text-primary/60" />
                <span className="text-[10px] font-black uppercase tracking-widest text-text-primary/60">Hikayesinde Paylaşanlar</span>
              </div>
              {post.storyShares.users.map(u => (
                <div key={u.id} className="flex items-center justify-between group cursor-pointer hover:bg-text-primary/5 p-1 rounded transition-colors" onClick={(e) => { e.stopPropagation(); openProfile(u.id); }}>
                  <div className="flex items-center gap-2">
                    <Avatar 
                      src={u.avatar} 
                      size="xs" 
                      sportEmoji={u.branch ? (SPORT_ROLES[u.branch as keyof typeof SPORT_ROLES]?.[0]?.emoji || '🏅') : undefined}
                    />
                    <span className="text-[10px] font-bold">{u.name}</span>
                  </div>
                  <Button variant="ghost" size="xs" className="opacity-0 group-hover:opacity-100 h-6 text-[8px] font-bold uppercase tracking-widest">Profile Git</Button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Reposts */}
      <AnimatePresence>
        {isRepostsExpanded && post.repostedBy && post.repostedBy.length > 0 && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-text-primary/5 border-y border-text-primary/5"
            data-swipe-ignore="true"
          >
            <div className="p-4 space-y-3 max-h-[200px] overflow-y-auto no-scrollbar">
              <div className="flex items-center gap-2 mb-2">
                <Repeat size={12} className="text-text-primary/60" />
                <span className="text-[10px] font-black uppercase tracking-widest text-text-primary/60">Yeniden Paylaşanlar</span>
              </div>
              {post.repostedBy.map((userId, idx) => {
                const repostUser = userMap[userId];
                if (!repostUser) return null;
                return (
                  <motion.div 
                    key={userId} 
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="flex items-center justify-between group p-2 hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
                    onClick={(e) => { e.stopPropagation(); openProfile(repostUser.id); }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar 
                          src={repostUser.avatar} 
                          size="sm" 
                          sportEmoji={repostUser.branch ? (SPORT_ROLES[repostUser.branch]?.[0]?.emoji || '🏅') : undefined}
                        />
                        <div className="absolute -bottom-1 -right-1 rounded-full p-0.5 border-2 border-black" style={{ backgroundColor: accentColor }}>
                          <Repeat size={8} className="text-black" />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[11px] font-bold text-white">@{repostUser.username || repostUser.id}</span>
                        <span className="text-[9px] text-white/40">{repostUser.name}</span>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="xs" 
                      className="opacity-0 group-hover:opacity-100 h-7 px-3 text-[9px] font-bold uppercase tracking-widest border border-white/10 transition-all hover:text-black" 
                      style={{ '--hover-bg': accentColor } as any}
                      onClick={(e) => { e.stopPropagation(); openProfile(repostUser.id); }}
                    >
                      Profile Git
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
});

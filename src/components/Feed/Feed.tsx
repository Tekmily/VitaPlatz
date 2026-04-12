import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, PlusSquare, Gift, UserPlus, UserCheck, Eye, Activity, Brain, Flame, Zap, Target, Trophy, History, Repeat, Pin, PinOff } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { List } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { PostSkeleton } from './PostSkeleton';
import { Post, DEMO_USERS, DEMO_POSTS } from '@/types';
import { SPORT_ROLES } from '@/constants/roles';
import { Avatar, Button } from '../ui/UI';
import { StoryViewer } from '../StoryViewer/StoryViewer';
import { StoryShareOverlay } from '../StoryShareOverlay/StoryShareOverlay';
import { MediaPlayer } from '../MediaPlayer/MediaPlayer';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

export const Feed: React.FC = () => {
  const context = useAppContext();
  const { showToast, setActiveTab, setActiveOverlay, activePostId, currentUser, posts, repostPost, togglePinPost } = context;
  const t = context.t;
  const [selectedStoryUser, setSelectedStoryUser] = React.useState<any | null>(null);
  const stories = DEMO_USERS.filter(u => u.hasStory || u.isLive);
  const listRef = useRef<any>(null);

  useEffect(() => {
    if (activePostId) {
      // In a virtualized list, we'd need to find the index of the post
      // and use listRef.current.scrollToItem(index)
    }
  }, [activePostId]);

  const sortedPosts = React.useMemo(() => {
    if (!posts) return [];
    return [...posts].sort((a, b) => {
      // First priority: Pinned posts
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;

      const parseTime = (ts: string) => {
        if (!ts || ts === 'Now') return 0;
        const match = ts.match(/(\d+)\s*(h|d|w|m|y)/);
        if (!match) return 999999;
        const val = parseInt(match[1]);
        const unit = match[2];
        if (unit === 'h') return val;
        if (unit === 'd') return val * 24;
        if (unit === 'w') return val * 24 * 7;
        if (unit === 'm') return val * 24 * 30;
        if (unit === 'y') return val * 24 * 365;
        return val;
      };
      return parseTime(a.timestamp) - parseTime(b.timestamp);
    });
  }, [posts]);

  const Row = ({ index, style }: { index: number, style: React.CSSProperties }) => (
    <div style={style} className="p-1">
      <PostCard post={sortedPosts[index]} />
    </div>
  );

  return (
    <div className="w-full h-screen pt-0 flex flex-col">
      <AnimatePresence>
        {selectedStoryUser && (
          <StoryViewer 
            initialUser={selectedStoryUser}
            allStoriesUsers={stories}
            onClose={() => setSelectedStoryUser(null)} 
          />
        )}
      </AnimatePresence>

      {/* Stories */}
      <div className="w-full overflow-x-auto no-scrollbar py-4 px-4 border-b border-text-primary/5 flex-shrink-0">
        <div className="flex gap-4 min-w-max">
          <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={() => setActiveOverlay('story-create')}>
            <div className="relative">
              <div className="w-16 h-16 rounded-full p-[2px] bg-text-primary/10 transition-transform group-hover:scale-105">
                <div className="w-full h-full rounded-full border-2 border-bg-primary overflow-hidden">
                  <img src={currentUser.avatar} alt="You" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-lime-primary text-black rounded-full flex items-center justify-center border-2 border-bg-primary shadow-lg">
                <PlusSquare size={12} />
              </div>
            </div>
            <span className="text-[10px] font-bold text-text-primary/60 group-hover:text-text-primary transition-colors">{t('your_story')}</span>
          </div>

          {stories.map(storyUser => (
            <div key={storyUser.id} className="flex flex-col items-center gap-2 cursor-pointer group" onClick={() => setSelectedStoryUser(storyUser)}>
              <div className="relative">
                <div className={cn(
                  "w-16 h-16 rounded-full p-[2px] transition-transform group-hover:scale-105",
                  storyUser.isLive ? "bg-red-500 animate-pulse" : "bg-gradient-to-tr from-lime-primary to-lime-dark"
                )}>
                  <div className="w-full h-full rounded-full border-2 border-bg-primary overflow-hidden">
                    <img src={storyUser.avatar} alt={storyUser.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                {storyUser.isLive && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded shadow-lg">
                    {t('live')}
                  </div>
                )}
              </div>
              <span className="text-[10px] font-bold text-text-primary/60 group-hover:text-text-primary transition-colors max-w-[64px] truncate text-center">
                {storyUser.username}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Posts */}
      <div className="flex-1 w-full overflow-hidden">
        <div className="w-full h-full overflow-y-auto p-4 columns-1 sm:columns-2 gap-4 space-y-4">
          {sortedPosts.map((post) => (
            <div key={post.id} className="break-inside-avoid mb-4">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const { setActiveSheet, showToast, currentUser, followUser, unfollowUser, savePost, setActiveProfileUserId, setIsMessageWindowOpen, setPendingStoryMedia, setActiveOverlay, accentColor, t, repostPost, setActivePostId, togglePinPost } = useAppContext();
  const user = DEMO_USERS.find(u => u.id === post.userId) || DEMO_USERS[0];
  const roleInfo = SPORT_ROLES[user.branch]?.find(r => r.name === user.sportRole);
  const [liked, setLiked] = React.useState(false);
  const [isCommentsExpanded, setIsCommentsExpanded] = React.useState(false);
  const [isSharesExpanded, setIsSharesExpanded] = React.useState(false);
  const [isStorySharesExpanded, setIsStorySharesExpanded] = React.useState(false);
  const [isRepostsExpanded, setIsRepostsExpanded] = React.useState(false);
  const [showStoryShare, setShowStoryShare] = React.useState(false);
  const [fireCount, setFireCount] = React.useState(Math.floor(Math.random() * 50));
  const [isFired, setIsFired] = React.useState(false);

  const isFollowing = currentUser.following.includes(user.id);
  const isSaved = currentUser.savedPosts.includes(post.id);
  const isReposted = post.repostedBy?.includes(currentUser.id);

  const handleBookmark = () => {
    savePost(post.id);
  };

  const handleRepost = () => {
    repostPost(post.id);
    setIsRepostsExpanded(!isRepostsExpanded);
  };

  const handleFollow = () => {
    if (isFollowing) {
      unfollowUser(user.id);
    } else {
      followUser(user.id);
    }
  };

  const handleUserClick = () => {
    setActiveProfileUserId(user.id);
  };

  const handleShareToStory = () => {
    if (!post.media) {
      showToast('Bu gönderide paylaşılacak medya bulunamadı.');
      return;
    }

    // Simulate "suitability" check (e.g., aspect ratio)
    // For demo: if it's a reel or has a specific property, it's suitable
    const isSuitable = post.type === 'reel' || Math.random() > 0.5;

    if (isSuitable) {
      showToast('Hikayeniz otomatik olarak paylaşıldı! 🚀');
      // In a real app, we would add this to the user's stories list
    } else {
      setPendingStoryMedia(post.media);
      setActiveOverlay('story-create');
      showToast('Format uygun değil, lütfen düzenleyin.');
    }
  };

  return (
    <div className="logo-style-card !p-0 overflow-hidden">
      {post.isRepost && post.originalAuthorId && (
        <div className="px-4 pt-3 pb-1 flex items-center gap-2 text-text-primary/40">
          <Repeat size={14} />
          <span className="text-[10px] font-bold">
            {DEMO_USERS.find(u => u.id === post.originalAuthorId)?.name} tarafından paylaşılan gönderiyi yeniden paylaştı
          </span>
        </div>
      )}
      <AnimatePresence>
        {showStoryShare && <StoryShareOverlay onClose={() => setShowStoryShare(false)} />}
      </AnimatePresence>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={handleUserClick}>
          <Avatar src={user.avatar} size="md" roleEmoji={roleInfo?.emoji} roleName={roleInfo?.name} />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold">{user.name}</span>
              {roleInfo && (
                <span className="text-[10px] font-bold text-lime-primary ml-1 bg-lime-primary/10 px-1.5 py-0.5 rounded-full">
                  {roleInfo.emoji} {user.sportRole}
                </span>
              )}
              {user.isVerified && <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center text-[8px]">✓</div>}
              {post.isMVP && (
                <div className="flex items-center gap-1 bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border border-yellow-500/30 ml-1">
                  <Trophy size={10} /> MVP
                </div>
              )}
              {user.id !== currentUser.id && (
                <Button 
                  onClick={(e) => { e.stopPropagation(); handleFollow(); }}
                  variant="glass"
                  size="xs"
                  className={cn(
                    "ml-2 h-7 w-7 p-0 flex items-center justify-center",
                    isFollowing ? "text-lime-primary border-lime-primary/30" : "text-text-primary/60"
                  )}
                >
                  {isFollowing ? <UserCheck size={14} /> : <UserPlus size={14} />}
                </Button>
              )}
            </div>
            <span className="text-xs text-text-primary/40">@{user.username} • {post.timestamp}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {post.userId === currentUser.id && (
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn("h-8 w-8", post.isPinned ? "text-lime-primary" : "text-text-primary/40")}
              onClick={() => togglePinPost(post.id)}
            >
              {post.isPinned ? <PinOff size={18} /> : <Pin size={18} />}
            </Button>
          )}
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-text-primary/40 hover:text-text-primary" 
            onClick={() => showToast('Menü')}
          >
            <MoreHorizontal size={20} />
          </Button>
        </div>
      </div>

      <div className="px-4 pb-3">
        <p className="text-sm text-text-primary/80 leading-relaxed">{post.content}</p>
      </div>

      {post.media && post.type === 'post' && (
        <div className="relative aspect-video overflow-hidden logo-style-item !p-0 !border-none">
          <img 
            src={post.media} 
            alt="post media" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
          
          {/* View Count Overlay */}
          <div className="absolute top-3 right-3 logo-style-overlay px-2 py-1 z-10 gap-1.5">
            <Activity size={12} style={{ color: accentColor }} />
            <span className="text-[10px] font-black text-white">{post.views || 0}</span>
          </div>
        </div>
      )}

      {post.media && post.type === 'reel' && (
        <div className="px-4 pb-4">
          <MediaPlayer 
            url="https://www.youtube.com/watch?v=Wf9GncTMjjs" 
            autoPlay={true}
          />
        </div>
      )}

      {/* Separator */}
      <div className="px-4 pb-2">
        <div className="h-px bg-text-primary/10" />
      </div>

      <div className="px-4 pb-2 flex items-center gap-4">
        <span 
          onClick={() => setIsCommentsExpanded(!isCommentsExpanded)}
          className={cn('inline-flex items-center gap-1.5 cursor-pointer transition-colors', isCommentsExpanded ? 'text-lime-primary' : 'text-text-primary/60 hover:text-lime-primary')}
        >
          <MessageCircle size={16} />
          <span className="text-xs font-bold">{post.comments} Yorum</span>
        </span>

        {post.storyShares && post.storyShares.count > 0 && (
          <span 
            onClick={() => setIsStorySharesExpanded(!isStorySharesExpanded)}
            className={cn('inline-flex items-center gap-1.5 cursor-pointer transition-colors', isStorySharesExpanded ? 'text-lime-primary' : 'text-text-primary/60 hover:text-lime-primary')}
          >
            <History size={16} />
            <span className="text-xs font-bold">{post.storyShares.count} Paylaşım</span>
          </span>
        )}

        <span 
          onClick={() => setIsRepostsExpanded(!isRepostsExpanded)}
          className={cn('inline-flex items-center gap-1.5 cursor-pointer transition-colors', isRepostsExpanded ? 'text-lime-primary' : 'text-text-primary/60 hover:text-lime-primary')}
        >
          <Repeat size={16} />
          <span className="text-xs font-bold">{post.reposts} Yeniden Paylaşım</span>
        </span>
      </div>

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
                  <Avatar src={`https://i.pravatar.cc/150?u=${i + 10}`} size="sm" />
                  <div className="flex-1 space-y-1">
                    <div className="bg-text-primary/5 p-3 rounded-2xl">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-bold">Sporcu {i}</span>
                        <span className="text-[8px] text-text-primary/20">{i}s önce</span>
                      </div>
                      <p className="text-[11px] text-text-primary/80 leading-tight">Harika bir içerik olmuş! Bu motivasyonla devam. 🚀</p>
                    </div>
                    <div className="flex items-center gap-4 px-2">
                      <button className="text-[9px] font-bold text-text-primary/40 hover:text-lime-primary flex items-center gap-1">
                        <Heart size={10} /> {t('like')}
                      </button>
                      <button className="text-[9px] font-bold text-text-primary/40 hover:text-lime-primary">
                        {t('reply')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button 
                className="w-full py-2 text-[10px] text-lime-primary font-bold hover:underline bg-lime-primary/5 rounded-xl"
                onClick={() => setActiveSheet('comments')}
              >
                {t('view_all_comments')}
              </button>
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
                <div key={u.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-2">
                    <Avatar src={u.avatar} size="xs" />
                    <span className="text-[10px] font-bold">{u.name}</span>
                  </div>
                  <Button variant="ghost" size="xs" className="opacity-0 group-hover:opacity-100 h-6 text-[8px] font-bold uppercase tracking-widest" onClick={(e) => { e.stopPropagation(); setActiveProfileUserId(u.id); }}>Profile Git</Button>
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
                const repostUser = DEMO_USERS.find(u => u.id === userId);
                if (!repostUser) return null;
                return (
                  <motion.div 
                    key={userId} 
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="flex items-center justify-between group p-2 hover:bg-white/5 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar src={repostUser.avatar} size="sm" />
                        <div className="absolute -bottom-1 -right-1 bg-lime-primary rounded-full p-0.5 border-2 border-black">
                          <Repeat size={8} className="text-black" />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[11px] font-bold text-white">@{repostUser.id}</span>
                        <span className="text-[9px] text-white/40">{repostUser.name}</span>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="xs" 
                      className="opacity-0 group-hover:opacity-100 h-7 px-3 text-[9px] font-bold uppercase tracking-widest border border-white/10 hover:bg-lime-primary hover:text-black hover:border-lime-primary transition-all" 
                      onClick={(e) => { e.stopPropagation(); setActiveProfileUserId(repostUser.id); }}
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

      <div className="p-2 sm:p-4 flex items-center justify-between border-t border-text-primary/5 gap-2 sm:gap-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setLiked(!liked)}
          className={cn('card-action-btn flex-1 sm:flex-none px-0 sm:px-3 h-8 sm:h-9', liked ? 'text-lime-primary' : '')}
        >
          <Heart size={18} className="sm:w-5 sm:h-5" fill={liked ? 'currentColor' : 'none'} />
          <span className="text-[10px] sm:text-xs font-bold">{post.likes + (liked ? 1 : 0)}</span>
        </Button>

        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => {
            setActivePostId(post.id);
            setActiveSheet('share');
          }}
          className="card-action-btn flex-1 sm:flex-none px-0 sm:px-3 h-8 sm:h-9"
        >
          <Share2 size={18} className="sm:w-5 sm:h-5" />
        </Button>

        <Button 
          variant="ghost" 
          size="sm"
          onClick={handleShareToStory}
          className="card-action-btn flex-1 sm:flex-none px-0 sm:px-3 h-8 sm:h-9 text-blue-500 hover:bg-blue-500/10"
        >
          <PlusSquare size={18} className="sm:w-5 sm:h-5" />
        </Button>

        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setActiveSheet('gift')}
          className="card-action-btn flex-1 sm:flex-none px-0 sm:px-3 h-8 sm:h-9 text-yellow-500 hover:bg-yellow-500/10"
        >
          <Gift size={18} className="sm:w-5 sm:h-5" />
        </Button>

        <Button 
          variant="ghost"
          size="sm"
          className={cn('card-icon-btn flex-1 sm:flex-none px-0 sm:px-3 h-8 sm:h-9', isSaved ? 'text-lime-primary' : '')} 
          onClick={handleBookmark}
        >
          <Bookmark size={18} className="sm:w-5 sm:h-5" fill={isSaved ? 'currentColor' : 'none'} />
        </Button>
      </div>
    </div>
  );
};

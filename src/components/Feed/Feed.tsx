import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, PlusSquare, Gift, UserPlus, UserCheck, Eye, Activity } from 'lucide-react';
import { Post, DEMO_USERS, DEMO_POSTS } from '@/types';
import { SPORT_ROLES } from '@/constants/roles';
import { Avatar, Button } from '../ui/UI';
import { StoryViewer } from '../StoryViewer/StoryViewer';
import { StoryShareOverlay } from '../StoryShareOverlay/StoryShareOverlay';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

export const Feed: React.FC = () => {
  const { showToast, setActiveTab, setActiveOverlay, activePostId } = useAppContext();
  const [selectedStoryUser, setSelectedStoryUser] = React.useState<any | null>(null);
  const stories = DEMO_USERS.filter(u => u.hasStory || u.isLive);

  useEffect(() => {
    if (activePostId) {
      const element = document.getElementById(`post-${activePostId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activePostId]);

  const sortedPosts = React.useMemo(() => {
    return [...DEMO_POSTS].sort((a, b) => {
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
  }, []);

  return (
    <div 
      className="w-full pt-0"
      onTouchStart={(e) => {
        const touch = e.touches[0];
        (e.currentTarget as any).startY = touch.clientY;
      }}
      onTouchEnd={(e) => {
        const touch = e.changedTouches[0];
        const startY = (e.currentTarget as any).startY;
        if (touch.clientY - startY > 100) {
          showToast('Akış yenileniyor...');
          window.location.reload();
        }
      }}
    >
      {/* Stories */}
      <div className="sticky top-0 z-30 bg-bg-primary/95 backdrop-blur-md py-3 border-b border-text-primary/5 logo-style-card !p-3 !rounded-none">
        <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 touch-action-pan-y" style={{ touchAction: 'pan-y' }} data-swipe-ignore="true">
          <div className="flex flex-col items-center gap-1 shrink-0 cursor-pointer" onClick={() => setActiveOverlay('story-create')}>
            <div className="relative">
              <Avatar src={DEMO_USERS[0].avatar} size="lg" cut={true} />
              <div className="absolute bottom-0 right-0 bg-lime-primary rounded-full p-0.5 border-2 border-black">
                <PlusSquare size={12} className="text-black" />
              </div>
            </div>
            <span className="text-[10px] text-text-primary/60">Paylaş</span>
          </div>
          {stories.map(user => (
            <div key={user.id} className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group" onClick={() => setSelectedStoryUser(user)}>
              <Avatar src={user.avatar} size="lg" hasStory={user.hasStory} isLive={user.isLive} cut={true} />
              <span className="text-[10px] text-text-primary/60 group-hover:text-text-primary transition-colors">{user.username}</span>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedStoryUser && (
          <StoryViewer 
            initialUser={selectedStoryUser}
            allStoriesUsers={stories}
            onClose={() => setSelectedStoryUser(null)} 
          />
        )}
      </AnimatePresence>

      {/* Posts */}
      <div className="columns-1 md:columns-2 gap-6 px-4 logo-style-item !bg-transparent !border-none pb-6">
        {sortedPosts.map(post => (
          <div key={post.id} id={`post-${post.id}`} className="break-inside-avoid mb-6">
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
};

const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const { setActiveSheet, showToast, currentUser, followUser, unfollowUser, savePost, setActiveProfileUserId, setIsMessageWindowOpen, setPendingStoryMedia, setActiveOverlay, accentColor } = useAppContext();
  const user = DEMO_USERS.find(u => u.id === post.userId) || DEMO_USERS[0];
  const roleInfo = SPORT_ROLES[user.branch]?.find(r => r.name === user.sportRole);
  const [liked, setLiked] = React.useState(false);
  const [isCommentsExpanded, setIsCommentsExpanded] = React.useState(false);
  const [isSharesExpanded, setIsSharesExpanded] = React.useState(false);
  const [showStoryShare, setShowStoryShare] = React.useState(false);

  const isFollowing = currentUser.following.includes(user.id);
  const isSaved = currentUser.savedPosts.includes(post.id);

  const handleBookmark = () => {
    savePost(post.id);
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
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-text-primary/40 hover:text-text-primary" 
          onClick={() => showToast('Menü')}
        >
          <MoreHorizontal size={20} />
        </Button>
      </div>

      <div className="px-4 pb-3">
        <p className="text-sm text-text-primary/80 leading-relaxed">{post.content}</p>
      </div>

      {post.media && post.type === 'post' && (
        <div className="relative aspect-square md:aspect-video overflow-hidden logo-style-item !p-0 !border-none">
          <img 
            src={post.media} 
            alt="post media" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          {/* View Count Overlay */}
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-xl flex items-center gap-1.5 border border-white/10 z-10">
            <Activity size={12} style={{ color: accentColor }} />
            <span className="text-[10px] font-black text-white">{post.views || 0}</span>
          </div>
        </div>
      )}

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
                        <Heart size={10} /> Beğen
                      </button>
                      <button className="text-[9px] font-bold text-text-primary/40 hover:text-lime-primary">
                        Yanıtla
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button 
                className="w-full py-2 text-[10px] text-lime-primary font-bold hover:underline bg-lime-primary/5 rounded-xl"
                onClick={() => setActiveSheet('comments')}
              >
                Tüm yorumları gör...
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Story Shares */}
      <AnimatePresence>
        {isSharesExpanded && post.storyShares && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-lime-primary/5 border-y border-lime-primary/10"
            data-swipe-ignore="true"
          >
            <div className="p-4 space-y-3 max-h-[200px] overflow-y-auto no-scrollbar">
              <div className="flex items-center gap-2 mb-2">
                <PlusSquare size={12} className="text-lime-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-lime-primary">Hikayesine Ekleyenler</span>
              </div>
              {post.storyShares.users.map(u => (
                <div key={u.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-2">
                    <Avatar src={u.avatar} size="xs" />
                    <span className="text-[10px] font-bold">{u.name}</span>
                  </div>
                  <Button variant="ghost" size="xs" className="opacity-0 group-hover:opacity-100 h-6 text-[8px] font-bold uppercase tracking-widest">Profile Git</Button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 flex items-center justify-between border-t border-text-primary/5">
        <div className="flex items-center gap-2 md:gap-3 post-action-group">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setLiked(!liked)}
            className={cn('card-action-btn', liked ? 'text-red-500' : '')}
          >
            <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
            <span className="text-xs font-bold">{post.likes + (liked ? 1 : 0)}</span>
          </Button>

          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setIsCommentsExpanded(!isCommentsExpanded)}
            className={cn('card-action-btn', isCommentsExpanded ? 'text-lime-primary' : '')}
          >
            <MessageCircle size={20} />
            <span className="text-xs font-bold">{post.comments}</span>
          </Button>

          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setActiveSheet('gift')}
            className="card-action-btn"
          >
            <Gift size={20} />
            <span className="text-xs font-bold">{post.gifts}</span>
          </Button>

          <Button 
            variant="ghost" 
            size="sm"
            onClick={handleShareToStory}
            className="card-action-btn"
          >
            <PlusSquare size={20} />
            <span className="text-xs font-bold">{post.storyShares?.count || 0}</span>
          </Button>

          {post.storyShares && (
            <button 
              onClick={() => setIsSharesExpanded(!isSharesExpanded)}
              className="flex items-center gap-1 group ml-2"
            >
              <div className="flex -space-x-2">
                {post.storyShares.users.slice(0, 3).map(u => (
                  <Avatar key={u.id} src={u.avatar} size="xs" className="border-2 border-bg-card" />
                ))}
              </div>
              <span className="text-[10px] font-bold text-text-primary/40 group-hover:text-lime-primary transition-colors">
                +{post.storyShares.count} hikaye
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 post-action-group">
          <Button variant="ghost" size="icon" className="card-icon-btn" onClick={() => setActiveSheet('share')}>
            <Share2 size={20} />
          </Button>
          <Button 
            variant="ghost"
            size="icon"
            className={cn('card-icon-btn', isSaved ? 'text-lime-primary' : '')} 
            onClick={handleBookmark}
          >
            <Bookmark size={20} fill={isSaved ? 'currentColor' : 'none'} />
          </Button>
        </div>
      </div>
    </div>
  );
};

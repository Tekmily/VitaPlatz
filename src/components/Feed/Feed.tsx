import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, PlusSquare, Gift, UserPlus, UserCheck } from 'lucide-react';
import { Post, DEMO_USERS, DEMO_POSTS } from '@/types';
import { Avatar, Button } from '../ui/UI';
import { StoryViewer } from '../StoryViewer/StoryViewer';
import { StoryShareOverlay } from '../StoryShareOverlay/StoryShareOverlay';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

export const Feed: React.FC = () => {
  const { showToast, setActiveTab, setActiveOverlay } = useAppContext();
  const [selectedStoryUser, setSelectedStoryUser] = React.useState<any | null>(null);
  const stories = DEMO_USERS.filter(u => u.hasStory || u.isLive);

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
          <div className="flex flex-col items-center gap-1 shrink-0 cursor-pointer" onClick={() => setActiveOverlay('create-menu')}>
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 logo-style-item !bg-transparent !border-none">
        {DEMO_POSTS.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const { setActiveSheet, showToast, currentUser, followUser, unfollowUser, savePost, setActiveProfileUserId, setIsMessageWindowOpen } = useAppContext();
  const user = DEMO_USERS.find(u => u.id === post.userId) || DEMO_USERS[0];
  const [liked, setLiked] = React.useState(false);
  const [isExpanded, setIsExpanded] = React.useState(false);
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

  return (
    <div className="logo-style-card !p-0 overflow-hidden">
      <AnimatePresence>
        {showStoryShare && <StoryShareOverlay onClose={() => setShowStoryShare(false)} />}
      </AnimatePresence>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={handleUserClick}>
          <Avatar src={user.avatar} size="md" />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold">{user.name}</span>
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
          onClick={() => showToast('Seçenekler')}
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
        </div>
      )}

      {/* Expandable Comments */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-text-primary/5 border-y border-text-primary/5"
          >
            <div className="p-4 space-y-3">
              {[1, 2].map(i => (
                <div key={i} className="flex gap-2">
                  <Avatar src={`https://i.pravatar.cc/150?u=${i}`} size="sm" />
                  <div className="flex-1 bg-text-primary/5 p-2 rounded-xl">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-bold">User {i}</span>
                      <span className="text-[8px] text-text-primary/20">2m ago</span>
                    </div>
                    <p className="text-[10px] text-text-primary/80">Harika bir içerik olmuş! 👏</p>
                  </div>
                </div>
              ))}
              <button 
                className="text-[10px] text-lime-primary font-bold hover:underline"
                onClick={() => setActiveSheet('comments')}
              >
                Tüm yorumları gör...
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 flex items-center justify-between border-t border-text-primary/5">
        <div className="flex items-center gap-6">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setLiked(!liked)}
            className={cn('flex items-center gap-1.5 transition-colors h-auto p-2 cut-corner bg-black/5 hover:bg-black/10', liked ? 'text-red-500' : 'text-text-primary/60 hover:text-text-primary')}
          >
            <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
            <span className="text-xs font-bold">{post.likes + (liked ? 1 : 0)}</span>
          </Button>
          <button 
            className="logo-style-button px-4 py-2 text-[10px]" 
            onClick={() => setShowStoryShare(true)}
          >
            <MessageCircle size={16} />
            <span>Hikaye</span>
          </button>
          <Button variant="ghost" size="icon" className="text-text-primary/60 hover:text-text-primary transition-colors h-auto p-2 cut-corner bg-black/5 hover:bg-black/10" onClick={() => setActiveSheet('share')}>
            <Share2 size={20} />
          </Button>
          <Button variant="ghost" size="icon" className="text-text-primary/60 hover:text-text-primary transition-colors h-auto p-2 cut-corner bg-black/5 hover:bg-black/10" onClick={() => setActiveSheet('gift')}>
            <Gift size={20} />
          </Button>
        </div>
        <Button 
          variant="ghost"
          size="icon"
          className={cn('transition-colors h-auto p-2 cut-corner bg-black/5 hover:bg-black/10', isSaved ? 'text-lime-primary' : 'text-text-primary/60 hover:text-text-primary')} 
          onClick={handleBookmark}
        >
          <Bookmark size={20} fill={isSaved ? 'currentColor' : 'none'} />
        </Button>
      </div>
    </div>
  );
};

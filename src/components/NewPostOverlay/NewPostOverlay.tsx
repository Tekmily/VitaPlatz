import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image, Video, BarChart2, MapPin, Send, Music, Sparkles, Type, Camera, Mic } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';
import { Post } from '@/types';

export const NewPostOverlay: React.FC = () => {
  const { setActiveOverlay, showToast, currentUser, t, activePostId, posts, setPosts, setActivePostId, accentColor } = useAppContext();
  const [content, setContent] = useState('');
  const [selectedMusic, setSelectedMusic] = useState<string | null>(null);
  const [selectedEffect, setSelectedEffect] = useState<string | null>(null);
  const [videoSearchQuery, setVideoSearchQuery] = useState('');
  const [isSearchingVideo, setIsSearchingVideo] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const { getVideo } = useAppContext();

  const handleVideoSearch = async () => {
    if (!videoSearchQuery.trim()) return;
    setIsSearchingVideo(true);
    const url = await getVideo(videoSearchQuery);
    if (url) {
      setSelectedVideo(url);
      showToast('Video bulundu ve eklendi!');
    } else {
      showToast('Video bulunamadı.');
    }
    setIsSearchingVideo(false);
  };

  const originalPost = activePostId ? posts.find(p => p.id === activePostId) : null;

  const handlePost = () => {
    if (!content.trim()) return;
    
    if (originalPost) {
      // Handle Repost
      const newRepost: Post = {
        id: `repost-${Date.now()}`,
        userId: currentUser.id,
        type: originalPost.type,
        content: content, // User's custom content
        media: selectedVideo || originalPost.media,
        likes: 0,
        comments: 0,
        gifts: 0,
        reposts: 0,
        timestamp: 'Now',
        isMVP: false,
        repostedBy: [],
        isRepost: true,
        originalPostId: originalPost.id,
        originalAuthorId: originalPost.userId
      };
      
      setPosts(prev => [newRepost, ...prev]);
      
      // Update original post repost count
      setPosts(prev => prev.map(p => {
        if (p.id === originalPost.id) {
          return {
            ...p,
            reposts: p.reposts + 1,
            repostedBy: [...(p.repostedBy || []), currentUser.id]
          };
        }
        return p;
      }));

      showToast('Gönderi duvarınızda paylaşıldı');
      setActivePostId(null);
    } else {
      // Handle Regular Post
      const newPost: Post = {
        id: `post-${Date.now()}`,
        userId: currentUser.id,
        type: selectedVideo ? 'reel' : 'post',
        content: content,
        media: selectedVideo || undefined,
        likes: 0,
        comments: 0,
        gifts: 0,
        reposts: 0,
        timestamp: 'Now',
        isMVP: false,
        repostedBy: []
      };
      setPosts(prev => [newPost, ...prev]);
      showToast(t('message_sent'));
    }
    
    setActiveOverlay('none');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay backdrop-blur-2xl"
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="modal-content max-w-2xl !border-none shadow-none"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        <div className="relative p-6 md:p-10 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-lime-primary uppercase tracking-[0.2em]">Yaratıcı Mod</span>
              <h2 className="text-5xl font-display font-black text-white italic uppercase tracking-tighter leading-none">
                {originalPost ? 'Yeniden' : 'Yeni'} <span className="text-lime-primary">{originalPost ? 'Paylaş' : 'Paylaşım'}</span>
              </h2>
            </div>
            <button 
              onClick={() => setActiveOverlay('none')}
              className="w-14 h-14 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all hover:rotate-90"
            >
              <X size={28} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Column: Input Area */}
            <div className="md:col-span-7 space-y-6">
              <div className="logo-style-card !bg-white/5 !border-white/10 min-h-[300px] flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar src={currentUser.avatar} size="md" />
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white">{currentUser.name}</span>
                    <span className="text-[10px] text-white/40 uppercase tracking-widest">@{currentUser.username}</span>
                  </div>
                </div>

                <textarea
                  autoFocus
                  placeholder={originalPost ? "Bu gönderi hakkında ne düşünüyorsun?" : "Neler oluyor? Spor dünyanı paylaş..."}
                  className="flex-1 bg-transparent border-none outline-none resize-none text-xl text-white placeholder:text-white/20"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />

                {selectedVideo && (
                  <div className="mt-4 relative rounded-2xl overflow-hidden aspect-video border border-white/10">
                    <video 
                      {...({
                        src: selectedVideo, 
                        className: "w-full h-full object-cover", 
                        autoPlay: true, 
                        muted: true, 
                        loop: true, 
                        playsInline: true, 
                        referrerPolicy: "no-referrer"
                      } as any)}
                    />
                    <button 
                      onClick={() => setSelectedVideo(null)}
                      className="absolute top-2 right-2 w-8 h-8 bg-black/60 rounded-full flex items-center justify-center text-white"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}

                {isSearchingVideo && (
                  <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3">
                    <div className="w-4 h-4 border-2 border-lime-primary border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs font-bold text-white/60">Video aranıyor...</span>
                  </div>
                )}

                {/* Video Search Input (Conditional) */}
                <div className="mt-4 flex gap-2">
                  <input 
                    type="text"
                    placeholder="Video ara (örn: football, basketball)..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-lime-primary/50"
                    value={videoSearchQuery}
                    onChange={(e) => setVideoSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleVideoSearch()}
                  />
                  <Button variant="primary" size="sm" onClick={handleVideoSearch} disabled={isSearchingVideo}>
                    Ara
                  </Button>
                </div>

                {originalPost && (
                  <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2">
                      <Avatar src={`https://i.pravatar.cc/150?u=${originalPost.userId}`} size="xs" />
                      <span className="text-xs font-bold text-white/60">@{originalPost.userId}</span>
                    </div>
                    <p className="text-sm text-white/80 line-clamp-2 italic">"{originalPost.content}"</p>
                  </div>
                )}

                {selectedMusic && (
                  <div className="mt-4 p-3 bg-lime-primary/10 border border-lime-primary/20 rounded-xl flex items-center gap-3 animate-fade">
                    <Music size={16} className="text-lime-primary" />
                    <span className="text-xs font-bold text-lime-primary uppercase tracking-wider">{selectedMusic}</span>
                    <button onClick={() => setSelectedMusic(null)} className="ml-auto text-lime-primary/40 hover:text-lime-primary">
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
                <ActionButton icon={<Image size={18} />} label="Fotoğraf" />
                <ActionButton icon={<Video size={18} />} label="Video" />
                <ActionButton icon={<Camera size={18} />} label="Kamera" />
                <ActionButton icon={<Mic size={18} />} label="Ses" />
                <ActionButton icon={<MapPin size={18} />} label="Konum" />
              </div>
            </div>

            {/* Right Column: Creative Tools */}
            <div className="md:col-span-5 space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Araçlar</span>
                
                <div className="grid grid-cols-1 gap-3">
                  <ToolButton 
                    icon={<Music size={20} />} 
                    label="Müzik Ekle" 
                    active={!!selectedMusic}
                    onClick={() => setSelectedMusic('Champion Sound - 2026')}
                  />
                  <ToolButton 
                    icon={<Sparkles size={20} />} 
                    label="Efektler" 
                    active={!!selectedEffect}
                    onClick={() => setSelectedEffect('Vibrant Stadium')}
                  />
                  <ToolButton 
                    icon={<Type size={20} />} 
                    label="Altyazı / Metin" 
                  />
                  <ToolButton 
                    icon={<BarChart2 size={20} />} 
                    label="Anket Oluştur" 
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <button 
                  disabled={!content.trim()}
                  onClick={handlePost}
                  className="w-full py-6 bg-lime-primary text-black font-black text-2xl uppercase italic tracking-tighter rounded-2xl flex items-center justify-center gap-3 hover:bg-lime-dark transition-all hover:scale-[1.02] active:scale-95 shadow-[0_20px_40px_rgba(196,240,0,0.2)] disabled:opacity-50 disabled:scale-100 disabled:shadow-none group"
                >
                  Paylaş <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ActionButton: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <button className="flex items-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-all shrink-0 group">
    <div className="text-white/60 group-hover:text-lime-primary transition-colors">{icon}</div>
    <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
  </button>
);

const ToolButton: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full p-4 rounded-2xl border flex items-center gap-4 transition-all group",
      active 
        ? "bg-lime-primary border-lime-primary text-black" 
        : "bg-white/5 border-white/10 text-white hover:bg-white/10"
    )}
  >
    <div className={cn("transition-transform group-hover:scale-110", active ? "text-black" : "text-lime-primary")}>
      {icon}
    </div>
    <span className="font-bold uppercase tracking-tighter">{label}</span>
    {active && <div className="ml-auto w-2 h-2 bg-black rounded-full animate-pulse" />}
  </button>
);

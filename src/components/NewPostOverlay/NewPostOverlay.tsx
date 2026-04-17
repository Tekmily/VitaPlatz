/**
 * PURPOSE:
 * Kullanıcıların yeni bir gönderi (metin, fotoğraf veya video/reel) oluşturmasını sağlayan modal bileşeni.
 * 
 * WHY:
 * Kullanıcıların platformda içerik üreterek etkileşime girmesini ve deneyimlerini paylaşmasını sağlar.
 * 
 * HOW:
 * - `content` state'i ile metin içeriğini tutar.
 * - `contentType` state'i ile gönderi türünü (text, photo, video) belirler.
 * - `videoService` üzerinden video araması (`handleVideoSearch`) yapabilir.
 * - `engagementScore` ile kullanıcının girdiği içeriğe göre tahmini bir etkileşim puanı hesaplar.
 * - `handlePost` fonksiyonu ile yeni gönderiyi oluşturup `posts` state'ine ekler.
 * 
 * CONTEXT:
 * `CreateMenu` üzerinden "Gönderi Paylaş" seçeneğine tıklandığında açılır.
 */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image, Video, BarChart2, MapPin, Send, Music, Sparkles, Type, Camera, Mic, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';
import { Post } from '@/types';

/**
 * PURPOSE:
 * Yeni gönderi oluşturma modalı.
 */
export const NewPostOverlay: React.FC = () => {
  const { setActiveOverlay, showToast, currentUser, t, activePostId, posts, setPosts, setActivePostId, accentColor } = useAppContext();
  const [content, setContent] = useState('');
  const [contentType, setContentType] = useState<'text' | 'video' | 'photo'>('text');
  const [selectedMusic, setSelectedMusic] = useState<string | null>(null);
  const [isSearchingVideo, setIsSearchingVideo] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [engagementScore, setEngagementScore] = useState(0);

  const { getVideo } = useAppContext();

  const handleVideoSearch = async (query: string) => {
    setIsSearchingVideo(true);
    const url = await getVideo(query);
    if (url) {
      setSelectedVideo(url);
      setEngagementScore(prev => Math.min(prev + 30, 100));
      showToast('Video eklendi ve etkileşim puanı arttı!');
    }
    setIsSearchingVideo(false);
  };

  const handlePost = () => {
    if (!content.trim()) return;
    
    const newPost: Post = {
      id: `post-${Date.now()}`,
      userId: currentUser.id,
      type: contentType === 'video' ? 'reel' : 'post',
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
        className="modal-content max-w-4xl !border-none shadow-none"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        <div className="p-8 md:p-12 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">İçerik Stüdyosu</h2>
            <button onClick={() => setActiveOverlay('none')} className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white">
              <X size={24} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Editor */}
            <div className="space-y-6">
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10 min-h-[300px] flex flex-col">
                <textarea
                  placeholder="Neler oluyor? Spor dünyanı paylaş..."
                  className="flex-1 bg-transparent border-none outline-none resize-none text-xl text-white placeholder:text-white/20"
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    setEngagementScore(Math.min(e.target.value.length / 2, 50));
                  }}
                />
                
                {/* Contextual Media Area */}
                {contentType === 'video' && (
                  <div className="mt-4">
                    <input 
                      type="text"
                      placeholder="Video ara..."
                      className="w-full bg-black/20 rounded-xl p-3 text-white"
                      onKeyPress={(e) => e.key === 'Enter' && handleVideoSearch(e.currentTarget.value)}
                    />
                  </div>
                )}
              </div>

              {/* Engagement Meter */}
              <div className="bg-black/20 p-4 rounded-2xl border border-white/5">
                <div className="flex justify-between text-xs font-bold text-white/60 mb-2">
                  <span>Etkileşim Potansiyeli</span>
                  <span>%{engagementScore}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-lime-primary transition-all duration-500" style={{ width: `${engagementScore}%` }} />
                </div>
              </div>
            </div>

            {/* Contextual Tools */}
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-3">
                <ToolButton icon={<Type size={20} />} label="Metin" active={contentType === 'text'} onClick={() => setContentType('text')} />
                <ToolButton icon={<Video size={20} />} label="Video" active={contentType === 'video'} onClick={() => setContentType('video')} />
                <ToolButton icon={<Image size={20} />} label="Foto" active={contentType === 'photo'} onClick={() => setContentType('photo')} />
              </div>

              <div className="bg-white/5 p-6 rounded-3xl border border-white/10 space-y-4">
                <ToolButton icon={<Music size={20} />} label="Müzik Ekle" active={!!selectedMusic} onClick={() => { setSelectedMusic('Champion Sound'); setEngagementScore(p => p + 10); }} />
                <ToolButton icon={<Mic size={20} />} label="Sesle Yaz" onClick={() => showToast('Dinleniyor...')} />
                <ToolButton icon={<BarChart2 size={20} />} label="Anket Ekle" onClick={() => setEngagementScore(p => p + 20)} />
              </div>

              <Button 
                variant="primary" 
                className="w-full h-16 rounded-2xl font-black uppercase tracking-widest text-lg"
                onClick={handlePost}
              >
                Paylaş <Send size={20} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ToolButton: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all",
      active 
        ? "bg-lime-primary border-lime-primary text-black" 
        : "bg-white/5 border-white/10 text-white hover:bg-white/10"
    )}
  >
    {icon}
    <span className="text-xs font-bold uppercase">{label}</span>
  </button>
);

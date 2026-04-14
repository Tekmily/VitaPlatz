import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Search, TrendingUp, Grid, MapPin, Users, Heart, MessageCircle, X } from 'lucide-react';
import { Avatar, Badge, Button } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

import { SPORTS_DATA } from '@/constants';

const TRENDING_HASHTAGS = SPORTS_DATA.slice(0, 12).map(s => `#${s.id.toLowerCase().replace(/\s+/g, '')}`);

export const Explore: React.FC = () => {
  const { showToast, t, getVideo, sportsData } = useAppContext();
  const [selectedSport, setSelectedSport] = useState<any | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoadingVideo, setIsLoadingVideo] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const TRENDING_HASHTAGS = sportsData.slice(0, 12).map(s => `#${s.id.toLowerCase().replace(/\s+/g, '')}`);

  useEffect(() => {
    if (selectedSport) {
      const fetchVideo = async () => {
        setIsLoadingVideo(true);
        const url = await getVideo(selectedSport.name);
        setVideoUrl(url);
        setIsLoadingVideo(false);
      };
      fetchVideo();
    } else {
      setVideoUrl(null);
    }
  }, [selectedSport, getVideo]);

  // Filter logic for demo
  const filteredImages = selectedTag 
    ? [...Array(12)].filter((_, i) => i % 2 === 0) // Just a demo filter
    : [...Array(12)];

  return (
    <div className="w-full py-4 space-y-6 px-4 md:px-8 relative">
      <div className="flex items-center gap-4 mb-6">
        <div className="h-px bg-text-primary/10 flex-1" />
        <span className="text-xs font-bold text-text-primary/40 uppercase tracking-widest">Keşfet</span>
        <div className="h-px bg-text-primary/10 flex-1" />
      </div>

      {/* Search Bar Mobile */}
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

      {/* Trending */}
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
        {TRENDING_HASHTAGS.map(tag => (
          <Button 
            key={tag} 
            variant="ghost"
            size="sm"
            className={cn(
              "shrink-0 px-6 py-3 text-[11px] font-bold uppercase tracking-widest cut-corner transition-colors",
              selectedTag === tag 
                ? "bg-lime-primary text-black hover:bg-lime-primary/90" 
                : "bg-black/5 hover:bg-black/10 text-text-primary"
            )}
            onClick={() => setSelectedTag(tag)}
          >
            {tag}
          </Button>
        ))}
      </div>

      {/* Grid */}
      <div 
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)'
        }}
      >
        {sportsData.map((sport, i) => {
          const imgSrc = sport.image;
          return (
            <motion.div
              key={sport.id}
              initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, type: "spring", bounce: 0.2 }}
              className={cn(
                'explore-card aspect-square group',
                i % 7 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              )}
              onClick={() => setSelectedSport(sport)}
            >
              <img 
                src={imgSrc} 
                alt={sport.name} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <div className="text-xs font-black uppercase tracking-[0.2em] text-lime-primary drop-shadow-lg">
                  {sport.name}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs font-bold text-white">
                    <Heart size={14} fill="white" /> {Math.floor(Math.random() * 1000)}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-white">
                    <MessageCircle size={14} fill="white" /> {Math.floor(Math.random() * 100)}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Scoped Modal - Stays within Explore */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedSport && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
              onClick={() => setSelectedSport(null)}
            >
              <button 
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-[110] hover:rotate-90"
                onClick={() => setSelectedSport(null)}
              >
                <X size={28} />
              </button>
              
              <motion.div
                initial={{ scale: 0.9, y: 40, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 40, opacity: 0 }}
                className="relative max-w-5xl w-full flex flex-col md:flex-row items-stretch bg-black/40 cut-corner overflow-hidden border border-white/10 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Media Section */}
                <div className="flex-1 bg-black flex items-center justify-center min-h-[300px] relative">
                  {isLoadingVideo ? (
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-12 h-12 border-4 border-lime-primary border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs font-black text-white/40 uppercase tracking-widest">Video Yükleniyor...</span>
                    </div>
                  ) : videoUrl ? (
                    <video 
                      {...({
                        src: videoUrl, 
                        className: "w-full h-full object-contain", 
                        autoPlay: true, 
                        muted: true, 
                        loop: true, 
                        playsInline: true, 
                        referrerPolicy: "no-referrer"
                      } as any)}
                    />
                  ) : (
                    <img
                      src={selectedSport.image}
                      alt={selectedSport.name}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>

                {/* Info Section */}
                <div className="w-full md:w-80 p-8 flex flex-col bg-white/5 backdrop-blur-md border-l border-white/10">
                  <div className="flex items-center gap-3 mb-6">
                    <Avatar src="https://i.pravatar.cc/150?u=explore" size="md" />
                    <div>
                      <div className="text-sm font-bold text-white">{selectedSport.name} Uzmanı</div>
                      <div className="text-[10px] text-lime-primary font-bold uppercase tracking-widest">PRO ATHLETE</div>
                    </div>
                  </div>

                  <div className="flex-1 space-y-4">
                    <Badge variant="black" className="uppercase tracking-widest text-[10px] py-1 px-3">
                      {selectedTag || '#sport'}
                    </Badge>
                    <p className="text-sm text-white/70 leading-relaxed italic">
                      "Bu harika anı keşfet ekranında görüntülüyorsunuz. Sporun her anı değerli ve paylaşılmaya değer."
                    </p>
                    
                    <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 text-white/60">
                        <Heart size={20} className="text-red-500 fill-red-500" />
                        <span className="text-sm font-bold">1.2k</span>
                      </div>
                      <div className="flex items-center gap-2 text-white/60">
                        <MessageCircle size={20} className="text-lime-primary" />
                        <span className="text-sm font-bold">84</span>
                      </div>
                    </div>
                  </div>

                  {/* Comments Section - Third Div */}
                  <div className="mt-6 flex-1 overflow-hidden flex flex-col">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-3">Yorumlar</h4>
                    <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pr-2">
                      {[
                        { user: 'pro_player', text: 'Harika bir kare! 🔥' },
                        { user: 'coach_x', text: 'Teknik mükemmel görünüyor.' },
                        { user: 'fan_01', text: 'Nerede burası?' },
                        { user: 'athlete_life', text: 'Motivasyon kaynağı 👏' },
                        { user: 'sport_news', text: 'Yarınki maçta başarılar!' },
                      ].map((comment, idx) => (
                        <div key={idx} className="flex gap-2 items-start">
                          <Avatar src={`https://i.pravatar.cc/150?u=${comment.user}`} size="xs" />
                          <div className="flex-1">
                            <div className="text-[10px] font-bold text-white">{comment.user}</div>
                            <div className="text-[11px] text-white/60 leading-tight">{comment.text}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

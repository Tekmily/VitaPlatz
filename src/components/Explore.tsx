import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, TrendingUp, Grid, MapPin, Users, Heart, MessageCircle, X } from 'lucide-react';
import { Avatar, Badge, Button } from './ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

const TRENDING_HASHTAGS = ['#football', '#basketball', '#training', '#elite', '#workout', '#mma', '#tennis', '#fitness'];

export const Explore: React.FC = () => {
  const { showToast, t } = useAppContext();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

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
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4">
        {filteredImages.map((_, i) => {
          const sportsImages = [
            '1574629810360-7efbbe195018', // Football
            '1504450758481-7338eba7524a', // Basketball
            '1595435934249-5df7ed86e1c0', // Tennis
            '1599058917212-d750089bc07e', // MMA
            '1552674605-db6ffd4faceb', // Running
            '1554068865-24ce3e1325fe', // Volleyball
            '1530541930197-ff16ac968b0e', // Swimming
            '1542291026-7eec264c27ff', // Shoes
            '1546519638-68e109498ffc', // Basketball hoop
            '1592656094267-764a45160876', // Volleyball
            '1626224583764-f87db24ac4ea'  // Tennis court
          ];
          const imgSrc = `https://images.unsplash.com/photo-${sportsImages[i % sportsImages.length]}?auto=format&fit=crop&w=800&q=80`;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                'explore-card aspect-square group',
                i % 7 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              )}
              onClick={() => setSelectedImage(imgSrc)}
            >
              <img 
                src={imgSrc} 
                alt="explore" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <div className="flex items-center gap-1 text-sm font-bold text-white">
                  <Heart size={18} fill="white" /> {Math.floor(Math.random() * 1000)}
                </div>
                <div className="flex items-center gap-1 text-sm font-bold text-white">
                  <MessageCircle size={18} fill="white" /> {Math.floor(Math.random() * 100)}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Scoped Modal - Stays within Explore */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
              onClick={() => setSelectedImage(null)}
            >
              <button 
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-[110] hover:rotate-90"
                onClick={() => setSelectedImage(null)}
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
                {/* Image Section */}
                <div className="flex-1 bg-black flex items-center justify-center min-h-[300px]">
                  <img
                    src={selectedImage}
                    alt="Detail"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info Section */}
                <div className="w-full md:w-80 p-8 flex flex-col bg-white/5 backdrop-blur-md border-l border-white/10">
                  <div className="flex items-center gap-3 mb-6">
                    <Avatar src="https://i.pravatar.cc/150?u=explore" size="md" />
                    <div>
                      <div className="text-sm font-bold text-white">Sport Enthusiast</div>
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

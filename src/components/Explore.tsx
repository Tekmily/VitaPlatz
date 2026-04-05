import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, TrendingUp, Grid, MapPin, Users, Heart, MessageCircle, X } from 'lucide-react';
import { Card, Avatar, Badge } from './UI';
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
    <div className="max-w-4xl mx-auto py-4 space-y-6 px-4 relative">
      {/* Search Bar Mobile */}
      <div className="md:hidden flex items-center bg-text-primary/5 rounded-full px-4 py-3 border border-text-primary/5">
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
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        <button 
          className={cn("shrink-0 px-4 py-2 glass rounded-full text-xs font-bold transition-all", selectedTag === null ? "bg-lime-primary text-black" : "hover:bg-lime-primary hover:text-black")}
          onClick={() => setSelectedTag(null)}
        >
          {t('all')}
        </button>
        {TRENDING_HASHTAGS.map(tag => (
          <button 
            key={tag} 
            className={cn("shrink-0 px-4 py-2 glass rounded-full text-xs font-bold transition-all", selectedTag === tag ? "bg-lime-primary text-black" : "hover:bg-lime-primary hover:text-black")}
            onClick={() => setSelectedTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-1 md:gap-4">
        {filteredImages.map((_, i) => {
          const imgSrc = `https://picsum.photos/seed/${selectedTag ? selectedTag.replace('#', '') : 'sport'}${i}/800/800`;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                'relative aspect-square overflow-hidden group cursor-pointer rounded-lg',
                i % 5 === 0 ? 'col-span-2 row-span-2' : ''
              )}
              onClick={() => setSelectedImage(imgSrc)}
            >
              <img 
                src={imgSrc} 
                alt="explore" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <div className="flex items-center gap-1 text-sm font-bold">
                  <Heart size={18} fill="white" /> {Math.floor(Math.random() * 1000)}
                </div>
                <div className="flex items-center gap-1 text-sm font-bold">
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
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            >
              <button 
                className="absolute top-4 right-4 w-10 h-10 bg-text-primary/10 hover:bg-text-primary/20 rounded-full flex items-center justify-center text-text-primary transition-colors z-[110]"
                onClick={() => setSelectedImage(null)}
              >
                <X size={24} />
              </button>
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="relative max-w-full max-h-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage}
                  alt="Detail"
                  className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-text-primary/10"
                  referrerPolicy="no-referrer"
                />
                <div className="mt-4 p-4 bg-text-primary/5 rounded-2xl border border-text-primary/10 w-full max-w-md">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Avatar src="https://i.pravatar.cc/150?u=explore" size="sm" />
                      <span className="text-sm font-bold text-text-primary">Sport Enthusiast</span>
                    </div>
                    <Badge variant="primary">{selectedTag || '#sport'}</Badge>
                  </div>
                  <p className="text-xs text-text-primary/60">Bu harika anı keşfet ekranında görüntülüyorsunuz. {selectedTag} etiketi ile daha fazlasını bulabilirsiniz.</p>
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

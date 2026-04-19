/**
 * PURPOSE:
 * Kullanıcıların yeni içerikler (video, fotoğraf, metin) ve spor branşları keşfetmesini sağlayan ana bileşen.
 * 
 * WHY:
 * Kullanıcıların sadece takip ettikleri kişilerin değil, platformdaki popüler ve ilgi çekici
 * diğer içeriklere de ulaşabilmesi için bir "Keşfet" (Explore) ekranı sunar.
 * 
 * HOW:
 * - `explorePosts` verisini `AppContext`'ten alır.
 * - `selectedTag` (hashtag) ve `contentType` (video, fotoğraf, metin) state'leri ile içerikleri filtreler.
 * - İçerikleri Pinterest benzeri (masonry) bir grid yapısında listeler.
 * - Bir içeriğe tıklandığında, detayları tam ekran bir modal içinde gösterir.
 * 
 * CONTEXT:
 * Alt navigasyondan (BottomNav) veya yan menüden (Sidebar) "Keşfet" sekmesine tıklandığında açılır.
 */
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Search, TrendingUp, Grid, MapPin, Users, Heart, MessageCircle, X, Play, Image as ImageIcon, FileText, Filter, Send } from 'lucide-react';
import { Avatar, Badge, Button } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';
import { MediaPlayer } from '../MediaPlayer/MediaPlayer';
import { ExplorePost } from '@/types';

import { SPORTS_DATA } from '@/constants';

const TRENDING_HASHTAGS = SPORTS_DATA.slice(0, 12).map(s => `#${s.id.toLowerCase().replace(/\s+/g, '')}`);

/**
 * PURPOSE:
 * Keşfet ekranı bileşeni. İçerikleri filtreleme ve listeleme işlevlerini yönetir.
 */
export const Explore: React.FC = () => {
  const { showToast, t, getVideo, sportsData, explorePosts, likeExplorePost, addExploreComment } = useAppContext();
  const [selectedSport, setSelectedSport] = useState<ExplorePost | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [contentType, setContentType] = useState<'all' | 'video' | 'photo' | 'text'>('all');
  const [commentText, setCommentText] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = explorePosts.filter(item => {
    const matchesTag = !selectedTag || `#${item.sport.id.toLowerCase().replace(/\s+/g, '')}` === selectedTag;
    const matchesType = contentType === 'all' || item.type === contentType;
    return matchesTag && matchesType;
  });

  // Update selectedSport when explorePosts changes (to reflect new comments/likes)
  useEffect(() => {
    if (selectedSport) {
      const updated = explorePosts.find(p => p.id === selectedSport.id);
      if (updated) setSelectedSport(updated);
    }
  }, [explorePosts, selectedSport?.id]);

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

        {/* Content Type Filters */}
        <div className="flex gap-2 items-center">
          <div className="flex bg-black/5 p-1 cut-corner-sm">
            <button 
              onClick={() => setContentType('all')}
              className={cn(
                "btn-base px-4 py-2 cut-corner-xs text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                contentType === 'all' ? "bg-white shadow-sm text-black" : "text-text-primary/40 hover:text-text-primary/60 hover:bg-black/5"
              )}
            >
              <Grid size={14} /> Hepsi
            </button>
            <button 
              onClick={() => setContentType('video')}
              className={cn(
                "btn-base px-4 py-2 cut-corner-xs text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                contentType === 'video' ? "bg-white shadow-sm text-black" : "text-text-primary/40 hover:text-text-primary/60 hover:bg-black/5"
              )}
            >
              <Play size={14} /> Videolar
            </button>
            <button 
              onClick={() => setContentType('photo')}
              className={cn(
                "btn-base px-4 py-2 cut-corner-xs text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                contentType === 'photo' ? "bg-white shadow-sm text-black" : "text-text-primary/40 hover:text-text-primary/60 hover:bg-black/5"
              )}
            >
              <ImageIcon size={14} /> Fotoğraflar
            </button>
            <button 
              onClick={() => setContentType('text')}
              className={cn(
                "btn-base px-4 py-2 cut-corner-xs text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                contentType === 'text' ? "bg-white shadow-sm text-black" : "text-text-primary/40 hover:text-text-primary/60 hover:bg-black/5"
              )}
            >
              <FileText size={14} /> Metinler
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div 
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)'
        }}
      >
        {filteredItems.map((item, i) => {
          return (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, type: "spring", bounce: 0.2 }}
              className={cn(
                'explore-card aspect-square group relative overflow-hidden bg-white/5',
                i % 7 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              )}
              onClick={() => setSelectedSport(item)}
            >
              {item.type === 'text' ? (
                <div className="w-full h-full relative">
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                    />
                  )}
                  <div className="absolute inset-0 p-6 flex flex-col justify-center items-center text-center bg-gradient-to-br from-lime-primary/20 to-black/60">
                    <FileText size={32} className="text-lime-primary mb-4 opacity-80" />
                    <p className="text-xs font-bold leading-relaxed line-clamp-4 text-white drop-shadow-md">
                      {item.content}
                    </p>
                  </div>
                </div>
              ) : (
                <img 
                  src={item.image} 
                  alt={item.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}

              {/* Type Indicator */}
              <div className="absolute top-3 right-3 z-10">
                <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/10">
                  {item.type === 'video' && <Play size={14} fill="white" />}
                  {item.type === 'photo' && <ImageIcon size={14} />}
                  {item.type === 'text' && <FileText size={14} />}
                </div>
              </div>

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <div className="text-xs font-black uppercase tracking-[0.2em] text-lime-primary drop-shadow-lg">
                  {item.sport.name}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs font-bold text-white">
                    <Heart size={14} className={cn(item.isLiked ? "text-red-500 fill-red-500" : "text-white")} /> {formatNumber(item.likes)}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-white">
                    <MessageCircle size={14} fill="white" /> {formatNumber(item.comments.length)}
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
              className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary/95 p-4 backdrop-blur-xl"
              onClick={() => setSelectedSport(null)}
            >
              <Button 
                variant="glass"
                size="icon"
                className="absolute top-6 right-6 w-12 h-12 z-[110] hover:rotate-90"
                onClick={() => setSelectedSport(null)}
              >
                <X size={28} />
              </Button>
              
              <motion.div
                initial={{ scale: 0.9, y: 40, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 40, opacity: 0 }}
                className="relative max-w-5xl w-full flex flex-col md:flex-row items-stretch bg-bg-primary cut-corner overflow-hidden border border-white/10 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Media Section */}
                <div className="flex-1 bg-bg-primary flex items-center justify-center min-h-[300px] relative">
                  {selectedSport.type === 'video' && selectedSport.videoUrl ? (
                    <div className="w-full h-full">
                      <MediaPlayer 
                        url={selectedSport.videoUrl} 
                        autoPlay 
                        thumbnail={selectedSport.image}
                        title={selectedSport.title}
                        subtitle={`${selectedSport.sport.name} Highlights`}
                      />
                    </div>
                  ) : selectedSport.type === 'text' ? (
                    <div className="w-full h-full relative flex flex-col justify-center p-12 overflow-hidden">
                      {selectedSport.image && (
                        <img 
                          src={selectedSport.image} 
                          alt="" 
                          className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <div className="relative z-10">
                        <FileText size={48} className="text-lime-primary mb-6" />
                        <h3 className="text-2xl font-black uppercase tracking-widest mb-4 italic">{selectedSport.title}</h3>
                        <p className="text-lg text-white/80 leading-relaxed italic">
                          {selectedSport.content}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={selectedSport.image}
                      alt={selectedSport.title}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>

                {/* Info Section */}
                <div className="w-full md:w-80 p-8 flex flex-col bg-bg-primary backdrop-blur-md border-l border-white/10">
                  <div className="flex items-center gap-3 mb-6">
                    <Avatar src={`https://i.pravatar.cc/150?u=${selectedSport.sport.id}`} size="md" />
                    <div>
                      <div className="text-sm font-bold text-text-primary">{selectedSport.sport.name} Uzmanı</div>
                      <div className="text-[10px] text-lime-primary font-bold uppercase tracking-widest">PRO ATHLETE</div>
                    </div>
                  </div>

                  <div className="flex-1 space-y-4 overflow-hidden flex flex-col">
                    <Badge variant="black" className="uppercase tracking-widest text-[10px] py-1 px-3 w-fit">
                      {selectedTag || `#${selectedSport.sport.id.toLowerCase().replace(/\s+/g, '')}`}
                    </Badge>
                    <p className="text-sm text-text-primary/70 leading-relaxed italic">
                      {selectedSport.type === 'text' 
                        ? "Bu analiz yazısı sporun geleceğine ışık tutuyor." 
                        : "Bu harika anı keşfet ekranında görüntülüyorsunuz. Sporun her anı değerli ve paylaşılmaya değer."}
                    </p>
                    
                    <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                      <button 
                        onClick={() => likeExplorePost(selectedSport.id)}
                        className="btn-base flex items-center gap-2"
                      >
                        <Heart size={20} className={cn(selectedSport.isLiked ? "text-red-500 fill-red-500" : "text-text-primary/40")} />
                        <span className="text-sm font-bold text-text-primary">{formatNumber(selectedSport.likes)}</span>
                      </button>
                      <div className="flex items-center gap-2 text-text-primary/40">
                        <MessageCircle size={20} className="text-lime-primary" />
                        <span className="text-sm font-bold text-text-primary">{formatNumber(selectedSport.comments.length)}</span>
                      </div>
                    </div>

                    {/* Comments Section */}
                    <div className="mt-6 flex-1 overflow-hidden flex flex-col">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 mb-3">Yorumlar</h4>
                      <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pr-2 mb-4">
                        {selectedSport.comments.map((comment, idx) => (
                          <div key={comment.id} className="flex gap-2 items-start">
                            <Avatar src={`https://i.pravatar.cc/150?u=${comment.userId}`} size="xs" />
                            <div className="flex-1">
                              <div className="text-[10px] font-bold text-text-primary">{comment.userName}</div>
                              <div className="text-[11px] text-text-primary/60 leading-tight">{comment.text}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Comment Input */}
                      <div className="flex items-center gap-2 bg-black/5 rounded-xl p-1 pl-3 border border-white/5">
                        <input 
                          type="text" 
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          placeholder="Yorum yap..."
                          className="flex-1 bg-transparent border-none outline-none text-[10px] text-text-primary"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter' && commentText.trim()) {
                              addExploreComment(selectedSport.id, commentText);
                              setCommentText('');
                            }
                          }}
                        />
                        <Button 
                          size="icon" 
                          className="w-7 h-7 rounded-lg bg-lime-primary text-black"
                          onClick={() => {
                            if (commentText.trim()) {
                              addExploreComment(selectedSport.id, commentText);
                              setCommentText('');
                            }
                          }}
                        >
                          <Send size={12} />
                        </Button>
                      </div>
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

/**
 * PURPOSE:
 * Kullanıcıların yeni içerik oluşturmak için seçenekleri gördüğü merkezi menü bileşeni.
 * 
 * WHY:
 * Gönderi, Reels, Canlı Yayın, Hikaye veya AI Scout gibi farklı oluşturma/etkileşim
 * araçlarına tek bir noktadan hızlı erişim sağlamak için kullanılır.
 * 
 * HOW:
 * - `options` dizisi ile menü öğelerini tanımlar.
 * - Her bir seçenek tıklandığında `setActiveOverlay` ile ilgili oluşturma ekranını açar.
 * - Animasyonlu (motion) ve kategorize edilmiş (Sosyal, Medya, AI) bir arayüz sunar.
 * 
 * CONTEXT:
 * Alt navigasyondan (BottomNav) ortadaki "+" (Oluştur) butonuna tıklandığında açılır.
 */
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, PlaySquare, Radio, PlusSquare, Image, Video, Camera, Mic, Zap, Trophy, Users, Brain } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { cn } from '@/lib/utils';
import { isUserManagement } from '@/utils/roleUtils';

/**
 * PURPOSE:
 * İçerik oluşturma menüsü bileşeni.
 */
export const CreateMenu: React.FC = () => {
  const { showToast, accentColor, currentUser } = useAppContext();
  const { setActiveOverlay } = useUIStore();

  const options = [
    { 
      id: 'post', 
      label: 'Gönderi Paylaş', 
      icon: PlusSquare, 
      color: 'bg-blue-500', 
      desc: 'Fotoğraf veya metin paylaş',
      action: () => setActiveOverlay('newpost')
    },
    { 
      id: 'reels', 
      label: 'Reels Oluştur', 
      icon: PlaySquare, 
      color: 'bg-pink-500', 
      desc: 'Kısa dikey videolar çek',
      action: () => setActiveOverlay('reels-create') // We'll use this for Reels creation
    },
    { 
      id: 'live', 
      label: 'Canlı Yayın Başlat', 
      icon: Radio, 
      color: 'bg-red-500', 
      desc: 'Takipçilerinle anlık etkileşim kur',
      action: () => setActiveOverlay('live-stream')
    },
    { 
      id: 'story', 
      label: 'Hikaye Ekle', 
      icon: Camera, 
      color: 'bg-orange-500', 
      desc: '24 saatlik anlık paylaşım',
      action: () => setActiveOverlay('story-create')
    },
    { 
      id: 'ai-scout', 
      label: 'Sanal Koç\'a Sor', 
      icon: Brain, 
      color: 'bg-lime-primary', 
      desc: 'Yapay zeka ile analiz yap',
      action: () => setActiveOverlay('ai-scout'),
      restricted: true
    }
  ];

  const filteredOptions = options.filter(opt => !opt.restricted || !isUserManagement(currentUser));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <button 
        onClick={() => setActiveOverlay('none')}
        className="absolute top-8 right-8 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all hover:rotate-90 z-[110]"
      >
        <X size={24} />
      </button>

      <div className="w-full max-w-2xl px-4 max-h-[90vh] overflow-y-auto no-scrollbar">
        <div className="modal-content p-8 sm:p-12 overflow-y-auto" style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}>
          <div className="text-center mb-12">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="inline-block px-4 py-1.5 bg-lime-primary/10 border border-lime-primary/20 rounded-full mb-4"
            >
              <span className="text-xs font-black text-lime-primary uppercase tracking-widest">Oluşturma Merkezi</span>
            </motion.div>
            <motion.h2 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-display font-black tracking-tighter italic uppercase text-white"
            >
              Neler <span className="text-lime-primary">Paylaşmak</span> İstersin?
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Social Group */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] ml-4">Sosyal Paylaşım</h4>
              <div className="grid grid-cols-1 gap-3 sm:gap-4">
                {filteredOptions.filter(o => ['post', 'story'].includes(o.id)).map((opt, idx) => (
                  <motion.button
                    key={opt.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    onClick={opt.action}
                    className="group relative bg-white/5 hover:bg-white/10 border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-6 text-left transition-all hover:scale-[1.02] active:scale-95 overflow-hidden flex items-center gap-4 sm:gap-6"
                  >
                    <div className={cn("w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3", opt.color)}>
                      <opt.icon size={24} />
                    </div>
                    
                    <div className="relative z-10">
                      <h3 className="text-lg sm:text-xl font-black uppercase italic tracking-tight text-white mb-0.5 sm:mb-1">{opt.label}</h3>
                      <p className="text-[10px] sm:text-xs text-white/40 font-medium leading-relaxed">{opt.desc}</p>
                    </div>
                    <div className={cn("absolute -right-4 -bottom-4 w-24 h-24 sm:w-32 sm:h-32 opacity-0 group-hover:opacity-20 blur-3xl transition-opacity rounded-full", opt.color)} />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Video & Live Group */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] ml-4">Video & Canlı</h4>
              <div className="grid grid-cols-1 gap-3 sm:gap-4">
                {filteredOptions.filter(o => ['reels', 'live', 'ai-scout'].includes(o.id)).map((opt, idx) => (
                  <motion.button
                    key={opt.id}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    onClick={opt.action}
                    className="group relative bg-white/5 hover:bg-white/10 border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-6 text-left transition-all hover:scale-[1.02] active:scale-95 overflow-hidden flex items-center gap-4 sm:gap-6"
                  >
                    <div className={cn("w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3", opt.color)}>
                      <opt.icon size={24} />
                    </div>
                    
                    <div className="relative z-10">
                      <h3 className="text-lg sm:text-xl font-black uppercase italic tracking-tight text-white mb-0.5 sm:mb-1">{opt.label}</h3>
                      <p className="text-[10px] sm:text-xs text-white/40 font-medium leading-relaxed">{opt.desc}</p>
                    </div>
                    <div className={cn("absolute -right-4 -bottom-4 w-24 h-24 sm:w-32 sm:h-32 opacity-0 group-hover:opacity-20 blur-3xl transition-opacity rounded-full", opt.color)} />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 grid grid-cols-3 gap-4"
          >
            <div className="flex flex-col items-center gap-2 text-white/20">
              <Zap size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Hızlı</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-white/20">
              <Trophy size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Profesyonel</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-white/20">
              <Users size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Sosyal</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * PURPOSE:
 * Kullanıcıların yeni bir Reels (kısa dikey video) çekmesini veya oluşturmasını sağlayan arayüz.
 * 
 * WHY:
 * TikTok veya Instagram Reels benzeri bir video kayıt, düzenleme ve paylaşma deneyimi yaşatmak için.
 * 
 * HOW:
 * - Kamera önizlemesi (mock görüntü kullanılarak) sunar.
 * - Kayıt süresi, başlatma/durdurma fonksiyonları (`startRecording`, `stopRecording`) barındırır.
 * - Müzik, efekt, hız ve metin (caption) gibi araçlar sunar.
 * - Video kaydedildikten sonra paylaşım (`handleShare`) ekranına geçer.
 * 
 * CONTEXT:
 * `CreateMenu` üzerinden "Reels Oluştur" seçeneğine tıklandığında açılır.
 */
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera, Video, Music, Sparkles, Scissors, Mic, Zap, Play, Check, ChevronRight, Share2, Info, PlaySquare, Image as ImageIcon } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';

/**
 * PURPOSE:
 * Reels oluşturma ve kayıt modalı.
 */
export const ReelsCreationOverlay: React.FC = () => {
  const { setActiveOverlay, showToast, currentUser, accentColor } = useAppContext();
  const [isRecording, setIsRecording] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [duration, setDuration] = useState(0);
  const [selectedMusic, setSelectedMusic] = useState('Pop Hits 2026');
  const [selectedEffect, setSelectedEffect] = useState('Doğal');
  const [showMusicMenu, setShowMusicMenu] = useState(false);
  const [showEffectMenu, setShowEffectMenu] = useState(false);
  const [caption, setCaption] = useState('');

  const startRecording = () => {
    setIsRecording(true);
    const interval = setInterval(() => {
      setDuration(prev => {
        if (prev >= 60) {
          clearInterval(interval);
          stopRecording();
          return 60;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsFinished(true);
    showToast('Video kaydedildi!');
  };

  const handleShare = () => {
    showToast('Reels paylaşıldı!');
    setActiveOverlay('none');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
      style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, #000)` }}
    >
      <div className="modal-content !border-white/10 p-0 h-full" style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, #000)` }}>
        {/* Camera Preview Simulation */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80" 
            className="w-full h-full object-cover opacity-60"
            alt="Reels Preview"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        </div>

        {/* Header */}
        <div className="relative z-10 p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-pink-500 uppercase tracking-[0.2em]">Yaratıcı Mod</span>
            <h2 className="text-4xl font-display font-black text-white italic uppercase tracking-tighter leading-none">
              Reels <span className="text-pink-500">Oluştur</span>
            </h2>
          </div>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all hover:rotate-90"
          >
            <X size={24} />
          </button>
        </div>

        {/* Recording Progress */}
        <div className="relative z-10 px-8 pt-2">
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
            <motion.div 
              className="h-full bg-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.6)]"
              initial={{ width: 0 }}
              animate={{ width: `${(duration / 60) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">00:{duration.toString().padStart(2, '0')}</span>
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">01:00</span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
          {!isFinished ? (
            <div className="w-full h-full flex flex-col">
              {/* Side Tools */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-6">
                <button onClick={() => setShowMusicMenu(!showMusicMenu)} className="flex flex-col items-center gap-1 group">
                  <div className={cn("w-12 h-12 bg-black/40 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 transition-all", showMusicMenu ? "bg-pink-500" : "group-hover:bg-pink-500")}>
                    <Music size={20} />
                  </div>
                  <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Müzik</span>
                </button>
                <button onClick={() => setShowEffectMenu(!showEffectMenu)} className="flex flex-col items-center gap-1 group">
                  <div className={cn("w-12 h-12 bg-black/40 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 transition-all", showEffectMenu ? "bg-pink-500" : "group-hover:bg-pink-500")}>
                    <Sparkles size={20} />
                  </div>
                  <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Efekt</span>
                </button>
              </div>

              {/* Music/Effect Menus */}
              {(showMusicMenu || showEffectMenu) && (
                <div className="absolute right-20 top-1/2 -translate-y-1/2 w-48 bg-black/80 backdrop-blur-xl rounded-2xl border border-white/10 p-2 space-y-1">
                  {showMusicMenu && ['Pop Hits 2026', 'Lo-Fi Beats', 'Workout Mix'].map(m => (
                    <button key={m} onClick={() => { setSelectedMusic(m); setShowMusicMenu(false); }} className="w-full text-left px-3 py-2 text-xs text-white hover:bg-white/10 rounded-lg">{m}</button>
                  ))}
                  {showEffectMenu && ['Doğal', 'Vintage', 'Cyberpunk'].map(e => (
                    <button key={e} onClick={() => { setSelectedEffect(e); setShowEffectMenu(false); }} className="w-full text-left px-3 py-2 text-xs text-white hover:bg-white/10 rounded-lg">{e}</button>
                  ))}
                </div>
              )}

              <div className="flex-1" />

              {/* Record Button */}
              <div className="p-12 flex flex-col items-center gap-4">
                <button 
                  onMouseDown={startRecording}
                  onMouseUp={stopRecording}
                  className={cn(
                    "w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all active:scale-95",
                    isRecording ? "border-pink-500 p-2" : "border-white p-1"
                  )}
                >
                  <div className={cn(
                    "w-full h-full transition-all",
                    isRecording ? "bg-pink-500 rounded-xl scale-75" : "bg-white rounded-full"
                  )} />
                </button>
                <p className="text-white/60 text-[10px] font-black uppercase tracking-widest">Kaydetmek için basılı tut</p>
              </div>
            </div>
          ) : (
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="w-full max-w-md p-6 space-y-6"
            >
              <div className="logo-style-card !bg-white/5 !border-white/10 space-y-6 shadow-2xl">
                <div className="flex gap-6">
                  <div className="w-32 h-48 bg-white/5 rounded-2xl border border-white/10 overflow-hidden relative group cursor-pointer">
                    <img 
                      src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=300&q=80" 
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                      alt="Thumbnail"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play size={32} className="text-white" fill="currentColor" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Açıklama</span>
                    <textarea 
                      placeholder="Harika bir açıklama yaz..."
                      className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/20 text-sm resize-none h-32"
                      value={caption}
                      onChange={e => setCaption(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <ToolIndicator icon={<Music size={18} />} label="Müzik" value={selectedMusic} color="text-pink-500" />
                  <ToolIndicator icon={<Sparkles size={18} />} label="Efekt" value={selectedEffect} color="text-lime-primary" />
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setIsFinished(false)}
                  className="flex-1 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-black uppercase tracking-widest transition-all active:scale-95"
                >
                  Yeniden Çek
                </button>
                <button 
                  onClick={handleShare}
                  className="flex-2 py-5 bg-pink-500 text-black font-black uppercase italic tracking-tighter text-xl rounded-2xl shadow-[0_20px_40px_rgba(236,72,153,0.2)] hover:bg-pink-600 transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  PAYLAŞ <Share2 size={20} />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ToolIndicator: React.FC<{ icon: React.ReactNode; label: string; value: string; color: string }> = ({ icon, label, value, color }) => (
  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-colors">
    <div className="flex items-center gap-3">
      <div className={cn("transition-transform group-hover:scale-110", color)}>{icon}</div>
      <span className="text-xs font-bold text-white/80 uppercase tracking-wider">{label}</span>
    </div>
    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">{value}</span>
  </div>
);

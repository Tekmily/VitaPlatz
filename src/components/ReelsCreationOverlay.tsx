import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera, Video, Music, Sparkles, Scissors, Mic, Zap, Play, Check, ChevronRight, Share2, Info, PlaySquare, Image as ImageIcon } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from './ui/UI';
import { cn } from '@/lib/utils';

export const ReelsCreationOverlay: React.FC = () => {
  const { setActiveOverlay, showToast, currentUser } = useAppContext();
  const [isRecording, setIsRecording] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [duration, setDuration] = useState(0);
  const [selectedMusic, setSelectedMusic] = useState('Yok');
  const [selectedEffect, setSelectedEffect] = useState('Doğal');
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
      className="fixed inset-0 bg-black z-[80] flex flex-col overflow-hidden"
    >
      {/* Camera Preview Simulation */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1200&q=80" 
          className="w-full h-full object-cover opacity-60"
          alt="Reels Preview"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* Header */}
      <div className="relative z-10 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
          <PlaySquare size={14} className="text-pink-500" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest">Reels Oluştur</span>
        </div>
        <button 
          onClick={() => setActiveOverlay('none')}
          className="w-10 h-10 bg-black/40 backdrop-blur-md hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Recording Progress */}
      <div className="relative z-10 px-6 pt-2">
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
          <motion.div 
            className="h-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]"
            initial={{ width: 0 }}
            animate={{ width: `${(duration / 60) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] font-bold text-white/60">00:{duration.toString().padStart(2, '0')}</span>
          <span className="text-[10px] font-bold text-white/60">01:00</span>
        </div>
      </div>

      {/* Main Controls */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
        {!isFinished ? (
          <div className="w-full h-full flex flex-col">
            {/* Side Tools */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-6">
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 group-hover:bg-pink-500 transition-all">
                  <Music size={20} />
                </div>
                <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Müzik</span>
              </button>
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 group-hover:bg-pink-500 transition-all">
                  <Sparkles size={20} />
                </div>
                <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Efekt</span>
              </button>
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 group-hover:bg-pink-500 transition-all">
                  <Scissors size={20} />
                </div>
                <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Düzenle</span>
              </button>
            </div>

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
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-md p-6 space-y-6"
          >
            <div className="bg-black/60 backdrop-blur-2xl p-6 rounded-[2.5rem] border border-white/10 space-y-6 shadow-2xl">
              <div className="flex gap-4">
                <div className="w-24 h-32 bg-white/5 rounded-2xl border border-white/10 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=300&q=80" 
                    className="w-full h-full object-cover"
                    alt="Thumbnail"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <Play size={20} className="text-white" fill="currentColor" />
                  </div>
                </div>
                <textarea 
                  placeholder="Harika bir açıklama yaz..."
                  className="flex-1 bg-transparent border-none outline-none text-sm text-white resize-none placeholder:text-white/20 pt-2"
                  value={caption}
                  onChange={e => setCaption(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <Music size={18} className="text-pink-500" />
                    <span className="text-xs font-bold text-white/80">Müzik Ekle</span>
                  </div>
                  <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Yok</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <Zap size={18} className="text-lime-primary" />
                    <span className="text-xs font-bold text-white/80">Konum Ekle</span>
                  </div>
                  <ChevronRight size={16} className="text-white/20" />
                </div>
              </div>

              <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold px-2">
                <Info size={12} />
                <span>Reels videoları otomatik olarak akışta paylaşılır.</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="secondary" 
                className="flex-1 py-4 rounded-2xl font-black uppercase tracking-widest border border-white/10"
                onClick={() => setIsFinished(false)}
              >
                Yeniden Çek
              </Button>
              <Button 
                className="flex-1 py-4 rounded-2xl font-black uppercase tracking-widest bg-pink-500 hover:bg-pink-600 shadow-[0_10px_30px_rgba(236,72,153,0.3)]"
                onClick={handleShare}
              >
                PAYLAŞ
              </Button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer Tools */}
      {!isFinished && (
        <div className="relative z-10 p-8 flex justify-center gap-12 border-t border-white/5 bg-gradient-to-t from-black/80 to-transparent">
          <button className="flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors">
            <ImageIcon size={24} />
            <span className="text-[8px] font-black uppercase tracking-widest">Galeri</span>
          </button>
          <button className="flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors">
            <Zap size={24} />
            <span className="text-[8px] font-black uppercase tracking-widest">Flaş</span>
          </button>
          <button className="flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors">
            <Scissors size={24} />
            <span className="text-[8px] font-black uppercase tracking-widest">Süre</span>
          </button>
        </div>
      )}
    </motion.div>
  );
};

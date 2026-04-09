import React from 'react';
import { motion } from 'motion/react';
import { X, Share2, Camera } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export const StoryShareOverlay: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { showToast } = useAppContext();

  const handleShare = () => {
    showToast('Hikayeniz paylaşılıyor...');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay !bg-black/80 backdrop-blur-2xl"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="modal-content max-w-md !bg-transparent !border-none shadow-none"
      >
        <div className="relative p-8 space-y-8">
          {/* Header with Brutalist feel */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-lime-primary uppercase tracking-[0.2em]">Paylaşım</span>
              <h2 className="text-4xl font-display font-black text-white italic uppercase tracking-tighter leading-none">
                Hikayede <span className="text-lime-primary">Paylaş</span>
              </h2>
            </div>
            <button 
              onClick={onClose} 
              className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all hover:rotate-90"
            >
              <X size={24} />
            </button>
          </div>
          
          {/* Preview Card with Logo Style */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-lime-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative aspect-[9/16] logo-style-card !p-0 overflow-hidden border-white/20">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60 z-10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4 animate-pulse">
                  <div className="w-20 h-20 bg-lime-primary/10 rounded-full flex items-center justify-center border border-lime-primary/20">
                    <Camera size={40} className="text-lime-primary" />
                  </div>
                  <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Önizleme Hazırlanıyor</span>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/20" />
                <div className="h-2 w-24 bg-white/20 rounded-full backdrop-blur-md" />
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="space-y-4">
            <button 
              onClick={handleShare}
              className="w-full py-6 bg-lime-primary text-black font-black text-xl uppercase italic tracking-tighter rounded-2xl flex items-center justify-center gap-3 hover:bg-lime-dark transition-all hover:scale-[1.02] active:scale-95 shadow-[0_20px_40px_rgba(196,240,0,0.2)] group"
            >
              <Share2 size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Şimdi Paylaş
            </button>
            <p className="text-center text-[10px] text-white/20 font-bold uppercase tracking-widest">
              Bu gönderi 24 saat boyunca hikayenizde görünecek
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

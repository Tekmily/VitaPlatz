import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera, Image as ImageIcon, Music, Type, Sticker, Sparkles, Check, ChevronRight, Radio, PlaySquare, PlusSquare } from 'lucide-react';
import { Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export const StoryCreate: React.FC = () => {
  const { setActiveOverlay, showToast, setActiveTab, pendingStoryMedia, setPendingStoryMedia, accentColor } = useAppContext();
  const [step, setStep] = useState<'hub' | 'select' | 'edit' | 'preview'>('hub');
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (pendingStoryMedia) {
      setSelectedMedia(pendingStoryMedia);
      setStep('edit');
      // Clear it so it doesn't trigger again if we come back
      setPendingStoryMedia(null);
    }
  }, [pendingStoryMedia]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedMedia(url);
      setStep('edit');
    }
  };

  const handlePublish = () => {
    showToast('Hikayeniz paylaşıldı!');
    setActiveOverlay('none');
  };

  const creativeOptions = [
    { 
      icon: Radio, 
      label: 'Canlı Yayınla', 
      desc: 'Takipçilerinle gerçek zamanlı etkileşim kur',
      color: 'text-red-500',
      bg: 'bg-red-500/10',
      action: () => { setActiveTab(3); setActiveOverlay('none'); }
    },
    { 
      icon: PlaySquare, 
      label: 'Reels Yarat', 
      desc: 'Kısa ve eğlenceli videolar oluştur',
      color: 'text-lime-primary',
      bg: 'bg-lime-primary/10',
      action: () => { setActiveTab(2); setActiveOverlay('none'); }
    },
    { 
      icon: PlusSquare, 
      label: 'Paylaşım Yap', 
      desc: 'Yeni bir gönderi veya hikaye paylaş',
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10',
      action: () => setStep('select')
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[250] backdrop-blur-3xl flex flex-col"
      style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 10%, var(--bg-primary))` }}
    >
      {/* Header */}
      <div className="p-6 flex items-center justify-between z-50">
        <button onClick={() => setActiveOverlay('none')} className="p-2 hover:bg-text-primary/10 rounded-full text-text-primary transition-colors">
          <X size={24} />
        </button>
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-text-primary/60">Yaratıcı Merkez</h2>
        <div className="w-10" />
      </div>

      <div className="flex-1 relative flex flex-col items-center justify-center p-6">
        {step === 'hub' && (
          <div className="w-full max-w-md space-y-4 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-border-card shadow-2xl" style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}>
            {creativeOptions.map((opt, idx) => (
              <motion.button
                key={opt.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={opt.action}
                className="w-full p-6 rounded-[2rem] bg-white/5 border border-white/10 flex items-center gap-6 hover:bg-white/10 transition-all group active:scale-95"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform", opt.bg, opt.color)}>
                  <opt.icon size={32} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-lg font-black text-text-primary">{opt.label}</span>
                  <span className="text-xs text-text-primary/40 font-medium">{opt.desc}</span>
                </div>
                <ChevronRight size={20} className="ml-auto text-text-primary/20 group-hover:text-lime-primary transition-colors" />
              </motion.button>
            ))}
          </div>
        )}

        {step === 'select' && (
          <div className="flex flex-col items-center gap-8 w-full max-w-md">
            <div className="grid grid-cols-2 gap-4 w-full">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-[9/16] bg-text-primary/5 border-2 border-dashed border-text-primary/10 rounded-[2rem] flex flex-col items-center justify-center gap-4 hover:bg-text-primary/10 hover:border-lime-primary/50 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-lime-primary/10 flex items-center justify-center text-lime-primary group-hover:scale-110 transition-transform">
                  <Camera size={32} />
                </div>
                <span className="font-bold text-sm">Kamera</span>
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-[9/16] bg-text-primary/5 border-2 border-dashed border-text-primary/10 rounded-[2rem] flex flex-col items-center justify-center gap-4 hover:bg-text-primary/10 hover:border-lime-primary/50 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-cyan-400/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <ImageIcon size={32} />
                </div>
                <span className="font-bold text-sm">Galeri</span>
              </button>
            </div>
            <Button variant="ghost" className="text-text-primary/40" onClick={() => setStep('hub')}>Geri Dön</Button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*,video/*" 
              onChange={handleFileSelect}
            />
          </div>
        )}

        {step === 'edit' && selectedMedia && (
          <div className="relative w-full max-w-lg aspect-[9/16] rounded-3xl overflow-hidden bg-bg-primary shadow-2xl">
            <img src={selectedMedia} className="w-full h-full object-cover" alt="Selected" />
            
            {/* Edit Tools */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
              <EditTool icon={<Type size={20} />} label="Metin" />
              <EditTool icon={<Music size={20} />} label="Müzik" />
              <EditTool icon={<Sticker size={20} />} label="Çıkartma" />
              <EditTool icon={<Sparkles size={20} />} label="Efekt" />
            </div>

            <div className="absolute bottom-8 left-4 right-4 flex gap-3">
              <Button variant="glass" className="flex-1" onClick={() => setStep('select')}>Vazgeç</Button>
              <Button variant="primary" className="flex-1 gap-2" onClick={() => setStep('preview')}>
                İleri <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        )}

        {step === 'preview' && selectedMedia && (
          <div className="flex flex-col items-center gap-8 w-full max-w-md">
            <div className="relative w-48 aspect-[9/16] rounded-2xl overflow-hidden border-4 border-lime-primary shadow-2xl shadow-lime-primary/20">
              <img src={selectedMedia} className="w-full h-full object-cover" alt="Preview" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <Check size={48} className="text-lime-primary" />
              </div>
            </div>
            
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold">Harika görünüyor!</h3>
              <p className="text-sm text-text-primary/40">Hikayeniz 24 saat boyunca takipçilerinize görünecek.</p>
            </div>

            <div className="w-full space-y-3">
              <Button variant="primary" className="w-full py-4 text-lg" onClick={handlePublish}>Paylaş</Button>
              <Button variant="ghost" className="w-full" onClick={() => setStep('edit')}>Düzenlemeye Dön</Button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const EditTool: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <button className="flex flex-col items-center gap-1 group">
    <div className="w-10 h-10 rounded-full bg-text-primary/10 backdrop-blur-md border border-text-primary/10 flex items-center justify-center text-text-primary group-hover:bg-lime-primary group-hover:text-black transition-all">
      {icon}
    </div>
    <span className="text-[8px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">{label}</span>
  </button>
);

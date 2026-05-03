import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Volume2, VolumeX, Brain, Play, Pause, X } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '../ui/UI';
import { cn } from '@/lib/utils';

const COACH_TIPS = [
  "Başını dik tut, sahayı gör!",
  "Sol ayağına odaklan, dengeyi sağla.",
  "Nefes alışverişini düzenle, tempoyu koru.",
  "Defans hattına dikkat et, boşluk bırakma.",
  "Hücumda daha agresif ol, kaleyi düşün!",
  "Pas trafiğini hızlandır, tek top oyna.",
  "Rakibini iyi analiz et, zayıf yanına oyna.",
  "Takım arkadaşlarınla iletişim kur, konuş!",
];

export const VirtualCoach: React.FC = () => {
  const { showToast, accentColor } = useAppContext();
  const [isActive, setIsActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTip, setCurrentTip] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = useCallback((text: string) => {
    if (isMuted || !('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  }, [isMuted]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      const triggerTip = () => {
        const randomTip = COACH_TIPS[Math.floor(Math.random() * COACH_TIPS.length)];
        setCurrentTip(randomTip);
        speak(randomTip);
      };

      triggerTip();
      interval = setInterval(triggerTip, 15000); // Every 15 seconds
    }
    return () => {
      if (interval) clearInterval(interval);
      window.speechSynthesis.cancel();
    };
  }, [isActive, speak]);

  if (!isActive) {
    return (
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-24 right-6 z-50"
      >
        <Button 
          onClick={() => {
            setIsActive(true);
            showToast('Sanal Koç aktif! Kulaklıklarınızı takın. 🎧');
          }}
          className="w-14 h-14 rounded-full shadow-2xl flex items-center justify-center p-0 overflow-hidden group border-2 border-white/20"
          style={{ backgroundColor: accentColor }}
        >
          <Brain className="text-white group-hover:scale-110 transition-transform" size={24} />
          <div className="absolute inset-0 bg-white/20 animate-ping rounded-full pointer-events-none" />
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-24 right-6 z-50 w-72 logo-style-card p-4 shadow-2xl border-2 border-lime-primary/30 bg-background/95 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Brain className="text-lime-primary" size={20} />
            {isSpeaking && (
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="absolute inset-0 bg-lime-primary/20 rounded-full"
              />
            )}
          </div>
          <span className="text-xs font-black uppercase tracking-widest">Sanal Koç</span>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="p-1.5 hover:bg-text-primary/5 rounded-lg transition-colors"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button 
            onClick={() => setIsActive(false)}
            className="p-1.5 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="bg-text-primary/5 rounded-xl p-3 min-h-[60px] flex items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.p 
            key={currentTip}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-xs font-bold italic leading-relaxed"
          >
            "{currentTip}"
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-1 h-4 items-end">
          {[1, 2, 3, 4, 5].map(i => (
            <motion.div 
              key={i}
              animate={isSpeaking ? { height: [4, 12, 4] } : { height: 4 }}
              transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
              className="w-1 bg-lime-primary rounded-full"
            />
          ))}
        </div>
        <span className="text-[10px] font-black text-text-primary/40 uppercase tracking-tighter">
          {isSpeaking ? 'Konuşuyor...' : 'Dinliyor...'}
        </span>
      </div>
    </motion.div>
  );
};

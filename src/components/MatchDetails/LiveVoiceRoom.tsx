/**
 * PURPOSE:
 * Canlı maçlar ("Canlı Tribün") veya tamamlanmış maçlar ("Soyunma Odası") için
 * sesli sohbet (audio room/Clubhouse benzeri) arayüzü sunar.
 * 
 * WHY:
 * Kullanıcıların maç esnasında pozisyonları tartışması veya maç sonunda değerlendirme
 * yapması için anlık sesli iletişim imkanı sağlar. Müsabaka heyecanını sosyal bir deneyime dönüştürür.
 * 
 * HOW:
 * - `matchName` ve `type` proplarını alarak başlığı ve temayı belirler.
 * - `activeSpeakers` ve `listeners` state'leri ile konuşmacı/dinleyici ayrımını görselleştirir.
 * - Konuşan kullanıcıların ("isSpeaking") avatarlarında animasyonlu (ring-lime-primary) efektler uygular.
 * - Alt çubukta (footer) mikrofonu aç/kapa (mute/unmute) kontrolleri sunar.
 * 
 * CONTEXT:
 * `MatchDetails` modülü içerisinden, canlı veya bitmiş bir maçın detaylarına bakıldığında açılır.
 */
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mic, MicOff, Users, Shield, MessageSquare, Heart, Volume2 } from 'lucide-react';
import { Button, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';

interface LiveVoiceRoomProps {
  onClose: () => void;
  matchName: string;
  type?: 'live' | 'locker-room';
}

/**
 * PURPOSE:
 * Sesli sohbet odası arayüzü (Canlı Tribün / Soyunma Odası).
 */
export const LiveVoiceRoom: React.FC<LiveVoiceRoomProps> = ({ onClose, matchName, type = 'live' }) => {
  const [isMuted, setIsMuted] = React.useState(true);
  const [activeSpeakers] = React.useState([
    { id: 1, name: 'Caner B.', role: 'Moderator', avatar: 'https://i.pravatar.cc/150?u=1', isSpeaking: true },
    { id: 2, name: 'Mert H.', role: 'Speaker', avatar: 'https://i.pravatar.cc/150?u=2', isSpeaking: false },
    { id: 3, name: 'Selin A.', role: 'Speaker', avatar: 'https://i.pravatar.cc/150?u=3', isSpeaking: true },
  ]);

  const [listeners] = React.useState(Array.from({ length: 12 }).map((_, i) => ({
    id: i + 4,
    avatar: `https://i.pravatar.cc/150?u=${i + 4}`
  })));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-bg-card w-full max-w-lg rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center border border-red-500/30">
              <Volume2 size={20} className="text-red-500 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight uppercase italic leading-none">
                {type === 'locker-room' ? 'Soyunma Odası' : 'Canlı Tribün'}
              </h2>
              <p className="text-[10px] text-text-primary/40 uppercase tracking-widest font-bold mt-1">{matchName}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
          {/* Speakers Grid */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-text-primary/40 uppercase tracking-[0.2em] px-2">Konuşmacılar</h3>
            <div className="grid grid-cols-3 gap-4">
              {activeSpeakers.map(speaker => (
                <div key={speaker.id} className="flex flex-col items-center gap-2 group">
                  <div className="relative">
                    <Avatar 
                      src={speaker.avatar} 
                      size="lg" 
                      className={cn(
                        "ring-4 transition-all duration-500",
                        speaker.isSpeaking ? "ring-lime-primary shadow-[0_0_20px_rgba(163,230,53,0.4)]" : "ring-transparent"
                      )} 
                    />
                    {speaker.role === 'Moderator' && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-bg-card shadow-lg">
                        <Shield size={12} className="text-white" />
                      </div>
                    )}
                    {speaker.isSpeaking && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-lime-primary rounded-full flex items-center justify-center border-2 border-bg-card shadow-lg">
                        <Mic size={12} className="text-black" />
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-bold truncate w-24">{speaker.name}</div>
                    <div className="text-[8px] text-text-primary/40 uppercase font-black tracking-widest">{speaker.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Listeners */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-[10px] font-black text-text-primary/40 uppercase tracking-[0.2em]">Dinleyiciler</h3>
              <span className="text-[10px] font-bold text-lime-primary bg-lime-primary/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Users size={10} /> 1.2K
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {listeners.map(listener => (
                <Avatar key={listener.id} src={listener.avatar} size="sm" className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer" />
              ))}
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-[10px] font-bold text-text-primary/40 border border-white/5">
                +1.1K
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="p-6 bg-white/5 border-t border-white/5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Button 
              variant={isMuted ? "secondary" : "primary"}
              size="icon"
              className={cn(
                "w-12 h-12 rounded-2xl transition-all",
                !isMuted && "bg-lime-primary text-black shadow-[0_0_20px_rgba(163,230,53,0.4)]"
              )}
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
            </Button>
            <Button variant="glass" size="icon" className="w-12 h-12 rounded-2xl">
              <MessageSquare size={20} />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="glass" size="icon" className="w-12 h-12 rounded-2xl text-red-500">
              <Heart size={20} />
            </Button>
            <Button 
              variant="primary" 
              className="bg-red-500 hover:bg-red-600 text-white px-6 rounded-2xl font-black uppercase tracking-widest text-xs h-12"
              onClick={onClose}
            >
              Ayrıl
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

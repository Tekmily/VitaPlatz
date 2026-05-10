/**
 * PURPOSE:
 * Kullanıcıların kendi canlı yayınlarını başlatmasını ve yönetmesini sağlayan modal bileşeni.
 * 
 * WHY:
 * Kullanıcıların takipçileriyle veya diğer üyelerle anlık olarak etkileşime girmesi için
 * yayın öncesi hazırlık (başlık, kategori, ses/efekt seçimi) ve yayın ekranı arayüzü sunar.
 * 
 * HOW:
 * - Kamera (`permissions.camera`) iznine ihtiyaç duyar; yoksa doğrudan `setActivePermissionRequest('camera')` ile izin ister.
 * - `isLive` state'i ile hazırlık sekmesi ile aktif yayın sekmesi arasında geçiş yapar.
 * - Aktif yayında `viewers` (izleyici) ve `messages` (chat) gibi değerleri `setInterval` ile simüle eder.
 * 
 * CONTEXT:
 * `CreateMenu` üzerinden "Canlı Yayın Başlat" seçeneğine tıklandığında açılır.
 */
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Radio, Users, MessageSquare, Heart, Share2, Settings, Mic, Camera, Zap, Trophy, ShieldCheck, Music, Sparkles } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { Button, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';

/**
 * PURPOSE:
 * Canlı yayın başlatma ve yönetim modalı.
 */
export const LiveStreamOverlay: React.FC = () => {
  const { showToast, currentUser, accentColor, permissions, setActivePermissionRequest, matches } = useAppContext();
  const { setActiveOverlay, setActiveTab, setActiveMatchId } = useUIStore();
  const [isStarting, setIsStarting] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Futbol');
  const [selectedMusic, setSelectedMusic] = useState('Pop Hits 2026');
  const [selectedEffect, setSelectedEffect] = useState('Doğal');
  const [showMusicMenu, setShowMusicMenu] = useState(false);
  const [showEffectMenu, setShowEffectMenu] = useState(false);
  const [viewers, setViewers] = useState(0);
  const [messages, setMessages] = useState<{ id: string; user: string; text: string }[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  const tickerMatches = matches ? matches.filter(m => m.status === 'live') : [];

  const startLive = async () => {
    if (!title.trim()) {
      showToast('Lütfen yayın başlığı girin');
      return;
    }

    if (permissions.camera !== 'granted') {
      setActivePermissionRequest('camera');
      return;
    }

    setIsStarting(true);
    setTimeout(() => {
      setIsStarting(false);
      setIsLive(true);
      showToast('Yayındasınız!');
      // Simulate viewers and messages
      const interval = setInterval(() => {
        setViewers(prev => prev + Math.floor(Math.random() * 10));
      }, 3000);
      return () => clearInterval(interval);
    }, 2000);
  };

  useEffect(() => {
    if (isLive) {
      const msgInterval = setInterval(() => {
        const newMsg = {
          id: Math.random().toString(36).substr(2, 9),
          user: ['Ali', 'Ayşe', 'Mehmet', 'Can', 'Selin'][Math.floor(Math.random() * 5)],
          text: ['Harika yayın!', 'Başarılar!', 'Süpersin!', '🔥🔥🔥', 'Hangi mevkide oynuyorsun?'][Math.floor(Math.random() * 5)]
        };
        setMessages(prev => [newMsg, ...prev].slice(0, 5));
      }, 2000);
      return () => clearInterval(msgInterval);
    }
  }, [isLive]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
      style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, #000)` }}
    >
      {/* Background Video Simulation */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-0">
        <img 
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80" 
          className="w-full h-full object-cover opacity-40 blur-sm"
          alt="Live Background"
        />
      </div>

      {/* Header */}
      <div className="relative z-10 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar src={currentUser?.avatar} size="md" />
          <div>
            <h3 className="text-white font-bold text-sm">{currentUser.name}</h3>
            <div className="flex items-center gap-2">
              {isLive ? (
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-red-500 rounded text-[10px] font-black text-white uppercase animate-pulse">
                  <Radio size={10} /> CANLI
                </div>
              ) : (
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Yayın Hazırlığı</span>
              )}
              {isLive && (
                <div className="flex items-center gap-1 text-white/60 text-[10px] font-bold">
                  <Users size={10} /> {viewers}
                </div>
              )}
            </div>
          </div>
        </div>
        <button 
          onClick={() => setActiveOverlay('none')}
          className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Live Match Ticker */}
      {isLive && tickerMatches.length > 0 && (
        <div 
          className="relative z-10 w-full h-8 overflow-hidden flex items-center bg-black/40 border-y border-white/10"
        >
          <div 
            className="absolute left-0 top-0 bottom-0 px-4 text-black font-black text-[10px] flex items-center z-20 animate-fade backdrop-blur-sm shadow-xl"
            style={{ backgroundColor: accentColor, boxShadow: `10px 0 20px rgba(0,0,0,0.5)` }}
          >
            MAÇLAR
          </div>
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }} />
          <motion.div 
            className="flex gap-8 whitespace-nowrap pl-24"
            animate={{ x: ["50vw", "-100%"] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            <div className="flex gap-8 items-center h-full">
              {tickerMatches.map(m => (
                <div 
                  key={m.id} 
                  className="flex items-center gap-3 text-[10px] font-bold text-white transition-colors group cursor-pointer"
                  onClick={() => {
                    setActiveTab('matches');
                    setActiveMatchId(m.id);
                    setActiveOverlay('none');
                  }}
                >
                  <span className="uppercase tracking-widest opacity-80" style={{ color: accentColor }}>[{m.sport}]</span>
                  <span>{m.teamA.logo} {m.teamA.name}</span>
                  <span className="text-red-500 font-black px-1" style={{ color: accentColor }}>
                    {m.teamA.score} - {m.teamB.score}
                  </span>
                  <span>{m.teamB.name} {m.teamB.logo}</span>
                  <span className="text-white animate-pulse bg-red-500/80 px-1.5 py-0.5 rounded cut-corner-sm flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"/> {m.minute}'
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6">
        {!isLive ? (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-md space-y-8"
          >
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6 border border-red-500/20 shadow-[0_0_40px_rgba(239,68,68,0.2)]">
                <Radio size={48} className="animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">Yaratıcı Mod</span>
                <h2 className="text-5xl font-display font-black text-white italic uppercase tracking-tighter leading-none">
                  Canlı <span className="text-red-500">Yayın</span>
                </h2>
              </div>
              <p className="text-white/40 text-sm font-medium">Takipçilerinle anlık etkileşime geç ve yeteneklerini sergile.</p>
            </div>

            <div className="logo-style-card !bg-white/5 !border-white/10 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-2">Yayın Başlığı</label>
                <input 
                  type="text" 
                  placeholder="Örn: Antrenman Günlüğü #1"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white outline-none focus:border-red-500 transition-all font-bold placeholder:text-white/10"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-2">Kategori</label>
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                  {['Futbol', 'Basketbol', 'Tenis', 'Fitness', 'Sohbet'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={cn(
                        "px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border",
                        category === cat ? "bg-red-500 border-red-500 text-white shadow-lg" : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <ToolSelect icon={<Music size={18} />} label="Müzik" value={selectedMusic} color="text-pink-500" onClick={() => setShowMusicMenu(!showMusicMenu)} />
                <ToolSelect icon={<Sparkles size={18} />} label="Efekt" value={selectedEffect} color="text-lime-primary" onClick={() => setShowEffectMenu(!showEffectMenu)} />
              </div>
              
              {/* Music/Effect Menus */}
              <AnimatePresence>
                {(showMusicMenu || showEffectMenu) && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-black/40 rounded-2xl border border-white/10 p-2 space-y-1">
                      {showMusicMenu && ['Pop Hits 2026', 'Lo-Fi Beats', 'Workout Mix'].map(m => (
                        <button key={m} onClick={() => { setSelectedMusic(m); setShowMusicMenu(false); }} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white hover:bg-white/10 rounded-xl transition-colors">{m}</button>
                      ))}
                      {showEffectMenu && ['Doğal', 'Vintage', 'Cyberpunk'].map(e => (
                        <button key={e} onClick={() => { setSelectedEffect(e); setShowEffectMenu(false); }} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white hover:bg-white/10 rounded-xl transition-colors">{e}</button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              className="w-full py-6 text-2xl font-display font-black uppercase italic tracking-tighter rounded-2xl bg-red-500 text-black hover:bg-red-600 shadow-[0_20px_40px_rgba(239,68,68,0.2)] transition-all active:scale-95 disabled:opacity-50"
              onClick={startLive}
              disabled={isStarting}
            >
              {isStarting ? 'Hazırlanıyor...' : 'YAYINA BAŞLA'}
            </button>
          </motion.div>
        ) : (
          <div className="w-full h-full flex flex-col">
            {/* Live Interaction Overlay */}
            <div className="flex-1" />
            
            <div className="p-6 space-y-6">
              {/* Messages */}
              <div className="space-y-3 max-w-[80%]">
                <AnimatePresence>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/5 flex items-start gap-3"
                    >
                      <Avatar src={`https://i.pravatar.cc/150?u=${msg.user}`} size="xs" />
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-black text-lime-primary uppercase">{msg.user}</span>
                        <span className="text-sm text-white/90">{msg.text}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-white/10 backdrop-blur-xl border border-white/10 rounded-full px-4 py-3 flex items-center gap-3">
                  <MessageSquare size={18} className="text-white/40" />
                  <input 
                    type="text" 
                    placeholder="Bir şeyler yaz..." 
                    className="bg-transparent border-none outline-none text-sm text-white w-full placeholder:text-white/20"
                  />
                </div>
                <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform">
                  <Heart size={24} fill="currentColor" />
                </button>
                <button className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center text-white active:scale-90 transition-transform">
                  <Share2 size={24} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      {!isLive && (
        <div className="relative z-10 p-8 flex justify-center gap-8 border-t border-white/5">
          <div className="flex flex-col items-center gap-2 text-white/20">
            <ShieldCheck size={20} />
            <span className="text-[8px] font-black uppercase tracking-widest">Güvenli</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-white/20">
            <Zap size={20} />
            <span className="text-[8px] font-black uppercase tracking-widest">Düşük Gecikme</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-white/20">
            <Trophy size={20} />
            <span className="text-[8px] font-black uppercase tracking-widest">XP Kazan</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

const ToolSelect: React.FC<{ icon: React.ReactNode; label: string; value: string; color: string; onClick: () => void }> = ({ icon, label, value, color, onClick }) => (
  <button 
    onClick={onClick}
    className="flex-1 bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col gap-2 hover:bg-white/10 transition-all group text-left"
  >
    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", "bg-white/5", color)}>
      {icon}
    </div>
    <div className="flex flex-col">
      <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em]">{label}</span>
      <span className="text-[10px] font-black text-white uppercase tracking-widest truncate">{value}</span>
    </div>
  </button>
);

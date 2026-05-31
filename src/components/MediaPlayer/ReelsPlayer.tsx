import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
const Player = ReactPlayer as any;
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, FastForward, Maximize, Minimize, X, AlertCircle, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import screenfull from 'screenfull';
import { Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';

interface ReelsPlayerProps {
  url: string;
  autoPlay?: boolean;
  className?: string;
  onClose?: () => void;
  preload?: boolean;
}

export const ReelsPlayer: React.FC<ReelsPlayerProps> = ({ 
  url, 
  autoPlay = true,
  className = "absolute inset-0 w-full h-full",
  onClose,
  preload = false
}) => {
  const { accentColor } = useAppContext();
  const [playing, setPlaying] = useState(false); // Başlangıçta duraklatılmış başlat
  const [muted, setMuted] = useState(true);
  const [played, setPlayed] = useState(0);
  const [ready, setReady] = useState(false);
  const [isFastForwarding, setIsFastForwarding] = useState(false);
  const [showUI, setShowUI] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  
  const lastToggleTime = useRef(0);
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const uiTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pressTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPress = useRef(false);
  const playingRef = useRef(playing);
  
  // Keep playingRef in sync
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  // Handle Play/Pause when intersecting and ready
  useEffect(() => {
    if (autoPlay) {
      if (isIntersecting && ready && !playing) {
        setPlaying(true);
      } else if (!isIntersecting && playing) {
        setPlaying(false);
      }
    }
  }, [isIntersecting, ready, autoPlay]);

  // Akıllı Medya Yönetimi ve Debounce Mantığı
  useEffect(() => {
    let isMounted = true;
    let observerTimeout: NodeJS.Timeout;

    if (!containerRef.current) return;
    
    const observer = new IntersectionObserver((entries) => {
      if (!isMounted) return;
      const entry = entries[0];

      // Hızlı scroll geçişlerinde spam play/pause yapmayı engellemek için debounce
      if (observerTimeout) clearTimeout(observerTimeout);

      observerTimeout = setTimeout(() => {
         if (!isMounted) return;
         setIsIntersecting(entry.isIntersecting);
      }, 250); // 250ms debounce
    }, { threshold: [0.2, 0.6] });

    observer.observe(containerRef.current);
    
    return () => {
      isMounted = false;
      if (observerTimeout) clearTimeout(observerTimeout);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(screenfull.isFullscreen);
    };
    if (screenfull.isEnabled) {
      screenfull.on('change', handleFullscreenChange);
    }
    return () => {
      if (screenfull.isEnabled) {
        screenfull.off('change', handleFullscreenChange);
      }
    };
  }, []);

  const triggerUI = () => {
    setShowUI(true);
    if (uiTimeoutRef.current) clearTimeout(uiTimeoutRef.current);
    uiTimeoutRef.current = setTimeout(() => setShowUI(false), 2000);
  };

  const handleCenterClick = () => {
    if (error) return;
    
    const now = Date.now();
    if (now - lastToggleTime.current < 800) return; // Arttırılmış koruma (Reels için daha yüksek)
    lastToggleTime.current = now;
    
    setPlaying(prev => !prev);
    triggerUI();
  };

  const handleToggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (screenfull.isEnabled && containerRef.current) {
      screenfull.toggle(containerRef.current);
    }
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFullscreen) {
      screenfull.exit();
    } else if (onClose) {
      onClose();
    }
  };

  const handleSideClick = () => {
    if (!isLongPress.current) {
      triggerUI();
    }
  };

  const handleRightPointerDown = () => {
    isLongPress.current = false;
    pressTimeoutRef.current = setTimeout(() => {
      isLongPress.current = true;
      setIsFastForwarding(true);
      setShowUI(true);
    }, 250);
  };

  const handleRightPointerUp = () => {
    if (pressTimeoutRef.current) clearTimeout(pressTimeoutRef.current);
    if (isFastForwarding) {
      setIsFastForwarding(false);
      triggerUI();
    }
  };

  const handleProgress = (state: { played: number }) => {
    setPlayed(state.played);
  };

  useEffect(() => {
    return () => {
      if (uiTimeoutRef.current) clearTimeout(uiTimeoutRef.current);
      if (pressTimeoutRef.current) clearTimeout(pressTimeoutRef.current);
    };
  }, []);

  const isUIVisible = showUI || !playing || isFastForwarding;

  return (
    <div 
      ref={containerRef}
      className={cn("bg-black overflow-hidden relative", className, isFullscreen && "w-screen h-screen")}
    >
      <div className="absolute inset-0 pointer-events-none">
        {url ? (
          <Player
            ref={playerRef}
            url={url}
            width="100%"
            height="100%"
            playing={playing}
            playbackRate={isFastForwarding ? 2 : 1}
            onProgress={handleProgress as any}
            onReady={() => {
              setReady(true);
              setError(null);
              if (autoPlay) setPlaying(true);
            }}
            onError={(e: any) => {
              console.error("ReelsPlayer Error:", e);
              setError("Video yüklenemedi.");
              setPlaying(false);
            }}
            playsinline
            loop
            muted={muted}
            style={{ position: 'absolute', top: 0, left: 0 }}
            config={{
              file: {
                forceVideo: true,
                forceHLS: url.toLowerCase().includes('.m3u8'),
                forceDASH: url.toLowerCase().includes('.mpd'),
                attributes: {
                  style: { objectFit: 'cover', width: '100%', height: '100%' },
                  controlsList: 'nodownload',
                  playsInline: true,
                  disablePictureInPicture: true,
                  preload: preload ? 'metadata' : (autoPlay ? 'auto' : 'none')
                },
                hlsOptions: {
                  autoStartLoad: true,
                  startLevel: -1, // Adaptif (ağa göre seçilir)
                  capLevelToPlayerSize: true // Mobil cihazlar için videoyu ekrana göre düşük kalitede başlat (kota tasarrufu ve hızı sağlar)
                }
              }
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-white/20">
            <AlertCircle size={48} />
          </div>
        )}
      </div>

      {/* Interaction Layers - 50/50 Split */}
      <div className="absolute inset-0 z-[5] flex">
        <div 
          className="w-1/2 h-full" 
          onClick={handleCenterClick} 
        />
        <div 
          className="w-1/2 h-full" 
          onPointerDown={handleRightPointerDown}
          onPointerUp={handleRightPointerUp}
          onPointerLeave={handleRightPointerUp}
        />
      </div>

      {/* Error Overlay */}
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-[60] bg-black/60 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
          >
            <AlertCircle size={32} className="text-red-500 mb-4" />
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">{error}</p>
            <Button 
              variant="secondary" 
              size="xs" 
              className="bg-white/10 text-white border-white/10"
              onClick={() => {
                setError(null);
                setPlaying(true);
              }}
            >
              TEKRAR DENE
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Controls - Visible on Interaction */}
      <AnimatePresence>
        {isUIVisible && !error && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute top-6 right-6 z-[40] flex flex-col gap-4"
          >
            <button 
              onClick={handleToggleFullscreen}
              className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:scale-105 transition-all shadow-2xl active:scale-95 border"
              style={{
                borderColor: `${accentColor}40`,
                boxShadow: `0 4px 15px ${accentColor}20`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = accentColor;
                e.currentTarget.style.boxShadow = `0 0 15px ${accentColor}60`;
                e.currentTarget.style.color = accentColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${accentColor}40`;
                e.currentTarget.style.boxShadow = `0 4px 15px ${accentColor}20`;
                e.currentTarget.style.color = '#ffffff';
              }}
            >
              {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setMuted(!muted);
              }}
              className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:scale-105 transition-all shadow-2xl active:scale-95 border"
              style={{
                borderColor: `${accentColor}40`,
                boxShadow: `0 4px 15px ${accentColor}20`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = accentColor;
                e.currentTarget.style.boxShadow = `0 0 15px ${accentColor}60`;
                e.currentTarget.style.color = accentColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${accentColor}40`;
                e.currentTarget.style.boxShadow = `0 4px 15px ${accentColor}20`;
                e.currentTarget.style.color = '#ffffff';
              }}
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Play/Pause Icon */}
      <AnimatePresence>
        {showUI && !error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center z-[15] pointer-events-none"
          >
            <div className="w-20 h-20 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
              {playing ? (
                <Pause size={40} className="text-white fill-white" />
              ) : (
                <Play size={40} className="text-white fill-white ml-2" />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2x Speed Indicator */}
      <AnimatePresence>
        {isFastForwarding && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 z-20 pointer-events-none bg-black/60 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2"
          >
            <FastForward size={16} className="text-white" />
            <span className="text-xs font-bold text-white tracking-widest">2x HIZ</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <AnimatePresence>
        {isUIVisible && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20"
          >
            <div 
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{ width: `${played * 100}%` }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
const Player = ReactPlayer as any;
import { motion, AnimatePresence } from 'motion/react';
import screenfull from 'screenfull';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Activity, 
  Zap, 
  Brain,
  Settings,
  Target,
  SkipBack,
  SkipForward,
  Type,
  Monitor,
  ChevronRight,
  Check,
  Flame,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';

// Helper functions for dynamic theme generation based on accentColor
const hexToRgb = (hex: string) => {
  // shorthand regex extension if needed, assuming valid #rrggbb
  const r = parseInt(hex.slice(1, 3), 16) || 0;
  const g = parseInt(hex.slice(3, 5), 16) || 0;
  const b = parseInt(hex.slice(5, 7), 16) || 0;
  return `${r}, ${g}, ${b}`;
};

const getLuminance = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16) || 0;
  const g = parseInt(hex.slice(3, 5), 16) || 0;
  const b = parseInt(hex.slice(5, 7), 16) || 0;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

const getContrastColor = (hex: string) => {
  return getLuminance(hex) > 0.6 ? '#000000' : '#ffffff';
};

interface MediaPlayerProps {
  url: string;
  thumbnail?: string;
  title?: string;
  subtitle?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  className?: string;
}

export const MediaPlayer: React.FC<MediaPlayerProps> = ({ 
  url, 
  thumbnail, 
  title, 
  subtitle,
  autoPlay = false,
  muted: initialMuted = true,
  loop: initialLoop = false,
  className
}) => {
  const { accentColor } = useAppContext();
  const [playing, setPlaying] = useState(autoPlay); 
  const [muted, setMuted] = useState(initialMuted);
  const [loop, setLoop] = useState(initialLoop);
  const [volume, setVolume] = useState(0.8);
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);
  const [seeking, setSeeking] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [quality, setQuality] = useState('Auto');
  const [subtitles, setSubtitles] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  
  const lastToggleTime = useRef(0);
  const playingRef = useRef(playing);
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
// ...
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  // Handle quality change
  useEffect(() => {
    if (playerRef.current && typeof playerRef.current.getInternalPlayer === 'function') {
      const hls = playerRef.current.getInternalPlayer('hls');
      if (hls) {
        if (quality === 'Auto') {
          hls.currentLevel = -1;
        } else {
          // Map quality string to height
          let height: number;
          if (quality === '4K') height = 2160;
          else height = parseInt(quality);

          // Find the level index corresponding to the selected quality
          const levelIndex = hls.levels.findIndex((level: any) => 
            level.height === height
          );
          if (levelIndex !== -1) {
            hls.currentLevel = levelIndex;
          }
        }
      }
    }
  }, [quality]);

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

  // Akıllı Medya Yönetimi (Viewport Tabanlı Render) ve Debounce Mantığı
  useEffect(() => {
    let isMounted = true;
    let observerTimeout: NodeJS.Timeout;

    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!isMounted) return;
        const entry = entries[0];
        
        // Hızlı scroll geçişlerinde spam play/pause yapmayı engellemek için debounce
        if (observerTimeout) clearTimeout(observerTimeout);
        
        observerTimeout = setTimeout(() => {
          if (!isMounted) return;
          setIsIntersecting(entry.isIntersecting);
        }, 300); // 300ms debounce
      },
      { threshold: [0.1, 0.5] } // Hem giriş hem çıkış anlarını daha net izlemek için multiple thresholds
    );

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

  const handlePlayPause = () => {
    if (error) return;
    
    const now = Date.now();
    if (now - lastToggleTime.current < 500) return; // Spam koruması artırıldı
    lastToggleTime.current = now;
    
    setPlaying(prev => !prev);
  };
  
  const handleToggleMute = () => setMuted(!muted);
  
  const handleToggleFullscreen = () => {
    if (screenfull.isEnabled && containerRef.current) {
      screenfull.toggle(containerRef.current);
    }
  };

  const handleProgress = (state: { played: number }) => {
    if (!seeking) {
      setPlayed(state.played);
    }
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlayed(parseFloat(e.target.value));
  };

  const handleSeekMouseDown = () => setSeeking(true);
  
  const handleSeekMouseUp = (e: any) => {
    setSeeking(false);
    const player = playerRef.current;
    if (player && typeof player.seekTo === 'function') {
      player.seekTo(parseFloat(e.target.value));
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (playing && !showSettings) setShowControls(false);
    }, 3000);
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = date.getUTCSeconds().toString().padStart(2, '0');
    if (hh) {
      return `${hh}:${mm.toString().padStart(2, '0')}:${ss}`;
    }
    return `${mm}:${ss}`;
  };

  const qualities = ['4K', '1440p', '1080p', '720p', '480p', '360p', 'Auto'];
  
  // Theme Calculations
  const contrastColor = getContrastColor(accentColor);
  const rgbAccent = hexToRgb(accentColor);
  const themeStyles = {
    primary: accentColor,
    primaryLight: `rgba(${rgbAccent}, 0.8)`,
    primaryTransparent: `rgba(${rgbAccent}, 0.2)`,
    primaryGlow: `rgba(${rgbAccent}, 0.5)`,
    textContrast: contrastColor,
  };

  return (
    <div 
      ref={containerRef}
      className={cn(
        "relative group overflow-hidden bg-black transition-all duration-500",
        isFullscreen ? "w-screen h-screen rounded-0" : "aspect-video rounded-[2rem]",
        "border border-white/5 shadow-2xl",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => playing && !showSettings && setShowControls(false)}
    >
      {url ? (
        <Player
          ref={playerRef}
          url={url}
          width="100%"
          height="100%"
          playing={playing}
          muted={muted}
          loop={loop}
          volume={volume}
          onProgress={handleProgress as any}
          onReady={() => {
            setReady(true);
            setError(null);
            if (playerRef.current && typeof playerRef.current.getDuration === 'function') {
              setDuration(playerRef.current.getDuration());
            }
          }}
          onError={(e: any) => {
            console.error("MediaPlayer Error:", e);
            setError("Video yüklenemedi. Lütfen bağlantınızı kontrol edin.");
            setPlaying(false);
          }}
          style={{ position: 'absolute', top: 0, left: 0 }}
          playsinline
          config={{
            file: {
              forceVideo: true,
              forceHLS: url.toLowerCase().includes('.m3u8'),
              forceDASH: url.toLowerCase().includes('.mpd'),
              attributes: {
                style: { objectFit: 'cover', width: '100%', height: '100%' },
                controlsList: 'nodownload',
                poster: thumbnail,
                playsInline: true,
                disablePictureInPicture: true,
                preload: autoPlay ? 'auto' : 'metadata'
              },
              hlsOptions: {
                autoStartLoad: true,
                startLevel: -1, // Adaptif (ağa göre seçilir)
                capLevelToPlayerSize: true // Kaliteyi player boyutuna göre optimize et, veri tasarrufu
              }
            }
          }}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/5 text-white/40">
          <AlertCircle size={48} className="mb-4 opacity-20" />
          <p className="text-sm font-bold uppercase tracking-widest">Video URL Bulunamadı</p>
        </div>
      )}

      {/* Error Overlay */}
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-[60] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
              <AlertCircle size={32} className="text-red-500" />
            </div>
            <h3 className="text-white font-black uppercase tracking-widest mb-2">Oynatma Hatası</h3>
            <p className="text-white/60 text-xs max-w-[240px] leading-relaxed mb-6">{error}</p>
            <Button 
              variant="secondary" 
              size="sm" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/10"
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

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 pointer-events-none" />

      {/* AI Scout Highlights Overlay (Simulated) */}
      <AnimatePresence>
        {played > 0.2 && played < 0.4 && !error && (
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 20, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="absolute top-24 left-0 z-20"
          >
            <div className="glass-card !p-3 flex items-center gap-3" style={{ borderColor: themeStyles.primaryGlow, backgroundImage: `linear-gradient(to right, ${themeStyles.primaryTransparent}, transparent)` }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md" style={{ backgroundColor: themeStyles.primaryTransparent, boxShadow: `0 0 20px ${themeStyles.primaryTransparent}` }}>
                <Brain size={20} style={{ color: themeStyles.primary }} />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest" style={{ color: themeStyles.primaryLight }}>AI Scout Analizi</div>
                <div className="text-xs font-bold text-white">Mükemmel Servis Tekniği</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Info */}
      <div className="absolute top-8 left-8 right-8 flex justify-between items-start z-30">
        <div className="max-w-[70%]">
          {title && <h3 className="font-bold text-xl leading-tight drop-shadow-lg" style={{ color: themeStyles.primary }}>{title}</h3>}
          {subtitle && <p className="text-white/80 text-sm font-medium mt-1">{subtitle}</p>}
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="w-12 h-12 rounded-full backdrop-blur-xl flex items-center justify-center text-white transition-all shadow-lg"
            style={{ 
              backgroundColor: showSettings ? themeStyles.primary : 'rgba(255,255,255,0.1)',
              color: showSettings ? themeStyles.textContrast : '#fff',
              boxShadow: showSettings ? `0 0 20px ${themeStyles.primaryGlow}` : 'none'
            }}
          >
            <Settings size={20} className={showSettings ? "animate-spin-slow" : ""} />
          </button>
        </div>
      </div>

      {/* Settings Menu */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            className="absolute top-24 right-8 z-50 w-64 glass-card !p-2 overflow-hidden shadow-2xl"
            style={{ borderColor: themeStyles.primaryTransparent }}
          >
            <div className="p-3 border-b mb-2" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <h4 className="text-xs font-black uppercase tracking-widest" style={{ color: themeStyles.primaryLight }}>Video Ayarları</h4>
            </div>
            
            <div className="space-y-1">
              {/* Quality Selector */}
              <div className="px-2 py-2">
                <div className="flex items-center gap-2 text-[10px] font-bold text-white/60 mb-2 px-1">
                  <Monitor size={12} /> Çözünürlük
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {qualities.map(q => (
                    <button
                      key={q}
                      onClick={() => setQuality(q)}
                      className="py-1.5 rounded-lg text-[10px] font-bold transition-all shadow-sm"
                      style={{
                        backgroundColor: quality === q ? themeStyles.primary : 'rgba(255,255,255,0.05)',
                        color: quality === q ? themeStyles.textContrast : 'rgba(255,255,255,0.6)'
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subtitles Toggle */}
              <button 
                onClick={() => setSubtitles(!subtitles)}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                    style={{ 
                      backgroundColor: subtitles ? themeStyles.primaryTransparent : 'rgba(255,255,255,0.05)',
                      color: subtitles ? themeStyles.primary : 'rgba(255,255,255,0.4)',
                      boxShadow: subtitles ? `inset 0 0 0 1px ${themeStyles.primaryGlow}` : 'none'
                    }}
                  >
                    <Type size={16} />
                  </div>
                  <span className="text-xs font-bold text-white/80">Altyazılar</span>
                </div>
                <div 
                  className="w-10 h-5 rounded-full relative transition-colors shadow-inner"
                  style={{ backgroundColor: subtitles ? themeStyles.primary : 'rgba(255,255,255,0.1)' }}
                >
                  <div className={cn(
                    "absolute top-1 w-3 h-3 rounded-full transition-all shadow-md",
                    subtitles ? "left-6" : "left-1"
                  )} style={{ backgroundColor: subtitles ? themeStyles.textContrast : '#fff' }} />
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Play/Pause Button (Large) */}
      <div 
        className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer"
        onClick={handlePlayPause}
      >
        <AnimatePresence>
          {!playing && !error && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ 
                backgroundColor: themeStyles.primaryLight,
                boxShadow: `0 0 60px ${themeStyles.primaryGlow}`
              }}
            >
              <Play size={40} fill={themeStyles.textContrast} color={themeStyles.textContrast} className="ml-1" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <motion.div 
        animate={{ y: showControls ? 0 : 100, opacity: showControls ? 1 : 0 }}
        className="absolute bottom-0 left-0 right-0 p-8 z-30 space-y-6"
      >
        {/* Progress Bar */}
        <div className="relative group/progress h-2 flex items-center">
          <input
            type="range"
            min={0}
            max={0.999999}
            step="any"
            value={played}
            onMouseDown={handleSeekMouseDown}
            onChange={handleSeekChange}
            onMouseUp={handleSeekMouseUp}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="h-full relative transition-all duration-100"
              style={{ width: `${played * 100}%`, backgroundColor: themeStyles.primary }}
            >
              <div 
                className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full scale-0 group-hover/progress:scale-100 transition-transform" 
                style={{ backgroundColor: themeStyles.textContrast, boxShadow: `0 0 15px ${themeStyles.primaryLight}` }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePlayPause} 
              className="text-white hover:scale-110 transition-all"
              style={{ color: '#fff' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = themeStyles.primaryLight)}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#fff')}
            >
              {playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
            </button>
            
            <div className="flex items-center gap-3 group/volume">
              <button 
                onClick={handleToggleMute} 
                className="text-white transition-colors"
                style={{ color: '#fff' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = themeStyles.primaryLight)}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#fff')}
              >
                {muted || volume === 0 ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </button>
              <div className="w-0 group-hover/volume:w-24 overflow-hidden transition-all duration-300 flex items-center">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step="any"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-24 h-1 rounded-full cursor-pointer"
                  style={{ accentColor: themeStyles.primary, backgroundColor: 'rgba(255,255,255,0.2)' }}
                />
              </div>
            </div>

            <span className="text-xs font-mono font-bold tracking-wider" style={{ color: themeStyles.primaryLight }}>
              {formatTime(played * duration)} <span className="mx-1" style={{ color: 'rgba(255,255,255,0.4)' }}>/</span> {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 bg-white/5 backdrop-blur-xl px-3 py-1.5 rounded-full border border-white/10">
              <Activity size={14} className="animate-pulse" style={{ color: themeStyles.primary }} />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">{quality} {subtitles && '• CC'}</span>
            </div>
            
            <button 
              onClick={handleToggleFullscreen}
              className="text-white hover:scale-110 transition-all"
              style={{ color: '#fff' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = themeStyles.primaryLight)}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#fff')}
            >
              <Maximize size={24} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

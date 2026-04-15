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

interface MediaPlayerProps {
  url: string;
  thumbnail?: string;
  title?: string;
  subtitle?: string;
  autoPlay?: boolean;
}

export const MediaPlayer: React.FC<MediaPlayerProps> = ({ 
  url, 
  thumbnail, 
  title, 
  subtitle,
  autoPlay = false
}) => {
  const [playing, setPlaying] = useState(autoPlay);
  const [muted, setMuted] = useState(true);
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
  
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Akıllı Medya Yönetimi (Viewport Tabanlı Render)
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Ekrana girdiğinde autoplay aktifse ve henüz oynamıyorsa başlat
            if (autoPlay && ready) {
              setPlaying(true);
            }
          } else {
            // Ekrandan çıktığında durdur (performans için)
            setPlaying(false);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [autoPlay, ready]);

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
    setPlaying(!playing);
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

  return (
    <div 
      ref={containerRef}
      className={cn(
        "relative group overflow-hidden bg-black transition-all duration-500",
        isFullscreen ? "w-screen h-screen rounded-0" : "aspect-video rounded-[2rem]",
        "border border-white/5 shadow-2xl"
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
          volume={volume}
          onProgress={handleProgress as any}
          onReady={() => {
            setReady(true);
            setError(null);
            if (playerRef.current) {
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
              attributes: {
                style: { objectFit: 'cover', width: '100%', height: '100%' },
                controlsList: 'nodownload',
                poster: thumbnail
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
            <div className="glass-card !p-3 border-lime-primary/30 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-lime-primary/20 flex items-center justify-center">
                <Brain size={20} className="text-lime-primary" />
              </div>
              <div>
                <div className="text-[10px] font-black text-lime-primary uppercase tracking-widest">AI Scout Analizi</div>
                <div className="text-xs font-bold text-white">Mükemmel Servis Tekniği</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Info */}
      <div className="absolute top-8 left-8 right-8 flex justify-between items-start z-30">
        <div className="max-w-[70%]">
          {title && <h3 className="text-white font-bold text-xl leading-tight drop-shadow-lg">{title}</h3>}
          {subtitle && <p className="text-white/60 text-sm font-medium mt-1">{subtitle}</p>}
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={cn(
              "w-12 h-12 rounded-full backdrop-blur-xl flex items-center justify-center text-white transition-all",
              showSettings ? "bg-lime-primary text-black" : "bg-white/10 hover:bg-white/20"
            )}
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
            className="absolute top-24 right-8 z-50 w-64 glass-card !p-2 border-white/10 overflow-hidden"
          >
            <div className="p-3 border-b border-white/5 mb-2">
              <h4 className="text-xs font-black text-white/40 uppercase tracking-widest">Video Ayarları</h4>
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
                      className={cn(
                        "py-1.5 rounded-lg text-[10px] font-bold transition-all",
                        quality === q ? "bg-lime-primary text-black" : "bg-white/5 text-white/60 hover:bg-white/10"
                      )}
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
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                    subtitles ? "bg-lime-primary/20 text-lime-primary" : "bg-white/5 text-white/40"
                  )}>
                    <Type size={16} />
                  </div>
                  <span className="text-xs font-bold text-white/80">Altyazılar</span>
                </div>
                <div className={cn(
                  "w-10 h-5 rounded-full relative transition-colors",
                  subtitles ? "bg-lime-primary" : "bg-white/10"
                )}>
                  <div className={cn(
                    "absolute top-1 w-3 h-3 rounded-full bg-white transition-all",
                    subtitles ? "left-6" : "left-1"
                  )} />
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
              className="w-24 h-24 rounded-full bg-lime-primary flex items-center justify-center shadow-[0_0_60px_rgba(212,255,0,0.5)]"
            >
              <Play size={40} fill="black" className="ml-1" />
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
              className="h-full bg-lime-primary relative transition-all duration-100"
              style={{ width: `${played * 100}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)] scale-0 group-hover/progress:scale-100 transition-transform" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={handlePlayPause} className="text-white hover:text-lime-primary transition-all hover:scale-110">
              {playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
            </button>
            
            <div className="flex items-center gap-3 group/volume">
              <button onClick={handleToggleMute} className="text-white hover:text-lime-primary transition-colors">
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
                  className="w-24 h-1 bg-white/20 rounded-full accent-lime-primary cursor-pointer"
                />
              </div>
            </div>

            <span className="text-xs font-mono text-white/60 tracking-wider">
              {formatTime(played * duration)} <span className="mx-1 opacity-30">/</span> {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 bg-white/5 backdrop-blur-xl px-3 py-1.5 rounded-full border border-white/10">
              <Activity size={14} className="text-lime-primary animate-pulse" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">{quality} {subtitles && '• CC'}</span>
            </div>
            
            <button 
              onClick={handleToggleFullscreen}
              className="text-white hover:text-lime-primary transition-all hover:scale-110"
            >
              <Maximize size={24} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

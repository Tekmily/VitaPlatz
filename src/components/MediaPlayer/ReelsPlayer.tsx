import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
const Player = ReactPlayer as any;
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, FastForward } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReelsPlayerProps {
  url: string;
  autoPlay?: boolean;
  className?: string;
}

export const ReelsPlayer: React.FC<ReelsPlayerProps> = ({ 
  url, 
  autoPlay = true,
  className = "absolute inset-0 w-full h-full"
}) => {
  const [playing, setPlaying] = useState(autoPlay);
  const [played, setPlayed] = useState(0);
  const [isFastForwarding, setIsFastForwarding] = useState(false);
  const [showUI, setShowUI] = useState(false);
  
  const playerRef = useRef<any>(null);
  const uiTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pressTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPress = useRef(false);

  const triggerUI = () => {
    setShowUI(true);
    if (uiTimeoutRef.current) clearTimeout(uiTimeoutRef.current);
    uiTimeoutRef.current = setTimeout(() => setShowUI(false), 2000);
  };

  const handleCenterClick = () => {
    setPlaying(!playing);
    triggerUI();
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
    <div className={cn("bg-black overflow-hidden relative", className)}>
      <div className="absolute inset-0 pointer-events-none">
        <Player
          ref={playerRef}
          url={url}
          width="100%"
          height="100%"
          playing={playing}
          playbackRate={isFastForwarding ? 2 : 1}
          onProgress={handleProgress as any}
          playsinline
          loop
          muted={true}
          style={{ position: 'absolute', top: 0, left: 0 }}
          config={{
            file: {
              attributes: {
                style: { objectFit: 'cover', width: '100%', height: '100%' }
              }
            },
            youtube: {
              playerVars: { controls: 0, showinfo: 0, modestbranding: 1, rel: 0 }
            }
          }}
        />
      </div>

      {/* Interaction Layers */}
      <div className="absolute inset-0 z-10 flex">
        <div className="w-[30%] h-full" onClick={handleSideClick} />
        <div className="w-[40%] h-full" onClick={handleCenterClick} />
        <div 
          className="w-[30%] h-full" 
          onPointerDown={handleRightPointerDown}
          onPointerUp={handleRightPointerUp}
          onPointerLeave={handleRightPointerUp}
          onClick={handleSideClick}
        />
      </div>

      {/* Center Play/Pause Icon */}
      <AnimatePresence>
        {showUI && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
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

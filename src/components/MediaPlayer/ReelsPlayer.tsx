import React, { useState, useRef } from 'react';
import ReactPlayer from 'react-player';
const Player = ReactPlayer as any;
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Zap,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReelsPlayerProps {
  url: string;
  autoPlay?: boolean;
}

export const ReelsPlayer: React.FC<ReelsPlayerProps> = ({ 
  url, 
  autoPlay = true
}) => {
  const [playing, setPlaying] = useState(autoPlay);
  const [played, setPlayed] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const playerRef = useRef<any>(null);

  const handlePlayPause = () => setPlaying(!playing);
  
  const handleProgress = (state: { played: number }) => {
    setPlayed(state.played);
  };

  const togglePlaybackRate = () => {
    const rates = [1, 1.5, 2, 0.5];
    const currentIndex = rates.indexOf(playbackRate);
    const nextIndex = (currentIndex + 1) % rates.length;
    setPlaybackRate(rates[nextIndex]);
  };

  return (
    <div 
      className="relative aspect-[9/16] w-full bg-black rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/5"
      onClick={handlePlayPause}
    >
      <Player
        ref={playerRef}
        url={url}
        width="100%"
        height="100%"
        playing={playing}
        playbackRate={playbackRate}
        onProgress={handleProgress as any}
        playsinline
        loop
        muted={true} // Reels usually start muted or follow system
        style={{ position: 'absolute', top: 0, left: 0, objectFit: 'cover' }}
      />

      {/* Play/Pause Indicator Overlay */}
      <AnimatePresence>
        {!playing && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
          >
            <div className="w-20 h-20 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center">
              <Play size={40} className="text-white fill-white ml-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center justify-between gap-4">
          {/* Progress Bar */}
          <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-lime-primary"
              style={{ width: `${played * 100}%` }}
              layout
            />
          </div>

          {/* Speed Control */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              togglePlaybackRate();
            }}
            className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-black text-white uppercase tracking-widest hover:bg-lime-primary hover:text-black transition-all"
          >
            {playbackRate}x
          </button>
        </div>
      </div>

      {/* Center Tap Area for Play/Pause is the whole div */}
    </div>
  );
};

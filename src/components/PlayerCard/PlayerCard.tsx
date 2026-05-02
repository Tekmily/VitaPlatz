import React from 'react';
import { motion } from 'motion/react';
import { Share2, Zap, Target, Shield, Activity, Brain, Flame } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '../ui/UI';
import { SPORT_ROLES } from '@/constants/roles';

interface PlayerCardProps {
  user: any;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ user }) => {
  const { accentColor, showToast, setActiveOverlay, setPendingStoryMedia } = useAppContext();
  
  // Mock stats based on user data
  const overall = user.level === 'PRO' ? 92 : user.level === 'AMATEUR' ? 75 : 85;
  const stats = {
    PAC: Math.floor(overall * 0.95), // Pace/Speed
    SHO: Math.floor(overall * 0.88), // Shooting/Scoring
    PAS: Math.floor(overall * 0.92), // Passing/Assist
    DRI: Math.floor(overall * 0.90), // Dribbling/Technique
    DEF: Math.floor(overall * 0.70), // Defense
    PHY: Math.floor(overall * 0.85), // Physical/Stamina
  };

  const roleInfo = SPORT_ROLES[user.branch as keyof typeof SPORT_ROLES]?.find(r => r.name === user.sportRole);

  const handleShare = () => {
    // Simulate creating an image from the card and sharing to story
    showToast('Oyuncu kartınız hikayeye eklendi! 🚀');
    setPendingStoryMedia('https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80'); // Mock background
    setActiveOverlay('story-create');
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, rotateY: -20 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="relative w-72 h-[420px] rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
        style={{
          background: `linear-gradient(135deg, #1a1a1a 0%, ${accentColor}40 100%)`,
          boxShadow: `0 20px 50px -10px ${accentColor}60`
        }}
      >
        {/* Card Border/Shine */}
        <div className="absolute inset-0 border-2 border-white/20 rounded-2xl z-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20 pointer-events-none" />
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />

        {/* Top Section: Rating & Position */}
        <div className="absolute top-4 left-4 z-10 flex flex-col items-center drop-shadow-md">
          <span className="text-4xl font-black italic tracking-tighter text-white leading-none">{overall}</span>
          <span className="text-sm font-black uppercase tracking-widest text-white/80">{roleInfo?.emoji} {user.sportRole?.substring(0, 3) || 'PLY'}</span>
          <div className="w-6 h-4 mt-1 bg-white/20 rounded flex items-center justify-center text-[8px] font-bold">
            {user.location?.substring(0, 3).toUpperCase() || 'TR'}
          </div>
        </div>

        {/* Player Image */}
        <div className="absolute bottom-32 inset-x-0 h-64 flex justify-center items-end z-0">
          <img 
            src={user.avatar} 
            alt={user.name}
            className="w-48 h-48 object-cover rounded-full border-4 border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
            style={{ maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' }}
          />
        </div>

        {/* Bottom Section: Name & Stats */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black via-black/90 to-transparent z-10 flex flex-col items-center justify-end pb-4 px-4">
          <h2 className="text-xl font-black italic uppercase tracking-widest text-white mb-2 drop-shadow-lg text-center w-full border-b border-white/20 pb-2">
            {user.name}
          </h2>
          
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 w-full px-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-black text-white">{stats.PAC}</span>
              <span className="text-[10px] font-bold text-white/60 uppercase">HIZ</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-black text-white">{stats.DRI}</span>
              <span className="text-[10px] font-bold text-white/60 uppercase">TEK</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-black text-white">{stats.SHO}</span>
              <span className="text-[10px] font-bold text-white/60 uppercase">ŞUT</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-black text-white">{stats.DEF}</span>
              <span className="text-[10px] font-bold text-white/60 uppercase">DEF</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-black text-white">{stats.PAS}</span>
              <span className="text-[10px] font-bold text-white/60 uppercase">PAS</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-black text-white">{stats.PHY}</span>
              <span className="text-[10px] font-bold text-white/60 uppercase">FİZ</span>
            </div>
          </div>
        </div>
      </motion.div>

      <Button 
        variant="primary" 
        className="mt-6 gap-2 font-black uppercase tracking-widest shadow-lg"
        style={{ backgroundColor: accentColor, color: 'black' }}
        onClick={handleShare}
      >
        <Share2 size={18} />
        Hikayede Paylaş
      </Button>
    </div>
  );
};

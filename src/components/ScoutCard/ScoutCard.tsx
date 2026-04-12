import React from 'react';
import { motion } from 'motion/react';
import { User, ScoutStats, SportBranch } from '@/types';
import { Shield, Zap, Target, Activity, Brain, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScoutCardProps {
  user: User;
  stats: ScoutStats;
  variant?: 'gold' | 'silver' | 'bronze' | 'special';
}

export const ScoutCard: React.FC<ScoutCardProps> = ({ user, stats, variant = 'gold' }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'gold':
        return 'bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-700 text-black border-yellow-200';
      case 'silver':
        return 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 text-black border-gray-200';
      case 'bronze':
        return 'bg-gradient-to-br from-orange-300 via-orange-500 to-orange-700 text-white border-orange-200';
      case 'special':
        return 'bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600 text-white border-purple-400';
      default:
        return 'bg-yellow-500 text-black';
    }
  };

  return (
    <motion.div 
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className={cn(
        "relative w-64 h-96 rounded-2xl p-1 shadow-2xl overflow-hidden border-2",
        getVariantStyles()
      )}
      style={{ perspective: '1000px' }}
    >
      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
      
      {/* Header */}
      <div className="relative z-10 flex flex-col items-center pt-4">
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black leading-none">{stats.overall}</span>
          <span className="text-xs font-bold uppercase tracking-widest opacity-80">{user.branch}</span>
        </div>
        
        <div className="mt-2 w-32 h-32 rounded-full border-4 border-white/30 overflow-hidden bg-black/10">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Name */}
      <div className="relative z-10 text-center mt-2">
        <h3 className="text-lg font-black uppercase italic tracking-tighter truncate px-2">
          {user.name}
        </h3>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2 px-6 mt-4">
        <StatItem label="PAC" value={stats.pace} />
        <StatItem label="DRI" value={stats.dribbling} />
        <StatItem label="SHO" value={stats.shooting} />
        <StatItem label="DEF" value={stats.defending} />
        <StatItem label="PAS" value={stats.passing} />
        <StatItem label="PHY" value={stats.physical} />
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 opacity-60">
        <Shield size={16} />
        <Zap size={16} />
        <Trophy size={16} />
      </div>

      {/* Special Effects for High Overall */}
      {stats.overall >= 90 && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-white/10 animate-pulse" />
          <div className="absolute -inset-4 bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-45 animate-[shimmer_2s_infinite]" />
        </div>
      )}
    </motion.div>
  );
};

const StatItem: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="flex items-center justify-between">
    <span className="text-xs font-bold opacity-70">{label}</span>
    <span className="text-sm font-black">{value}</span>
  </div>
);

import React from 'react';
import { motion } from 'motion/react';
import { Club } from '@/types';
import { Flame, Users, Zap, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';
import { ClubLogo } from '../ui/ClubLogo';

/**
 * PURPOSE:
 * Displays a visual meter representing the chemistry score between club members.
 * 
 * WHY:
 * Provides immediate visual feedback on team/club synergy, which is a key
 * gamification element.
 * 
 * HOW:
 * - Receives a `club` object and an optional `size`.
 * - Calculates a color based on the `chemistryScore` (0-100).
 * - Uses `motion` for smooth animations and `lucide-react` icons for visual cues.
 * - Renders a circular progress/meter UI.
 * 
 * CONTEXT:
 * Used in ClubProfile and other components where club chemistry needs to be visualized.
 */
interface ClubChemistryMeterProps {
  club: Club;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * PURPOSE:
 * Functional component to render the ClubChemistryMeter.
 * 
 * HOW:
 * - Determines color based on score thresholds.
 * - Renders the club logo with dynamic effects.
 * - Shows sparkles if chemistry is high (>= 90).
 */
export const ClubChemistryMeter: React.FC<ClubChemistryMeterProps> = ({ club, size = 'md' }) => {
  const score = club.chemistryScore || 0;
  const { accentColor } = useAppContext();
  
  const getLevelColor = () => {
    if (score >= 90) return 'text-orange-500';
    if (score >= 75) return 'text-lime-primary';
    if (score >= 50) return 'text-blue-500';
    return 'text-gray-400';
  };

  const getLogoEffects = () => {
    if (score >= 90) return 'shadow-[0_0_20px_rgba(249,115,22,0.6)] animate-pulse border-orange-500';
    if (score >= 75) return 'shadow-[0_0_15px_rgba(163,230,53,0.4)] border-lime-primary';
    return 'border-text-primary/10';
  };

  const dimensions = {
    sm: { logo: 'w-12 h-12 text-2xl', bar: 'h-1.5', icon: 14, logoSize: 'sm' as const },
    md: { logo: 'w-20 h-20 text-4xl', bar: 'h-2', icon: 18, logoSize: 'md' as const },
    lg: { logo: 'w-32 h-32 text-6xl', bar: 'h-3', icon: 24, logoSize: 'xl' as const }
  }[size];

  return (
    <div className="flex flex-col items-center gap-4 p-6 logo-style-card">
      <div className="relative">
        {/* Logo with Dynamic Effects */}
        <motion.div 
          className={cn(
            "flex items-center justify-center rounded-full border-4 bg-background transition-all duration-500 overflow-hidden",
            dimensions.logo,
            getLogoEffects()
          )}
          whileHover={{ scale: 1.1 }}
        >
          <ClubLogo 
            teamName={club.name} 
            fallbackLogo={club.logo} 
            size={dimensions.logoSize} 
            className="border-none shadow-none bg-transparent"
          />
          
          {/* High Chemistry Sparkles */}
          {score >= 90 && (
            <div className="absolute -inset-2">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="w-full h-full border-2 border-dashed border-orange-500/30 rounded-full"
              />
              <Sparkles className="absolute -top-1 -right-1 text-orange-500 animate-bounce" size={16} />
            </div>
          )}
        </motion.div>

        {/* Floating Score Badge */}
        <div className={cn(
          "absolute -bottom-2 -right-2 px-2 py-1 rounded-lg font-black text-xs border shadow-lg flex items-center gap-1 bg-background",
          getLevelColor()
        )}>
          {score >= 90 ? <Flame size={12} /> : <Users size={12} />}
          {score}%
        </div>
      </div>

      <div className="w-full space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">Kulüp Kimyası</span>
          <span className={cn("text-xs font-bold", getLevelColor())}>
            {score >= 90 ? 'Efsanevi' : score >= 75 ? 'Mükemmel' : score >= 50 ? 'İyi' : 'Gelişiyor'}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className={cn("w-full bg-text-primary/5 rounded-full overflow-hidden", dimensions.bar)}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            className={cn(
              "h-full rounded-full",
              score >= 90 ? 'bg-orange-500' : score >= 75 ? 'bg-lime-primary' : 'bg-blue-500'
            )}
            style={score >= 75 && score < 90 ? { backgroundColor: accentColor } : {}}
          />
        </div>
        
        <p className="text-[10px] text-text-primary/40 text-center italic">
          Birlikte oynama sıklığı ve galibiyet oranına göre AI tarafından hesaplanmıştır.
        </p>
      </div>
    </div>
  );
};

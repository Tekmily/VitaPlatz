import React, { useState, useEffect } from 'react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

interface TeamLogoProps {
  teamName: string;
  fallbackLogo: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const TeamLogo: React.FC<TeamLogoProps> = ({ teamName, fallbackLogo, className, size = 'md' }) => {
  const { getTeamLogo } = useAppContext();
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchLogo = async () => {
      const url = await getTeamLogo(teamName);
      setLogoUrl(url);
    };
    fetchLogo();
  }, [teamName, getTeamLogo]);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xl',
    md: 'w-12 h-12 text-2xl',
    lg: 'w-16 h-16 text-4xl',
    xl: 'w-28 h-28 text-6xl'
  };

  return (
    <div className={cn(
      "cut-corner-sm bg-bg-card border border-white/10 flex items-center justify-center shadow-2xl overflow-hidden",
      sizeClasses[size],
      className
    )}>
      {logoUrl ? (
        <img 
          src={logoUrl} 
          alt={teamName} 
          className="w-full h-full object-contain p-1.5" 
          referrerPolicy="no-referrer" 
        />
      ) : (
        <span className="select-none">{fallbackLogo}</span>
      )}
    </div>
  );
};

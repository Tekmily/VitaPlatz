import React from 'react';

interface PitchSVGProps {
  sport: string;
  accentColor: string;
}

export const PitchSVG: React.FC<PitchSVGProps> = ({ sport, accentColor }) => {
  const lineStyle = { stroke: 'rgba(255, 255, 255, 0.5)', strokeWidth: 0.8, fill: 'none' };
  
  if (sport === 'Futbol') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <rect x="0" y="0" width="100" height="100" fill="#065f46" />
        
        {/* Boundaries */}
        <g stroke="rgba(255, 255, 255, 0.5)" strokeWidth="0.8" fill="none">
          <rect x="4" y="5" width="92" height="90" rx="2" ry="2" />
          <line x1="50" y1="5" x2="50" y2="95" />
          <circle cx="50" cy="50" r="12" />
        </g>
        
        {/* Penalty Areas */}
        <g stroke="rgba(255, 255, 255, 0.5)" strokeWidth="0.8" fill="none">
          {/* Left */}
          <rect x="4" y="25" width="14" height="50" />
          {/* Right */}
          <rect x="82" y="25" width="14" height="50" />
        </g>
        
        {/* Goal Areas */}
        <g stroke="rgba(255, 255, 255, 0.5)" strokeWidth="0.8" fill="none">
          {/* Left */}
          <rect x="4" y="35" width="6" height="30" />
          {/* Right */}
          <rect x="90" y="35" width="6" height="30" />
        </g>
      </svg>
    );
  }
  
  // Minimal grid for 'Boş' or other
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
      <rect x="0" y="0" width="100" height="100" fill="#18181b" />
      <g stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.2">
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={i} x1={i * 5} y1="0" x2={i * 5} y2="100" />
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={i} x1="0" y1={i * 5} x2="100" y2={i * 5} />
        ))}
      </g>
    </svg>
  );
};

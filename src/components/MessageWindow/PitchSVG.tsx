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
        <rect x="0" y="0" width="100" height="100" fill="#064e3b" />
        
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="0.8" fill="none">
          <rect x="5" y="5" width="90" height="90" />
          <line x1="50" y1="5" x2="50" y2="95" />
          <circle cx="50" cy="50" r="10" />
          <circle cx="50" cy="50" r="0.5" fill="white" />
          
          {/* Penalty Areas */}
          <rect x="5" y="25" width="12" height="50" />
          <rect x="83" y="25" width="12" height="50" />
          
          {/* Goal Areas */}
          <rect x="5" y="35" width="5" height="30" />
          <rect x="90" y="35" width="5" height="30" />
          
          {/* Penalty Arcs */}
          <path d="M 17 40 A 12 12 0 0 1 17 60" />
          <path d="M 83 40 A 12 12 0 0 0 83 60" />
        </g>
      </svg>
    );
  }

  if (sport === 'Basketbol') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <rect x="0" y="0" width="100" height="100" fill="#78350f" />
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="0.8" fill="none">
          <rect x="5" y="5" width="90" height="90" />
          <line x1="50" y1="5" x2="50" y2="95" />
          <circle cx="50" cy="50" r="8" />
          
          {/* 3 Point Arcs */}
          <path d="M 5 20 A 40 40 0 0 1 5 80" />
          <path d="M 95 20 A 40 40 0 0 0 95 80" />
          
          {/* Keys */}
          <rect x="5" y="38" width="18" height="24" />
          <rect x="77" y="38" width="18" height="24" />
          
          {/* Circles at keys */}
          <circle cx="23" cy="50" r="6" />
          <circle cx="77" cy="50" r="6" />
        </g>
      </svg>
    );
  }

  if (sport === 'Tenis') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <rect x="0" y="0" width="100" height="100" fill="#1e3a8a" />
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="0.8" fill="none">
          <rect x="15" y="10" width="70" height="80" />
          <line x1="15" y1="50" x2="85" y2="50" />
          <line x1="50" y1="10" x2="50" y2="90" />
          
          <line x1="30" y1="10" x2="30" y2="90" />
          <line x1="70" y1="10" x2="70" y2="90" />
          
          <line x1="30" y1="30" x2="70" y2="30" />
          <line x1="30" y1="70" x2="70" y2="70" />
        </g>
      </svg>
    );
  }

  if (sport === 'Voleybol') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <rect x="0" y="0" width="100" height="100" fill="#1e40af" />
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="0.8" fill="none">
          <rect x="25" y="10" width="50" height="80" />
          <line x1="25" y1="50" x2="75" y2="50" strokeWidth="1.2" />
          
          <line x1="25" y1="35" x2="75" y2="35" strokeDasharray="2,2" />
          <line x1="25" y1="65" x2="75" y2="65" strokeDasharray="2,2" />
        </g>
      </svg>
    );
  }

  if (sport === 'Hentbol') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <rect x="0" y="0" width="100" height="100" fill="#3730a3" />
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="0.8" fill="none">
          <rect x="5" y="10" width="90" height="80" />
          <line x1="50" y1="10" x2="50" y2="90" />
          
          {/* Goal Areas (6m arc) */}
          <path d="M 5 30 Q 25 50 5 70" />
          <path d="M 95 30 Q 75 50 95 70" />
          
          {/* 9m lines */}
          <path d="M 5 20 Q 35 50 5 80" strokeDasharray="2,2" />
          <path d="M 95 20 Q 65 50 95 80" strokeDasharray="2,2" />
        </g>
      </svg>
    );
  }

  if (sport === 'Buz Hokeyi') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <rect x="0" y="0" width="100" height="100" fill="#f8fafc" />
        <g stroke="rgba(255, 255, 255, 0.8)" strokeWidth="0.8" fill="none">
          <rect x="5" y="5" width="90" height="90" rx="15" ry="15" stroke="#cbd5e1" />
          
          {/* Creases */}
          <line x1="50" y1="5" x2="50" y2="95" stroke="#ef4444" />
          <line x1="35" y1="5" x2="35" y2="95" stroke="#3b82f6" strokeWidth="1.2" />
          <line x1="65" y1="5" x2="65" y2="95" stroke="#3b82f6" strokeWidth="1.2" />
          
          {/* Circles */}
          <circle cx="50" cy="50" r="8" stroke="#3b82f6" />
          
          <circle cx="20" cy="25" r="8" stroke="#ef4444" />
          <circle cx="20" cy="75" r="8" stroke="#ef4444" />
          <circle cx="80" cy="25" r="8" stroke="#ef4444" />
          <circle cx="80" cy="75" r="8" stroke="#ef4444" />
          
          {/* Goal lines */}
          <line x1="10" y1="40" x2="10" y2="60" stroke="#ef4444" />
          <line x1="90" y1="40" x2="90" y2="60" stroke="#ef4444" />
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

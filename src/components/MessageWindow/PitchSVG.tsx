import React from 'react';

interface PitchSVGProps {
  sport: string;
  accentColor: string;
  pitchBgColor?: string;
}

export const PitchSVG: React.FC<PitchSVGProps> = ({ sport, accentColor, pitchBgColor }) => {
  if (sport === 'Futbol') {
    return (
      <svg viewBox="0 0 105 68" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect x="0" y="0" width="105" height="68" fill={pitchBgColor || "#064e3b"} />
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="0.5" fill="none">
          <rect x="2" y="2" width="101" height="64" />
          <line x1="52.5" y1="2" x2="52.5" y2="66" />
          <circle cx="52.5" cy="34" r="9.15" />
          <circle cx="52.5" cy="34" r="0.5" fill="white" />
          {/* Penalty Areas */}
          <rect x="2" y="13.84" width="16.5" height="40.32" />
          <rect x="86.5" y="13.84" width="16.5" height="40.32" />
          {/* Goal Areas */}
          <rect x="2" y="24.84" width="5.5" height="18.32" />
          <rect x="97.5" y="24.84" width="5.5" height="18.32" />
          {/* Penalty Spots */}
          <circle cx="13" cy="34" r="0.5" fill="white" />
          <circle cx="92" cy="34" r="0.5" fill="white" />
          {/* Penalty Arcs */}
          <path d="M 18.5 25.5 A 9.15 9.15 0 0 1 18.5 42.5" />
          <path d="M 86.5 25.5 A 9.15 9.15 0 0 0 86.5 42.5" />
        </g>
      </svg>
    );
  }

  if (sport === 'Basketbol') {
    return (
      <svg viewBox="0 0 280 150" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect x="0" y="0" width="280" height="150" fill={pitchBgColor || "#78350f"} />
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="1.5" fill="none">
          <rect x="5" y="5" width="270" height="140" />
          <line x1="140" y1="5" x2="140" y2="145" />
          <circle cx="140" cy="75" r="18" />
          
          {/* 3 Point Arcs */}
          <path d="M 5 15 A 67.5 67.5 0 0 1 80 75 A 67.5 67.5 0 0 1 5 135" />
          <path d="M 275 15 A 67.5 67.5 0 0 0 200 75 A 67.5 67.5 0 0 0 275 135" />
          
          {/* Keys */}
          <rect x="5" y="45" width="58" height="60" />
          <rect x="217" y="45" width="58" height="60" />
          
          {/* Circles at keys */}
          <path d="M 63 45 A 30 30 0 0 1 63 105" />
          <path d="M 63 45 A 30 30 0 0 0 63 105" strokeDasharray="4,4" />
          <path d="M 217 45 A 30 30 0 0 0 217 105" />
          <path d="M 217 45 A 30 30 0 0 1 217 105" strokeDasharray="4,4" />
        </g>
      </svg>
    );
  }

  if (sport === 'Tenis') {
    return (
      <svg viewBox="0 0 237 109" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect x="0" y="0" width="237" height="109" fill={pitchBgColor || "#1e3a8a"} />
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="1" fill="none">
          {/* Court borders */}
          <rect x="18.5" y="13.5" width="200" height="82" />
          {/* Net */}
          <line x1="18.5" y1="54.5" x2="218.5" y2="54.5" strokeWidth="2" />
          {/* Singles sidelines */}
          <line x1="18.5" y1="22.5" x2="218.5" y2="22.5" />
          <line x1="18.5" y1="86.5" x2="218.5" y2="86.5" />
          {/* Service lines */}
          <line x1="62.5" y1="22.5" x2="62.5" y2="86.5" />
          <line x1="174.5" y1="22.5" x2="174.5" y2="86.5" />
          {/* Center service line */}
          <line x1="62.5" y1="54.5" x2="174.5" y2="54.5" />
          {/* Center marks */}
          <line x1="18.5" y1="54.5" x2="22.5" y2="54.5" />
          <line x1="214.5" y1="54.5" x2="218.5" y2="54.5" />
        </g>
      </svg>
    );
  }

  if (sport === 'Voleybol') {
    return (
      <svg viewBox="0 0 180 90" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect x="0" y="0" width="180" height="90" fill={pitchBgColor || "#1e40af"} />
        <g stroke="rgba(255, 255, 255, 0.8)" strokeWidth="1" fill="none">
          <rect x="45" y="5" width="90" height="80" />
          {/* Center Line (net) */}
          <line x1="90" y1="5" x2="90" y2="85" strokeWidth="2" />
          
          {/* 3m lines */}
          <line x1="75" y1="5" x2="75" y2="85" strokeDasharray="3,3" />
          <line x1="105" y1="5" x2="105" y2="85" strokeDasharray="3,3" />
        </g>
      </svg>
    );
  }

  if (sport === 'Hentbol') {
    return (
      <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect x="0" y="0" width="400" height="200" fill={pitchBgColor || "#3730a3"} />
        <g stroke="rgba(255, 255, 255, 0.6)" strokeWidth="2" fill="none">
          <rect x="10" y="10" width="380" height="180" />
          <line x1="200" y1="10" x2="200" y2="190" />
          <circle cx="200" cy="100" r="10" />
          
          {/* Goal Areas (6m arc) */}
          <path d="M 10 45 A 60 60 0 0 1 70 100 A 60 60 0 0 1 10 155" />
          <path d="M 390 45 A 60 60 0 0 0 330 100 A 60 60 0 0 0 390 155" />
          
          {/* 9m lines */}
          <path d="M 10 15 A 90 90 0 0 1 100 100 A 90 90 0 0 1 10 185" strokeDasharray="5,5" />
          <path d="M 390 15 A 90 90 0 0 0 300 100 A 90 90 0 0 0 390 185" strokeDasharray="5,5" />
        </g>
      </svg>
    );
  }

  if (sport === 'Buz Hokeyi') {
    return (
      <svg viewBox="0 0 200 85" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect x="0" y="0" width="200" height="85" fill={pitchBgColor || "#f8fafc"} />
        {/* Ice Rink Board */}
        <g stroke="rgba(255, 255, 255, 0.8)" strokeWidth="1" fill="none">
          <rect x="5" y="5" width="190" height="75" rx="15" ry="15" stroke="#cbd5e1" />
          
          {/* Center Red Line */}
          <line x1="100" y1="5" x2="100" y2="80" stroke="#ef4444" strokeWidth="2" />
          {/* Blue Lines */}
          <line x1="70" y1="5" x2="70" y2="80" stroke="#3b82f6" strokeWidth="2" />
          <line x1="130" y1="5" x2="130" y2="80" stroke="#3b82f6" strokeWidth="2" />
          
          {/* Center Circle */}
          <circle cx="100" cy="42.5" r="15" stroke="#3b82f6" />
          <circle cx="100" cy="42.5" r="1" fill="#ef4444" stroke="none" />
          
          {/* Faceoff Spots */}
          <circle cx="35" cy="22.5" r="15" stroke="#ef4444" />
          <circle cx="35" cy="62.5" r="15" stroke="#ef4444" />
          <circle cx="165" cy="22.5" r="15" stroke="#ef4444" />
          <circle cx="165" cy="62.5" r="15" stroke="#ef4444" />
          
          {/* Goal lines */}
          <line x1="15" y1="10" x2="15" y2="75" stroke="#ef4444" />
          <line x1="185" y1="10" x2="185" y2="75" stroke="#ef4444" />
        </g>
      </svg>
    );
  }

  // Minimal grid for 'Boş' or other
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
      <rect x="0" y="0" width="100" height="100" fill={pitchBgColor || "#18181b"} />
      <g stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.2">
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={i} x1={i * 5} y1="0" x2={i * 5} y2="100" />
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 5} x2="100" y2={i * 5} />
        ))}
      </g>
    </svg>
  );
};


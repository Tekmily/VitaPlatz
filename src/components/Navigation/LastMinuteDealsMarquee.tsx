import React from 'react';
import { motion } from 'motion/react';
import { Flame, Clock, MapPin } from 'lucide-react';
import { DEMO_COURTS } from '@/types';

export const LastMinuteDealsMarquee: React.FC = () => {
  // Generate some fake deals from courts
  const deals = DEMO_COURTS.slice(0, 8).map((court, index) => ({
    id: `deal-${index}`,
    courtName: court.name,
    location: court.location,
    discount: [15, 20, 25, 30, 40, 50, 15, 20][index % 8],
    time: ['19:00 - 20:00', '20:00 - 21:00', '21:00 - 22:00', '22:00 - 23:00', '23:00 - 00:00', '18:00 - 19:00', '19:30 - 20:30', '20:30 - 21:30'][index % 8],
    price: court.price,
  }));

  return (
    <div className="w-full bg-lime-primary/5 py-1.5 overflow-hidden relative rounded-full" style={{ 
      maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
    }}>
      <motion.div 
        className="flex gap-4 whitespace-nowrap"
        animate={{ x: ["100%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
      >
        {deals.map((deal) => (
          <div key={deal.id} className="flex items-center gap-2 bg-background/80 border border-lime-primary/20 px-3 py-1.5 rounded-full shrink-0 cursor-pointer hover:bg-lime-primary/10 transition-colors">
            <Flame size={14} className="text-orange-500" />
            <span className="text-xs font-bold text-white">{deal.courtName}</span>
            <div className="flex items-center gap-1 text-white/50 border-l border-white/10 pl-2 ml-1">
              <MapPin size={10} />
              <span className="text-[10px]">{deal.location}</span>
            </div>
            <div className="flex items-center gap-1 text-white/50 border-l border-white/10 pl-2 ml-1">
              <Clock size={10} />
              <span className="text-[10px]">{deal.time}</span>
            </div>
            <span className="text-[10px] text-lime-primary font-bold bg-lime-primary/10 px-2 py-0.5 rounded-full ml-1">
              %{deal.discount} İndirim
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

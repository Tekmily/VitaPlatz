import React from 'react';
import { motion } from 'motion/react';
import { Flame, Clock, MapPin, Users } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';

export const LastMinuteDealsMarquee: React.FC = () => {
  const { setActiveCourtId, setCourtModalMode, courts } = useAppContext();
  const { setActiveTab } = useUIStore();
  
  // Generate some fake deals from courts
  const deals = courts.slice(0, 8).map((court, index) => ({
    id: `deal-${index}`,
    type: 'deal',
    courtId: court.id,
    courtName: court.name,
    location: court.location,
    discount: [15, 20, 25, 30, 40, 50, 15, 20][index % 8],
    time: ['19:00 - 20:00', '20:00 - 21:00', '21:00 - 22:00', '22:00 - 23:00', '23:00 - 00:00', '18:00 - 19:00', '19:30 - 20:30', '20:30 - 21:30'][index % 8],
    price: court.price,
  }));

  const missingSquads = courts.slice(8, 12).map((court, index) => ({
    id: `squad-${index}`,
    type: 'squad',
    courtId: court.id,
    courtName: court.name,
    location: court.location,
    needed: [1, 2, 3, 1][index % 4],
  }));

  const allItems = [...deals, ...missingSquads];

  const handleItemClick = (courtId: string, type: string) => {
    setActiveTab('courts'); // Courts tab is 'courts'
    setActiveCourtId(courtId);
    setCourtModalMode(type === 'deal' ? 'booking' : 'details');
  };

  return (
    <div className="w-full bg-orange-500/10 dark:bg-orange-950/30 h-full flex items-center relative rounded-full overflow-hidden" style={{ 
      maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
    }}>
      <motion.div 
        className="flex gap-6 whitespace-nowrap px-4"
        animate={{ x: ["100%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 90, ease: "linear" }}
      >
        {allItems.map((item) => (
          <div 
            key={item.id} 
            className="flex items-center gap-1 group/item"
          >
            <div 
              onClick={() => handleItemClick(item.courtId, (item as any).type)}
              className="flex items-center gap-1 cursor-pointer transition-colors"
            >
              {(item as any).type === 'deal' ? (
                <>
                  <Flame size={12} className="text-orange-500" />
                  <span className="text-xs font-bold text-text-primary hover:text-orange-500">
                    {item.courtName} - {item.location} | {(item as any).time} | %{(item as any).discount} İndirim
                  </span>
                </>
              ) : (
                <>
                  <Users size={12} className="text-blue-500" />
                  <span className="text-xs font-bold text-text-primary hover:text-blue-500">
                     {item.courtName} | {(item as any).needed} Oyuncu Eksik
                  </span>
                </>
              )}
            </div>
            
            {/* Menu dropdown */}
            <div className="relative">
              <button className="text-text-primary/50 hover:text-text-primary px-2">...</button>
              <div className="absolute hidden group-hover/item:flex flex-col bg-bg-sidebar border border-border-card rounded-md p-1 shadow-xl z-50">
                 <button onClick={() => { setCourtModalMode('details'); setActiveCourtId(item.courtId); setActiveTab('courts'); }} className="text-[10px] text-left hover:text-orange-400 px-2 py-1">Düzenle</button>
                 <button onClick={() => console.log('Sil')} className="text-[10px] text-left hover:text-red-400 px-2 py-1">Sil</button>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

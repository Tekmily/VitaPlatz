import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Star, Calendar, Clock, ChevronRight } from 'lucide-react';
import { DEMO_COURTS } from '@/types';
import { Card, Button } from './UI';
import { formatCurrency } from '@/lib/utils';
import { CourtDetailsModal } from './CourtDetailsModal';
import { useAppContext } from '@/context/AppContext';

export const Courts: React.FC = () => {
  const { showToast, t, setActiveCourtId } = useAppContext();

  return (
    <div className="max-w-4xl mx-auto py-4 px-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl tracking-wider uppercase">{t('courts')}</h2>
        <Button variant="ghost" size="sm" className="text-lime-primary" onClick={() => showToast('Harita görünümü yakında!')}>View Map</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DEMO_COURTS.map(court => (
          <CourtCard key={court.id} court={court} onBook={() => setActiveCourtId(court.id)} />
        ))}
      </div>
    </div>
  );
};

const CourtCard: React.FC<{ court: any; onBook: () => void }> = ({ court, onBook }) => {
  const { showToast } = useAppContext();
  return (
    <Card className="group cursor-pointer">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={court.image} 
          alt={court.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 glass px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
          <Star size={10} className="text-yellow-400 fill-yellow-400" />
          {court.rating}
        </div>
        <div className="absolute bottom-3 right-3 glass px-2 py-1 rounded text-[10px] font-bold">
          {court.occupancy}% Full
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg">{court.name}</h3>
            <div className="flex items-center gap-1 text-text-primary/40 text-xs">
              <MapPin size={12} />
              {court.location}
            </div>
          </div>
          <div className="text-right">
            <span className="text-lime-primary font-display text-xl">{formatCurrency(court.price, court.currency)}</span>
            <div className="text-[10px] text-text-primary/40 uppercase tracking-widest">per hour</div>
          </div>
        </div>
        
        <div className="flex gap-2 mt-4">
          <Button className="flex-1" size="sm" onClick={onBook}>Book Now</Button>
          <Button variant="secondary" size="icon" className="shrink-0" onClick={() => showToast('Saha detayları')}>
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>
    </Card>
  );
};

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Users, MessageSquare, Trophy } from 'lucide-react';
import { Button } from '../ui/UI';
import { RecommendedTeammates } from './RecommendedTeammates';

export const FanHubs: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const hubs = [
    { name: 'NeonPitch Fanları', members: '12.4K', active: true },
    { name: 'Basketbol Tutkunları', members: '8.2K', active: false },
    { name: 'Tenis Severler', members: '3.1K', active: false },
    { name: 'Voleybol Ateşi', members: '5.6K', active: false },
  ];

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-display tracking-wide">Fan Hubları</h2>
      <div 
        className="grid gap-4"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)'
        }}
      >
        {hubs.map((hub, idx) => (
          <motion.div 
            key={idx} 
            className="central-card !p-5 flex items-center justify-between"
            initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, type: "spring", bounce: 0.2 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lime-primary/10 rounded-2xl flex items-center justify-center text-lime-primary">
                <Users size={24} />
              </div>
              <div>
                <h3 className="font-bold">{hub.name}</h3>
                <p className="text-xs text-text-primary/40">{hub.members} Üye</p>
              </div>
            </div>
            <Button variant={hub.active ? 'primary' : 'outline'} size="sm">
              {hub.active ? 'Katıldın' : 'Katıl'}
            </Button>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-8">
        <h2 className="text-xl font-display tracking-wide mb-4">Senin İçin Önerilen Takım Arkadaşları</h2>
        <RecommendedTeammates />
      </div>
    </div>
  );
};

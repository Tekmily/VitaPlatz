import React from 'react';
import { Brain, UserPlus, Sparkles, Zap, Shield } from 'lucide-react';
import { Button, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';

export const RecommendedClubmates: React.FC = () => {
  const teammates = [
    { 
      id: '1',
      name: 'Ahmet Yılmaz', 
      role: 'Savunma', 
      match: '98%', 
      isPerfectDuo: true,
      reason: 'Senin Hızın + Onun Defansı',
      avatar: 'https://i.pravatar.cc/150?u=ahmet'
    },
    { 
      id: '2',
      name: 'Mehmet Kaya', 
      role: 'Orta Saha', 
      match: '92%',
      isPerfectDuo: false,
      avatar: 'https://i.pravatar.cc/150?u=mehmet'
    },
  ];

  return (
    <div className="space-y-4">
      {teammates.map(t => (
        <div key={t.id} className={cn(
          "central-card !p-5 relative overflow-hidden group transition-all hover:scale-[1.02]",
          t.isPerfectDuo && "border-lime-primary/30 bg-lime-primary/5"
        )}>
          {t.isPerfectDuo && (
            <div className="absolute top-0 right-0">
              <div className="bg-lime-primary text-black text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl shadow-lg flex items-center gap-1">
                <Sparkles size={10} /> Mükemmel İkili
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative transform -translate-y-[30%] z-[100]">
                <Avatar src={t.avatar} size="lg" className={t.isPerfectDuo ? "ring-2 ring-lime-primary" : ""} />
                {t.isPerfectDuo && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-lime-primary rounded-full flex items-center justify-center border-2 border-bg-card">
                    <Brain size={10} className="text-black" />
                  </div>
                )}
              </div>
              <div>
                <div className="font-bold text-base">{t.name}</div>
                <div className="text-[10px] text-text-primary/40 font-black uppercase tracking-widest">{t.role}</div>
                {t.isPerfectDuo && (
                  <div className="mt-1 flex items-center gap-1.5 text-[9px] font-bold text-lime-primary bg-lime-primary/10 px-2 py-0.5 rounded-full w-fit">
                    <Zap size={10} /> {t.reason}
                  </div>
                )}
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-xl font-display font-black text-lime-primary">{t.match}</div>
              <div className="text-[8px] text-text-primary/40 font-black uppercase tracking-widest">Uyum Skoru</div>
              <Button variant="primary" size="sm" className="mt-2 h-8 px-4 text-[10px] font-black uppercase tracking-widest">
                DAVET ET
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

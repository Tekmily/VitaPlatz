import React from 'react';
import { Activity, RefreshCcw, Zap, Flame, Clock } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '../ui/UI';

interface ProfileHealthProps {
  user: any;
}

export const ProfileHealth: React.FC<ProfileHealthProps> = ({ user }) => {
  const { syncHealthData } = useAppContext();

  return (
    <div className="pb-20 space-y-6">
      <div className="logo-style-card flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-lime-primary/10 rounded-2xl flex items-center justify-center text-lime-primary">
            <Activity size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg">Giyilebilir Teknoloji</h3>
            <p className="text-xs text-text-primary/40">Apple Health, Google Fit veya Garmin ile senkronize et</p>
          </div>
        </div>
        <Button 
          variant="primary" 
          className="gap-2"
          onClick={() => syncHealthData?.()}
        >
          <RefreshCcw size={16} /> Şimdi Senkronize Et
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="logo-style-card p-6 flex flex-col items-center text-center">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 mb-3">
            <Zap size={20} />
          </div>
          <div className="text-2xl font-black">{user.healthData?.steps || 0}</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Adım</div>
        </div>
        <div className="logo-style-card p-6 flex flex-col items-center text-center">
          <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500 mb-3">
            <Flame size={20} />
          </div>
          <div className="text-2xl font-black">{user.healthData?.calories || 0}</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Kalori</div>
        </div>
        <div className="logo-style-card p-6 flex flex-col items-center text-center">
          <div className="w-10 h-10 bg-lime-primary/10 rounded-xl flex items-center justify-center text-lime-primary mb-3">
            <Clock size={20} />
          </div>
          <div className="text-2xl font-black">{user.healthData?.activeMinutes || 0}</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Aktif Dakika</div>
        </div>
      </div>

      {user.healthData?.lastSync && (
        <p className="text-center text-[10px] text-text-primary/40 italic">
          Son senkronizasyon: {new Date(user.healthData.lastSync).toLocaleString()}
        </p>
      )}
    </div>
  );
};

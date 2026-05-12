import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, MapPin, Calendar, Users, DollarSign } from 'lucide-react';
import { Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateTournamentOverlay: React.FC<Props> = ({ isOpen, onClose }) => {
  const { accentColor, t } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    sport: '',
    location: '',
    startDate: '',
    maxParticipants: '',
    reward: '',
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-bg-card border border-white/10 p-6 rounded-2xl w-full max-w-lg shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-display font-bold flex items-center gap-2">
              <Trophy style={{ color: accentColor }} /> Turnuva Oluştur
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full"><X size={20} /></button>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-text-primary/40">Turnuva Adı</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-accent-primary outline-none" required />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-text-primary/40">Spor Branşı</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-accent-primary outline-none" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-text-primary/40">Tarih</label>
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-accent-primary outline-none" required />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-text-primary/40">Konum</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-accent-primary outline-none" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-text-primary/40">Max Katılımcı</label>
                <input type="number" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-accent-primary outline-none" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-text-primary/40">Ödül Havuzu</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-accent-primary outline-none" />
              </div>
            </div>

            <Button className="w-full py-4 mt-4 font-bold text-black" style={{ backgroundColor: accentColor }}>
              Turnuvayı Yarat
            </Button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

import React from 'react';
import { X, Zap } from 'lucide-react';
import { Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';

interface HighlightCreationModalProps {
  onClose: () => void;
}

export const HighlightCreationModal: React.FC<HighlightCreationModalProps> = ({ onClose }) => {
  const { showToast } = useAppContext();
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-bg-primary border border-white/10 rounded-2xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Zap size={20} className="text-lime-primary" />
            Öne Çıkanlar Oluştur
          </h3>
          <button onClick={onClose}><X size={20} /></button>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-text-primary/60">
            Maçtaki önemli anları seçerek kısa bir öne çıkanlar videosu oluşturun.
          </p>
          <div className="space-y-2">
            <label className="text-xs text-white/60 block">Anları Seçin</label>
            <div className="flex flex-wrap gap-2">
              {['Goller', 'Asistler', 'Kurtarışlar', 'Sarı Kartlar'].map(moment => (
                <button key={moment} className="px-3 py-1.5 bg-text-primary/5 rounded-lg text-xs font-bold hover:bg-lime-primary/20 transition-colors">
                  {moment}
                </button>
              ))}
            </div>
          </div>
          <Button 
            className="w-full mt-4" 
            onClick={() => {
              showToast('Video oluşturuluyor...');
              onClose();
            }}
          >
            Video Oluştur
          </Button>
        </div>
      </div>
    </div>
  );
};

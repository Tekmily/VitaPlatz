import React from 'react';
import { X, Zap, Brain, Music, Sparkles } from 'lucide-react';
import { Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

interface HighlightCreationModalProps {
  onClose: () => void;
}

export const HighlightCreationModal: React.FC<HighlightCreationModalProps> = ({ onClose }) => {
  const { showToast } = useAppContext();
  const [mode, setMode] = React.useState<'manual' | 'ai'>('ai');
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  
  const handleCreate = () => {
    setIsProcessing(true);
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => {
          showToast(mode === 'ai' ? 'AI Özetiniz hazır! Reels olarak paylaşıldı.' : 'Video oluşturuldu!');
          onClose();
        }, 500);
      }
      setProgress(p);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-bg-primary border border-white/10 rounded-[2.5rem] p-8 w-full max-w-md shadow-2xl relative overflow-hidden">
        {isProcessing && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md z-20 flex flex-col items-center justify-center p-8 text-center space-y-6">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-lime-primary/20 rounded-full animate-spin border-t-lime-primary" />
              <Brain size={32} className="absolute inset-0 m-auto text-lime-primary animate-pulse" />
            </div>
            <div>
              <h4 className="text-xl font-black italic uppercase tracking-tight">AI Analiz Ediyor</h4>
              <p className="text-xs text-text-primary/40 uppercase tracking-widest font-bold mt-1">En iyi anlar seçiliyor ve müzik ekleniyor...</p>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="h-full bg-lime-primary transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-[10px] font-black text-lime-primary uppercase tracking-widest">%{Math.floor(progress)} Tamamlandı</span>
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black italic uppercase tracking-tight flex items-center gap-2">
            <Zap size={24} className="text-lime-primary" />
            Öne Çıkanlar
          </h3>
          <button onClick={onClose} className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/5">
            <button 
              onClick={() => setMode('ai')}
              className={cn(
                "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2",
                mode === 'ai' ? "bg-lime-primary text-black shadow-lg" : "text-white/40 hover:bg-white/5"
              )}
            >
              <Brain size={14} /> AI Özet
            </button>
            <button 
              onClick={() => setMode('manual')}
              className={cn(
                "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2",
                mode === 'manual' ? "bg-lime-primary text-black shadow-lg" : "text-white/40 hover:bg-white/5"
              )}
            >
              <Sparkles size={14} /> Manuel
            </button>
          </div>

          <div className="space-y-4">
            {mode === 'ai' ? (
              <div className="logo-style-card !p-5 space-y-4 bg-lime-primary/5 border-lime-primary/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-lime-primary/20 rounded-xl flex items-center justify-center text-lime-primary">
                    <Music size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-lime-primary uppercase tracking-widest">Akıllı Seçim</div>
                    <div className="text-sm font-bold">Otomatik Müzik & Kurgu</div>
                  </div>
                </div>
                <p className="text-[11px] text-text-primary/60 leading-relaxed">
                  AI Scout, maçtaki golleri, asistleri ve kritik kurtarışları otomatik olarak tespit eder, en iyi 30 saniyeyi seçer ve ritme uygun müzik ekler.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-text-primary/60">
                  Maçtaki önemli anları seçerek kısa bir öne çıkanlar videosu oluşturun.
                </p>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest block px-1">Anları Seçin</label>
                  <div className="flex flex-wrap gap-2">
                    {['Goller', 'Asistler', 'Kurtarışlar', 'Sarı Kartlar', 'Fauller'].map(moment => (
                      <button key={moment} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-lime-primary/20 hover:border-lime-primary/50 transition-all">
                        {moment}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Button 
            className="w-full py-5 text-sm font-black uppercase tracking-widest rounded-2xl shadow-xl" 
            onClick={handleCreate}
          >
            {mode === 'ai' ? 'AI ÖZET OLUŞTUR' : 'VİDEO OLUŞTUR'}
          </Button>
        </div>
      </div>
    </div>
  );
};

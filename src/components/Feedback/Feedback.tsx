import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Send, MessageSquare, Lightbulb, Bug } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Textarea, Input, Select } from '../ui/UI';

export const Feedback: React.FC = () => {
  const { setActiveOverlay, showToast, accentColor, t } = useAppContext();
  const [type, setType] = useState<'feedback' | 'feature' | 'bug'>('feedback');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      showToast(t('feedback_submitted') || 'Geri bildiriminiz için teşekkürler!');
      setActiveOverlay('none');
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="modal-content max-w-md w-full sm:rounded-[2.5rem] rounded-t-[2.5rem]"
      >
        <div className="p-6 border-b border-text-primary/10 flex items-center justify-between sticky top-0 bg-bg-primary/80 backdrop-blur-md z-10">
          <h2 className="text-xl font-display tracking-wide flex items-center gap-2">
            <MessageSquare size={24} style={{ color: accentColor }} />
            Geri Bildirim & İstek
          </h2>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-10 h-10 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setType('feedback')}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${type === 'feedback' ? 'bg-text-primary/10 border-transparent' : 'border-text-primary/10 hover:bg-text-primary/5'}`}
                style={type === 'feedback' ? { borderColor: accentColor } : {}}
              >
                <MessageSquare size={20} style={type === 'feedback' ? { color: accentColor } : {}} />
                <span className="text-xs font-bold">Deneyim</span>
              </button>
              <button
                type="button"
                onClick={() => setType('feature')}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${type === 'feature' ? 'bg-text-primary/10 border-transparent' : 'border-text-primary/10 hover:bg-text-primary/5'}`}
                style={type === 'feature' ? { borderColor: accentColor } : {}}
              >
                <Lightbulb size={20} style={type === 'feature' ? { color: accentColor } : {}} />
                <span className="text-xs font-bold">Geliştirme</span>
              </button>
              <button
                type="button"
                onClick={() => setType('bug')}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${type === 'bug' ? 'bg-text-primary/10 border-transparent' : 'border-text-primary/10 hover:bg-text-primary/5'}`}
                style={type === 'bug' ? { borderColor: accentColor } : {}}
              >
                <Bug size={20} style={type === 'bug' ? { color: accentColor } : {}} />
                <span className="text-xs font-bold">Hata Bildir</span>
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-text-primary/80">Mesajınız</label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  type === 'feedback' ? "Uygulama deneyiminiz hakkında ne düşünüyorsunuz?" :
                  type === 'feature' ? "Hangi yeni özellikleri görmek istersiniz?" :
                  "Karşılaştığınız hatayı detaylıca açıklar mısınız?"
                }
                className="min-h-[120px] resize-none"
                required
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full flex items-center justify-center gap-2"
            disabled={!message.trim() || isSubmitting}
            style={{ backgroundColor: accentColor, color: '#fff' }}
          >
            {isSubmitting ? (
              <span className="animate-pulse">Gönderiliyor...</span>
            ) : (
              <>
                <Send size={18} />
                Gönder
              </>
            )}
          </Button>
        </form>
      </motion.div>
    </motion.div>
  );
};

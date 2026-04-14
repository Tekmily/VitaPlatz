import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MessageSquare, Star, ThumbsUp, ThumbsDown, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Textarea, Input } from '../ui/UI';
import { cn } from '@/lib/utils';

export const Feedback: React.FC = () => {
  const { setActiveOverlay, showToast, accentColor } = useAppContext();
  const [type, setType] = useState<'bug' | 'suggestion' | 'complaint' | 'praise'>('suggestion');
  const [rating, setRating] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      showToast('Lütfen bir mesaj yazın');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    
    setTimeout(() => {
      setActiveOverlay('none');
    }, 2000);
  };

  const types = [
    { id: 'suggestion', label: 'Öneri', icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 'bug', label: 'Hata Bildir', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10' },
    { id: 'complaint', label: 'Şikayet', icon: ThumbsDown, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { id: 'praise', label: 'Teşekkür', icon: ThumbsUp, color: 'text-green-500', bg: 'bg-green-500/10' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="w-full max-w-lg bg-bg-secondary cut-corner-lg border border-white/10 shadow-2xl overflow-hidden relative"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-lime-primary/10 flex items-center justify-center text-lime-primary">
              <MessageSquare size={20} />
            </div>
            <div>
              <h2 className="text-xl font-display font-black italic uppercase tracking-widest leading-none">Geri Bildirim</h2>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Uygulamayı geliştirmemize yardımcı olun</p>
            </div>
          </div>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                {/* Type Selection */}
                <div className="grid grid-cols-2 gap-3">
                  {types.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setType(t.id as any)}
                      className={cn(
                        "p-4 rounded-xl border transition-all flex flex-col items-center gap-2 text-center group",
                        type === t.id 
                          ? "bg-white/5 border-white/20 shadow-lg" 
                          : "bg-transparent border-white/5 hover:border-white/10"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110",
                        t.bg, t.color
                      )}>
                        <t.icon size={20} />
                      </div>
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest",
                        type === t.id ? "text-white" : "text-white/40"
                      )}>
                        {t.label}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Rating */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Deneyiminizi Puanlayın</label>
                  <div className="flex justify-between gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="flex-1 py-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all flex items-center justify-center group"
                      >
                        <Star 
                          size={24} 
                          className={cn(
                            "transition-all",
                            rating >= star ? "text-yellow-400 fill-yellow-400 scale-110" : "text-white/20 group-hover:text-white/40"
                          )} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Mesajınız</label>
                  <Textarea
                    placeholder="Düşüncelerinizi buraya yazın..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[120px] bg-white/5 border-white/10 focus:border-lime-primary/50"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full h-14 font-black uppercase italic tracking-widest text-lg shadow-xl shadow-lime-primary/20"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                      GÖNDERİLİYOR...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send size={20} />
                      GÖNDER
                    </div>
                  )}
                </Button>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-2xl font-display font-black italic uppercase tracking-widest">Teşekkürler!</h3>
                <p className="text-white/60 max-w-xs mx-auto">Geri bildiriminiz başarıyla alındı. Uygulamayı geliştirmemize yardımcı olduğunuz için teşekkür ederiz.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-lime-primary/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-lime-primary/5 blur-[100px] rounded-full pointer-events-none" />
      </motion.div>
    </motion.div>
  );
};

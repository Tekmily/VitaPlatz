import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Send, ShieldCheck } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Textarea } from '../ui/UI';
import { cn } from '@/lib/utils';
import { STRUCTURED_TAGS } from '@/constants';

interface ReviewModalProps {
  targetUserId: string;
  targetUserName: string;
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ targetUserId, targetUserName, onClose }) => {
  const { addUserReview, accentColor, currentUser } = useAppContext();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async () => {
    if (rating === 0) return;
    setIsSubmitting(true);
    
    addUserReview({
      reviewerId: currentUser.id,
      targetUserId,
      rating,
      comment,
      tags: selectedTags
    });

    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm overflow-x-hidden overflow-y-auto px-4 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 -z-10"
        onClick={onClose}
      />
      <div className="flex-1 min-h-[2rem]" />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="w-full max-w-md bg-bg-sidebar border border-white/10 rounded-3xl shadow-2xl overflow-hidden relative z-10 shrink-0"
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent" style={{ '--accent-color': accentColor } as any}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black uppercase tracking-widest italic">{targetUserName}</h2>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Kullanıcıyı Değerlendir</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Rating */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Puan Ver</label>
            <div className="flex justify-between gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={cn(
                    "flex-1 py-3 rounded-xl border transition-all flex items-center justify-center group",
                    rating >= star ? "bg-white/5 border-white/20" : "bg-transparent border-white/5 hover:border-white/10"
                  )}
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

          {/* Tags */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Öne Çıkan Özellikler</label>
            <div className="flex flex-wrap gap-2">
              {STRUCTURED_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all",
                    selectedTags.includes(tag) 
                      ? "text-black" 
                      : "bg-white/5 border-white/5 text-white/40 hover:border-white/20"
                  )}
                  style={selectedTags.includes(tag) ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Yorumunuz (Opsiyonel)</label>
            <Textarea
              placeholder="Deneyiminizi paylaşın..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="min-h-[100px] bg-white/5 border-white/10 focus:border-accent/50"
              style={{ '--accent-color': accentColor } as any}
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={rating === 0 || isSubmitting}
            className="w-full h-12 font-black uppercase italic tracking-widest"
            style={{ backgroundColor: accentColor, color: 'black' }}
          >
            {isSubmitting ? 'GÖNDERİLİYOR...' : (
              <div className="flex items-center gap-2">
                <Send size={18} />
                DEĞERLENDİRMEYİ GÖNDER
              </div>
            )}
          </Button>
        </div>
      </motion.div>
      <div className="flex-1 min-h-[2rem]" />
    </div>
  );
};

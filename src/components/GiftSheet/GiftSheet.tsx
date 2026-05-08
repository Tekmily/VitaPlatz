import React from 'react';
import { motion } from 'motion/react';
import { X, Gift as GiftIcon, Zap, Star, Crown, Heart } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Button } from '../ui/UI';

const GIFTS = [
  { id: 'g1', name: 'Rose', icon: '🌹', price: 10, xp: 5 },
  { id: 'g2', name: 'Energy', icon: <Zap size={24} className="text-yellow-400" />, price: 50, xp: 25 },
  { id: 'g3', name: 'Star', icon: <Star size={24} className="text-blue-400" />, price: 100, xp: 50 },
  { id: 'g4', name: 'Heart', icon: <Heart size={24} className="text-red-500" />, price: 500, xp: 250 },
  { id: 'g5', name: 'Crown', icon: <Crown size={24} className="text-yellow-500" />, price: 1000, xp: 500 },
  { id: 'g6', name: 'Trophy', icon: '🏆', price: 5000, xp: 2500 },
];

export const GiftSheet: React.FC = () => {
  const { setActiveSheet, currentUser, addXp, showToast, deductVtCoin, t, accentColor } = useAppContext();

  const handleSendGift = async (gift: any) => {
    const success = await deductVtCoin(gift.price, `Hediye Gönderimi: ${gift.name}`, 'withdrawal');
    if (success) {
      addXp(gift.xp);
      setActiveSheet('none');
      showToast(`${gift.name} ${t('gift_sent_success')}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="modal-content max-w-md sm:rounded-[2.5rem] rounded-t-[2.5rem]"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-12 h-1.5 bg-text-primary/20 rounded-full" />
        </div>

        <div className="p-4 sm:p-6 border-b border-text-primary/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GiftIcon size={20} className="text-lime-primary" />
            <h2 className="text-xl font-bold">{t('send_gift')}</h2>
          </div>
          <button 
            onClick={() => setActiveSheet('none')}
            className="w-8 h-8 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto no-scrollbar">
          <div className="flex justify-between items-center mb-6 bg-text-primary/5 rounded-2xl p-4 border border-text-primary/10">
            <span className="text-text-primary/60">{t('your_balance')}</span>
            <span className="font-bold text-lime-primary text-xl">{currentUser.VtCoinBalance} VtC</span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {GIFTS.map(gift => (
              <button
                key={gift.id}
                onClick={() => handleSendGift(gift)}
                className="bg-text-primary/5 border border-text-primary/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-text-primary/10 hover:border-lime-primary/50 transition-all group"
              >
                <div className="text-3xl group-hover:scale-110 transition-transform">
                  {gift.icon}
                </div>
                <div className="text-xs font-bold">{gift.name}</div>
                <div className="text-[10px] text-lime-primary">{gift.price} VtC</div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, X } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '../ui/UI';

export const InsufficientBalanceModal: React.FC = () => {
  const { 
    showInsufficientBalancePrompt, 
    setShowInsufficientBalancePrompt, 
    setActiveTab,
    setActiveOverlay,
    setActiveSheet,
    setActiveCourtId,
    setActiveClubId,
    accentColor,
    t
  } = useAppContext();

  if (!showInsufficientBalancePrompt) return null;

  const handleYes = () => {
    setShowInsufficientBalancePrompt(false);
    // Close other overlays/sheets
    setActiveOverlay('none');
    setActiveSheet('none');
    setActiveCourtId(null);
    setActiveClubId(null);
    // Go to payment tab
    setActiveTab(9);
  };

  const handleNo = () => {
    setShowInsufficientBalancePrompt(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="modal-content sm:rounded-[2.5rem] rounded-[2.5rem] w-full max-w-sm p-6 text-center"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        <div className="w-16 h-16 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle size={32} />
        </div>
        
        <h3 className="text-xl font-bold mb-2">{t('insufficient_balance')}</h3>
        <p className="text-text-primary/60 mb-6">
          {t('insufficient_balance_desc')}
        </p>

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 py-3" onClick={handleNo}>
            {t('no')}
          </Button>
          <Button className="flex-1 py-3" onClick={handleYes}>
            {t('yes')}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

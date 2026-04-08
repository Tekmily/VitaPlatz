import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '@/context/AppContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useAppContext();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] pointer-events-none"
        >
          <div className="bg-lime-primary text-black font-bold px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 whitespace-nowrap">
            {toastMessage}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

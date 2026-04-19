import React from 'react';
import { motion } from 'motion/react';
import { useAppContext } from '@/context/AppContext';

export const LoadingScreen: React.FC = () => {
  const { accentColor } = useAppContext();

  return (
    <div className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute w-[500px] h-[500px] blur-[120px] opacity-20 animate-pulse"
        style={{ backgroundColor: accentColor }}
      />
      
      <div className="relative flex flex-col items-center">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <div 
                className="w-16 h-16 cut-corner flex items-center justify-center"
                style={{ backgroundColor: accentColor }}
              >
                <span className="text-black font-black text-3xl italic">V</span>
              </div>
              <div 
                className="absolute inset-0 blur-xl opacity-50"
                style={{ backgroundColor: accentColor }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter text-white italic leading-none">PLATZ</span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase">Sports Network</span>
            </div>
          </div>
        </motion.div>

        {/* Loading Bar */}
        <div className="w-48 h-1 bg-white/10 overflow-hidden relative cut-corner-sm">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute inset-0 w-full h-full"
            style={{ backgroundColor: accentColor }}
          />
        </div>

        {/* Status Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-[10px] font-bold text-white/20 uppercase tracking-[0.4em] animate-pulse"
        >
          Sistem Hazırlanıyor
        </motion.p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <div className="w-12 h-[2px] bg-white/10" />
          <div className="w-8 h-[2px] bg-white/5" />
        </div>
        <div className="text-[8px] font-mono text-white/10 uppercase tracking-widest">
          v2.4.0-stable // performance_optimized
        </div>
      </div>
    </div>
  );
};

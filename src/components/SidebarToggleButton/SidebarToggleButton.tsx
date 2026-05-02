import React from 'react';
import { motion } from 'motion/react';
import { Menu } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { useSettings } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export const SidebarToggleButton: React.FC = () => {
  const { isSidebarCollapsed, setSidebarCollapsed } = useUIStore();
  const { accentColor } = useSettings();

  if (!isSidebarCollapsed) return null;

  return (
    <motion.button 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      whileHover={{ x: 4, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setSidebarCollapsed(false)}
      className="fixed left-0 top-1/2 -translate-y-1/2 z-[100] flex items-center gap-2 pl-3 pr-4 py-5 bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:text-white transition-all duration-500 group shadow-2xl"
      style={{
        borderRadius: '0 1rem 1rem 0',
        borderLeft: 'none'
      }}
    >
      <div 
        className="w-1 h-6 rounded-full transition-all duration-300 group-hover:h-10" 
        style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}` }} 
      />
      <Menu size={20} className="transition-transform duration-500 group-hover:rotate-180" />
      <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Menü
      </span>
    </motion.button>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { Menu } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export const SidebarToggleButton: React.FC = () => {
  const { isSidebarCollapsed, setIsSidebarCollapsed, accentColor } = useAppContext();

  if (!isSidebarCollapsed) return null;

  return (
    <motion.button 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      whileHover={{ x: 4, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setIsSidebarCollapsed(false)}
      className="fixed left-0 top-1/2 -translate-y-1/2 z-[100] flex items-center gap-2 pl-3 pr-4 py-6 bg-white/5 backdrop-blur-2xl border-y border-r border-white/10 text-white/40 hover:text-white transition-all duration-500 group shadow-[20px_0_50px_rgba(0,0,0,0.3)]"
      style={{
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 85% 100%, 0% 100%)'
      }}
    >
      <div 
        className="w-1 h-8 rounded-full transition-all duration-500 group-hover:h-12" 
        style={{ backgroundColor: accentColor }} 
      />
      <Menu size={20} className="transition-transform duration-500 group-hover:rotate-180" />
      <span className="text-[10px] font-black uppercase tracking-[0.2em] vertical-text opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        Menü
      </span>
    </motion.button>
  );
};

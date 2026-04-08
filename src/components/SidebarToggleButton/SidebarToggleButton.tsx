import React from 'react';
import { Menu } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export const SidebarToggleButton: React.FC = () => {
  const { isSidebarCollapsed, setIsSidebarCollapsed } = useAppContext();

  if (!isSidebarCollapsed) return null;

  return (
    <button 
      onClick={() => setIsSidebarCollapsed(false)}
      className="fixed left-0 top-1/2 -translate-y-1/2 z-50 w-4 h-20 flex items-center justify-center bg-bg-primary/40 backdrop-blur-md border-y border-r border-white/10 text-text-primary/40 rounded-r-lg hover:w-6 hover:bg-bg-primary/80 hover:text-text-primary transition-all duration-300 group shadow-2xl"
    >
      <Menu size={14} />
    </button>
  );
};

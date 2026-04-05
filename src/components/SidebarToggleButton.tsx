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
      className="fixed left-0 top-1/2 -translate-y-1/2 z-50 w-5 h-16 flex items-center justify-center bg-bg-primary/90 backdrop-blur-sm border-y border-r border-white/10 text-text-primary/50 rounded-r-md hover:text-text-primary transition-all"
    >
      <Menu size={16} />
    </button>
  );
};

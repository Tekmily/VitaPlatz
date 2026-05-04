import React from 'react';
import { Sidebar, Topbar, BottomNav } from '@/components/Navigation/Navigation';
import { useUIStore } from '@/store/useUIStore';
import { Toast } from '@/components/Toast/Toast';
import { MessageWindow } from '@/components/MessageWindow/MessageWindow';
import { PermissionPrompt } from '@/components/Permissions/PermissionPrompt';
import { LiveBroadcastNotification } from '@/components/Notifications/LiveBroadcastNotification';
import { AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface MainLayoutProps {
  children: React.ReactNode;
}

/**
 * MainLayout: Uygulamanın genel iskeleti.
 * Navigasyon bileşenlerini ve global overlay'leri yönetir.
 */
export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { isSidebarCollapsed, activeTab } = useUIStore();
  const isFullScreen = activeTab === 'reels' || activeTab === 'live';

  return (
    <div className="flex bg-bg-primary text-text-primary font-sans selection:bg-lime-primary selection:text-black overflow-hidden h-[100dvh]">
      {!isFullScreen && <Sidebar />}
      
      <main 
        className={cn(
          "flex-1 relative flex flex-col min-w-0 h-full overflow-hidden transition-all duration-300",
          isFullScreen ? "ml-0" : (isSidebarCollapsed ? "md:ml-20" : "md:ml-64")
        )}
      >
        {!isFullScreen && <Topbar />}
        
        <div className={cn(
          "flex-1 relative overflow-hidden w-full h-full flex flex-col",
          isFullScreen ? "pt-0 pb-0" : "pt-24 pb-20 md:pb-0"
        )}>
          {children}
        </div>
      </main>

      {!isFullScreen && <BottomNav />}
      
      {/* Global Notifications & Tools */}
      <Toast />
      <LiveBroadcastNotification />
      <PermissionPrompt />
    </div>
  );
};

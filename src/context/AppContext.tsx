// © Yusuf Tekmil - All Rights Reserved
/**
 * PURPOSE:
 * Uygulamanın global durum (state) yönetimini sağlayan ana Context dosyasıdır.
 * Artik daha küçük, yönetilebilir parçalara (AUTH, UI, DATA, SOCIAL, SETTINGS) bölünmüştür.
 * 
 * NOTE:
 * Bu dosya backwards compatibility için mevcuttur. Yeni geliştirmelerde ilgili alt Context'lerin
 * kullanılması (useAuth, useUI, useData vb.) önerilir.
 */
import React from 'react';
import { useAuth } from './AuthContext';
import { useSettings } from './SettingsContext';
import { useUI } from './UIContext';
import { useData } from './DataContext';
import { useSocial } from './SocialContext';
import { AppProviders } from './Providers';

// Export providers for main entry
export { AppProviders };

// Re-export specific hooks and types
export { useAuth } from './AuthContext';
export { useSettings } from './SettingsContext';
export { useUI, type OverlayType } from './UIContext';
export { useData } from './DataContext';
export { useSocial } from './SocialContext';

// Legacy hook for compatibility
export const useAppContext = () => {
  const auth = useAuth();
  const settings = useSettings();
  const ui = useUI();
  const data = useData();
  const social = useSocial();

  // Combine everything into one giant object to maintain compatibility
  return {
    ...auth,
    ...settings,
    ...ui,
    ...data,
    ...social
  };
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <AppProviders>{children}</AppProviders>;
};

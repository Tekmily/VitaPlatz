// © Yusuf Tekmil - All Rights Reserved
import React, { createContext, useContext, useState, useEffect } from 'react';
import { SettingsState, LanguageCode } from '@/types';

interface SettingsContextType {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  t: (key: string) => string;
}

const DEFAULT_SETTINGS: SettingsState = {
  theme: 'system', darkMode: true, animations: false, subtitles: false,
  pushNotifications: true, dmNotifications: true, achievementNotifications: true, liveNotifications: true,
  privateAccount: false, onlineStatus: true, locationVisible: true, searchVisible: true, activityStatus: true,
  autoPlay: true, startMuted: true, dataSaver: false, hdVideo: true,
  vibration: true, highContrast: false
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const getInitialLanguage = (): LanguageCode => {
    try {
      const browserLang = navigator.language.toUpperCase();
      if (browserLang.startsWith('TR')) return 'TR';
      if (browserLang.startsWith('DE')) return 'DE';
      if (browserLang.startsWith('AR')) return 'AR';
      if (browserLang.startsWith('ES')) return 'ES';
      if (browserLang.startsWith('FR')) return 'FR';
      if (browserLang.startsWith('RU')) return 'RU';
      if (browserLang.startsWith('ZH')) return 'ZH';
      return 'EN';
    } catch (e) {
      return 'EN';
    }
  };

  const [settings, setSettings] = useState<SettingsState>(DEFAULT_SETTINGS);
  const [language, setLanguage] = useState<LanguageCode>(getInitialLanguage());
  const [accentColor, setAccentColor] = useState('#5ca815');

  const updateSetting = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', accentColor);
    document.documentElement.style.setProperty('--primary', accentColor);
  }, [accentColor]);

  useEffect(() => {
    const applyTheme = () => {
      let isDark = false;
      if (settings.theme === 'system') {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      } else {
        isDark = settings.theme === 'dark';
      }
      
      setSettings(prev => ({ ...prev, darkMode: isDark }));
      
      if (isDark) {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      }
    };

    applyTheme();

    if (settings.theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme();
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [settings.theme]);

  useEffect(() => {
    if (!settings.animations) {
      document.documentElement.classList.add('reduced-motion');
    } else {
      document.documentElement.classList.remove('reduced-motion');
    }
  }, [settings.animations]);

  const t = (key: string) => {
    // Simple translation mock
    const translations: any = {
        'booking_success': 'Rezervasyon başarıyla oluşturuldu!',
        'booking_error_conflict': 'pozisyonu zaten dolu.',
        'court': 'Saha',
        'courts': 'Sahalar',
        'like': 'Beğen',
        'unlike': 'Beğenme',
        'comment': 'Yorum',
        'repost': 'Paylaş',
        'unrepost_confirm': 'Paylaşımı iptal etmek istediğinizden emin misiniz?',
        'unshare_story_confirm': 'Hikaye paylaşımını iptal etmek istediğinizden emin misiniz?',
        'share_story': 'Hikaye',
        'save': 'Kaydet',
        'saved': 'Kaydedildi',
        'view_all_comments': 'Tüm yorumları gör',
        'reply': 'Yanıtla'
    };
    return translations[key] || key;
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, language, setLanguage, accentColor, setAccentColor, t }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};

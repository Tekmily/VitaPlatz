import React from 'react';
import { motion } from 'motion/react';
import { X, Moon, Sun, Bell, Lock, PlayCircle, Accessibility, ChevronRight } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { SettingsState, LanguageCode, LANGUAGES } from '@/types';
import { cn } from '@/lib/utils';

export const Settings: React.FC = () => {
  const { settings, updateSetting, language, setLanguage, accentColor, setAccentColor, setActiveOverlay, showToast, setActiveProfileTab, setActiveProfileUserId, currentUser } = useAppContext();
  const t = LANGUAGES[language];

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button 
      onClick={() => { onChange(); showToast('Ayar güncellendi'); }}
      className={cn(
        "w-12 h-6 rounded-full transition-colors relative",
        checked ? "bg-lime-primary" : "bg-text-primary/20"
      )}
    >
      <div className={cn(
        "w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform",
        checked ? "translate-x-6.5" : "translate-x-0.5"
      )} />
    </button>
  );

  const Section = ({ title, icon: Icon, children }: any) => (
    <div className="mb-8">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary/80">
        <Icon size={20} className="text-lime-primary" />
        {title}
      </h3>
      <div className="space-y-4 bg-text-primary/5 rounded-2xl p-4 border border-text-primary/5">
        {children}
      </div>
    </div>
  );

  const SettingRow = ({ label, description, control }: any) => (
    <div className="flex items-center justify-between">
      <div>
        <div className="font-medium">{label}</div>
        {description && <div className="text-xs text-text-primary/40 mt-1">{description}</div>}
      </div>
      {control}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-bg-primary border border-text-primary/10 rounded-3xl w-full max-w-2xl overflow-hidden my-8"
      >
        <div className="p-6 border-b border-text-primary/10 flex items-center justify-between sticky top-0 bg-bg-primary/80 backdrop-blur-md z-10">
          <h2 className="text-2xl font-display tracking-wide">{t.settings}</h2>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-10 h-10 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <Section title="Görünüm & Dil" icon={Moon}>
            <SettingRow 
              label="Karanlık Mod" 
              control={<Toggle checked={settings.darkMode} onChange={() => updateSetting('darkMode', !settings.darkMode)} />} 
            />
            <SettingRow 
              label="Animasyonlar" 
              control={<Toggle checked={settings.animations} onChange={() => updateSetting('animations', !settings.animations)} />} 
            />
            <div className="pt-4 mt-4 border-t border-text-primary/10">
              <div className="font-medium mb-3">Tema Rengi</div>
              <div className="flex gap-3 flex-wrap">
                {['#5ca815', '#3b82f6', '#ef4444', '#eab308', '#ec4899', '#8b5cf6', '#06b6d4', '#f97316', '#10b981', '#a855f7'].map(color => (
                  <button
                    key={color}
                    onClick={() => { setAccentColor(color); showToast('Tema rengi güncellendi'); }}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 transition-all",
                      accentColor === color ? "border-white scale-110" : "border-transparent hover:scale-105"
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-text-primary/10">
              <div className="font-medium mb-3">Dil</div>
              <select 
                value={language}
                onChange={(e) => { setLanguage(e.target.value as LanguageCode); showToast('Dil güncellendi'); }}
                className="w-full bg-black/50 border border-text-primary/10 rounded-xl p-3 text-text-primary outline-none"
              >
                <option value="TR">Türkçe</option>
                <option value="EN">English</option>
                <option value="DE">Deutsch</option>
                <option value="ES">Español</option>
                <option value="FR">Français</option>
                <option value="RU">Русский</option>
                <option value="AR">العربية</option>
                <option value="ZH">中文</option>
              </select>
            </div>
          </Section>

          <Section title="Bildirimler" icon={Bell}>
            <SettingRow label="Push Bildirimleri" control={<Toggle checked={settings.pushNotifications} onChange={() => updateSetting('pushNotifications', !settings.pushNotifications)} />} />
            <SettingRow label="Mesaj Bildirimleri" control={<Toggle checked={settings.dmNotifications} onChange={() => updateSetting('dmNotifications', !settings.dmNotifications)} />} />
            <SettingRow label="Canlı Yayın Bildirimleri" control={<Toggle checked={settings.liveNotifications} onChange={() => updateSetting('liveNotifications', !settings.liveNotifications)} />} />
          </Section>

          <Section title="Gizlilik" icon={Lock}>
            <SettingRow label="Gizli Hesap" description="Sadece takipçilerin gönderilerini görebilir" control={<Toggle checked={settings.privateAccount} onChange={() => updateSetting('privateAccount', !settings.privateAccount)} />} />
            <SettingRow label="Çevrimiçi Durumu" control={<Toggle checked={settings.onlineStatus} onChange={() => updateSetting('onlineStatus', !settings.onlineStatus)} />} />
            <SettingRow label="Aramalarda Görün" control={<Toggle checked={settings.searchVisible} onChange={() => updateSetting('searchVisible', !settings.searchVisible)} />} />
          </Section>

          <Section title="Hesap" icon={Accessibility}>
            <SettingRow 
              label="Hesap Geçmişi" 
              description="Tüm işlemlerinizi ve hareketlerinizi görüntüleyin"
              control={
                <button 
                  onClick={() => {
                    setActiveProfileTab('history');
                    setActiveProfileUserId(currentUser.id);
                    setActiveOverlay('none');
                  }}
                  className="flex items-center gap-1 text-lime-primary font-bold hover:underline"
                >
                  Görüntüle <ChevronRight size={16} />
                </button>
              }
            />
          </Section>

          <Section title="Medya" icon={PlayCircle}>
            <SettingRow label="Otomatik Oynatma" control={<Toggle checked={settings.autoPlay} onChange={() => updateSetting('autoPlay', !settings.autoPlay)} />} />
            <SettingRow label="Sessiz Başlat" control={<Toggle checked={settings.startMuted} onChange={() => updateSetting('startMuted', !settings.startMuted)} />} />
            <SettingRow label="Veri Tasarrufu" description="Düşük kaliteli video oynatır" control={<Toggle checked={settings.dataSaver} onChange={() => updateSetting('dataSaver', !settings.dataSaver)} />} />
          </Section>

        </div>
      </motion.div>
    </motion.div>
  );
};

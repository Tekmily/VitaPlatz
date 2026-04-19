import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Palette, Bell, Lock, MessageSquare, Settings as SettingsIcon, LogOut } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Toggle, Select } from '../ui/UI';
import { THEME_COLORS } from '@/constants';
import { LanguageCode } from '@/types';
import { cn } from '@/lib/utils';
import { AccountHistoryModal } from './AccountHistoryModal';

export const SettingsPanel: React.FC = () => {
  const { 
    settings, 
    updateSetting, 
    language, 
    setLanguage, 
    accentColor, 
    setAccentColor, 
    setActiveOverlay, 
    logout, 
    showToast, 
    t, 
    currentUser 
  } = useAppContext();

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const Section = ({ title, icon: Icon, children }: any) => (
    <div className="mb-8">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary/80">
        <Icon size={20} style={{ color: accentColor }} />
        {title}
      </h3>
      <div className="space-y-4 bg-text-primary/5 cut-corner p-4">
        {children}
      </div>
    </div>
  );

  const ToggleRow = ({ label, description, checked, onChange }: any) => (
    <div className="flex items-center justify-between logo-style-item">
      <div>
        <div className="font-medium">{label}</div>
        {description && <div className="text-xs text-text-primary/40 mt-1">{description}</div>}
      </div>
      <Toggle checked={checked} onChange={() => { onChange(); showToast('Ayar güncellendi'); }} />
    </div>
  );

  return (
    <div className="space-y-6 pb-20">
      <Section title="Görünüm & Dil" icon={Moon}>
        <div className="mb-4">
          <div className="font-medium mb-3">Tema</div>
          <div className="grid grid-cols-3 gap-2">
            {(['system', 'light', 'dark'] as const).map(t_val => (
              <button
                key={t_val}
                onClick={() => updateSetting('theme', t_val)}
                className={cn(
                  "py-2 cut-corner text-xs font-bold border transition-all",
                  settings.theme === t_val ? "" : "bg-text-primary/5 border-text-primary/10 text-text-primary/40 hover:bg-text-primary/10"
                )}
                style={settings.theme === t_val ? { backgroundColor: `${accentColor}33`, borderColor: accentColor, color: accentColor } : {}}
              >
                {t_val.charAt(0).toUpperCase() + t_val.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <ToggleRow 
          label="Animasyonları Kapat" 
          description="Uygulama genelindeki tüm hareketli geçişleri devre dışı bırakır."
          checked={!settings.animations} 
          onChange={() => updateSetting('animations', !settings.animations)} 
        />
        <div className="pt-4 mt-4 border-t border-text-primary/10">
          <div className="flex items-center justify-between mb-3">
            <div className="font-medium">Tema Rengi</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">10 Renk</div>
          </div>
          <div className="flex gap-3 flex-wrap relative">
            {THEME_COLORS.map(color => (
              <button
                key={color.color}
                onClick={() => { setAccentColor(color.color); showToast('Tema rengi güncellendi'); }}
                className={cn(
                  "theme-color-btn relative group flex items-center justify-center",
                  accentColor === color.color ? "border-white scale-110 shadow-lg" : "border-transparent hover:scale-105 hover:border-white/20"
                )}
                style={{ backgroundColor: color.color }}
              >
                {accentColor === color.color && (
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                )}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-text-primary/60 z-10">
                  {color.name}
                </div>
              </button>
            ))}
            <div className="relative">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="theme-color-btn relative group flex items-center justify-center border-white/20 hover:scale-105 hover:border-white/40 bg-text-primary/5"
              >
                <Palette size={14} className="text-text-primary/60" />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-text-primary/60 z-10">
                  Özel Renk
                </div>
              </button>
              <AnimatePresence>
                {showColorPicker && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="absolute top-full mt-2 left-0 z-50 bg-bg-card border border-white/10 p-3 rounded-2xl shadow-2xl flex flex-col gap-2"
                  >
                    <div className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 mb-1">Renk Seç</div>
                    <input 
                      type="color" 
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="w-24 h-12 rounded-lg cursor-pointer bg-transparent border-none p-0"
                    />
                    <Button 
                      variant="primary" 
                      size="xs" 
                      className="w-full mt-1"
                      onClick={() => { setShowColorPicker(false); showToast('Özel renk uygulandı'); }}
                    >
                      Uygula
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div className="pt-4 mt-4 border-t border-text-primary/10">
          <div className="font-medium mb-3">Dil</div>
          <Select 
            value={language}
            onChange={(e) => { setLanguage(e.target.value as LanguageCode); showToast('Dil güncellendi'); }}
          >
            <option value="TR">🇹🇷 TR</option>
            <option value="EN">🇬🇧 EN</option>
            <option value="DE">🇩🇪 DE</option>
            <option value="ES">🇪🇸 ES</option>
            <option value="FR">🇫🇷 FR</option>
            <option value="RU">🇷🇺 RU</option>
            <option value="AR">🇸🇦 AR</option>
            <option value="ZH">🇨🇳 ZH</option>
          </Select>
        </div>
      </Section>

      <Section title="Bildirimler" icon={Bell}>
        <ToggleRow label="Push Bildirimleri" checked={settings.pushNotifications} onChange={() => updateSetting('pushNotifications', !settings.pushNotifications)} />
        <ToggleRow label="Mesaj Bildirimleri" checked={settings.dmNotifications} onChange={() => updateSetting('dmNotifications', !settings.dmNotifications)} />
        <ToggleRow label="Canlı Yayın Bildirimleri" checked={settings.liveNotifications} onChange={() => updateSetting('liveNotifications', !settings.liveNotifications)} />
      </Section>

      <Section title="Gizlilik" icon={Lock}>
        <ToggleRow label="Gizli Hesap" description="Sadece takipçilerin gönderilerini görebilir" checked={settings.privateAccount} onChange={() => updateSetting('privateAccount', !settings.privateAccount)} />
        <ToggleRow label="Çevrimiçi Durumu" checked={settings.onlineStatus} onChange={() => updateSetting('onlineStatus', !settings.onlineStatus)} />
      </Section>

      <Section title="Destek & Geri Bildirim" icon={MessageSquare}>
        <div className="flex items-center justify-between logo-style-item">
          <div>
            <div className="font-medium">Geri Bildirim Gönder</div>
            <div className="text-xs text-text-primary/40 mt-1">Uygulama hakkındaki düşüncelerinizi paylaşın</div>
          </div>
          <Button 
            variant="primary" 
            size="sm" 
            className="cut-corner-sm px-6"
            style={{ backgroundColor: accentColor }}
            onClick={() => setActiveOverlay('feedback')}
          >
            GÖNDER
          </Button>
        </div>
        <div className="h-px bg-text-primary/10 my-4" />
        <div className="flex items-center justify-between logo-style-item">
          <div>
            <div className="font-medium">Yardım Merkezi</div>
            <div className="text-xs text-text-primary/40 mt-1">Sıkça sorulan sorular ve destek</div>
          </div>
          <Button 
            variant="secondary" 
            size="sm" 
            className="cut-corner-sm px-6"
            onClick={() => setActiveOverlay('help-center')}
          >
            AÇ
          </Button>
        </div>
      </Section>

      <Section title="Hesap" icon={SettingsIcon}>
        <div className="flex items-center justify-between logo-style-item">
          <div>
            <div className="font-medium">Hesap Geçmişi</div>
            <div className="text-xs text-text-primary/40 mt-1">Tüm işlemlerinizi ve hareketlerinizi görüntüleyin</div>
          </div>
          <Button 
            variant="secondary" 
            size="sm" 
            className="cut-corner-sm"
            onClick={() => setShowHistoryModal(true)}
          >
            Görüntüle
          </Button>
        </div>
        <div className="h-px bg-text-primary/10 my-4" />
        <AccountHistoryModal 
          isOpen={showHistoryModal} 
          onClose={() => setShowHistoryModal(false)} 
          transactions={currentUser.transactions || []} 
        />
        <Button 
          variant="primary" 
          className="w-full bg-red-500 hover:bg-red-600 text-text-primary gap-2 cut-corner"
          onClick={logout}
        >
          <LogOut size={18} /> {t('logout') || 'Oturumu Kapat'}
        </Button>
      </Section>
    </div>
  );
};

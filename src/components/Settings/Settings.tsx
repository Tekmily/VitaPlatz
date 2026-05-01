/**
 * PURPOSE:
 * Kullanıcının uygulama içi tercihlerini (tema, dil, bildirim, gizlilik vb.) yönettiği ayarlar paneli.
 * 
 * WHY:
 * Kişiselleştirilmiş bir kullanıcı deneyimi sunmak, erişilebilirlik seçeneklerini (azaltılmış hareket vb.)
 * ve gizlilik kontrollerini tek bir merkezden yönetmek için kullanılır.
 * 
 * HOW:
 * - `AppContext` üzerinden `settings`, `language`, `accentColor` gibi global durumları okur ve günceller (`updateSetting`).
 * - Modüler bir yapı (`Section`, `ToggleRow` bileşenleri) kullanarak ayarları kategorize eder (Görünüm, Bildirimler, Gizlilik vb.).
 * 
 * CONTEXT:
 * Yan menüden (Sidebar), üst menüden (Topbar) veya profil ekranından tıklandığında modal (overlay) olarak açılır.
 */
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Moon, Sun, Bell, Lock, PlayCircle, Accessibility, ChevronRight, Activity, ShieldCheck, Heart, Shield, Plus, Trash2, Zap, Crown } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useModerationStore } from '@/features/moderation/store/useModerationStore';
import { useMembershipStore } from '@/features/membership/store/useMembershipStore';
import { DataRepository } from '@/services/api/repository';
import { SettingsState, LanguageCode, PresenceStatus } from '@/types';
import { Button, Select, Toggle } from '../ui/UI';
import { cn } from '@/lib/utils';
import { THEME_COLORS, PRESENCE_CONFIG } from '@/constants';
import { MEMBERSHIP_TIERS } from '@/constants/membership';

/**
 * PURPOSE:
 * Ayarlar yönetim modalı.
 */
export const Settings: React.FC = () => {
  const { settings, updateSetting, language, setLanguage, accentColor, setAccentColor, setActiveOverlay, showToast, setActiveProfileTab, setActiveProfileUserId, currentUser, t, updatePresence } = useAppContext();
  const { blockedWords, isFilteringEnabled, addBlockedWord, removeBlockedWord, toggleFiltering } = useModerationStore();
  const { currentTier } = useMembershipStore();
  const [license, setLicense] = useState<any>(null);
  const [newWord, setNewWord] = useState('');

  const tierInfo = MEMBERSHIP_TIERS.find(t => t.tier === (currentUser.membershipTier || 'Standart'));


  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWord.trim()) {
      addBlockedWord(newWord.trim());
      setNewWord('');
    }
  };

  useEffect(() => {
    DataRepository.getLicense().then(setLicense).catch(console.error);
  }, []);

  const Section = ({ title, icon: Icon, children }: any) => (
    <div className="mb-8">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary/80">
        <Icon size={20} className="text-lime-primary" />
        {title}
      </h3>
      <div className="space-y-4 logo-style-card">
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
      <Toggle checked={checked} onChange={() => { onChange(); showToast(t('setting_updated')); }} />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="modal-content max-w-2xl sm:rounded-[2.5rem] rounded-t-[2.5rem]"
      >
        <div className="p-6 border-b border-text-primary/10 flex items-center justify-between sticky top-0 bg-bg-primary/80 backdrop-blur-md z-10">
          <h2 className="text-2xl font-display tracking-wide">{t('settings')}</h2>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-10 h-10 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <Section title={t('appearance_language')} icon={Moon}>
            <ToggleRow 
              label={t('dark_mode')} 
              checked={settings.darkMode} 
              onChange={() => updateSetting('darkMode', !settings.darkMode)} 
            />
            <ToggleRow 
              label={t('animations')} 
              checked={settings.animations} 
              onChange={() => updateSetting('animations', !settings.animations)} 
            />
            <div className="pt-4 mt-4 border-t border-text-primary/10">
              <div className="font-medium mb-3">{t('theme_color')}</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {THEME_COLORS.map(color => (
                  <button
                    key={color.color}
                    onClick={() => { setAccentColor(color.color); showToast(t('theme_updated')); }}
                    className="settings-radio-btn flex items-center gap-2 justify-start px-3"
                    data-selected={accentColor === color.color}
                  >
                    <div className="w-3 h-3 cut-corner-sm" style={{ backgroundColor: color.color }} />
                    <span className="truncate">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-text-primary/10">
              <div className="font-medium mb-3">{t('language')}</div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { code: 'TR', label: '🇹🇷 TR' },
                  { code: 'EN', label: '🇬🇧 EN' },
                  { code: 'DE', label: '🇩🇪 DE' },
                  { code: 'ES', label: '🇪🇸 ES' },
                  { code: 'FR', label: '🇫🇷 FR' },
                  { code: 'RU', label: '🇷🇺 RU' },
                  { code: 'AR', label: '🇸🇦 AR' },
                  { code: 'ZH', label: '🇨🇳 ZH' }
                ].map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang.code as LanguageCode); showToast(t('language_updated')); }}
                    className="settings-radio-btn"
                    data-selected={language === lang.code}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </Section>

          <Section title="Üyelik & Abonelik" icon={ShieldCheck}>
            <div className="p-4 bg-white/5 rounded-3xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all">
              <div className="flex items-center gap-4">
                <div className={cn("p-3 rounded-2xl bg-white/5", tierInfo?.color)}>
                  {currentUser.membershipTier === 'Standart' && <Zap size={24} />}
                  {currentUser.membershipTier === 'Profesyonel' && <ShieldCheck size={24} />}
                  {currentUser.membershipTier === 'Elit' && <Crown size={24} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-lg">{currentUser.membershipTier || 'Standart'}</span>
                    <span className="bg-lime-primary text-black text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest">AKTİF</span>
                  </div>
                  <p className="text-xs text-text-primary/40 mt-0.5">{tierInfo?.description}</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveOverlay('membership')}
                className="w-10 h-10 bg-lime-primary rounded-xl flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all"
              >
                <Plus size={20} />
              </button>
            </div>
            {currentUser.membershipTier !== 'Standart' && (
              <div className="flex items-center justify-between text-[11px] px-2">
                <span className="text-text-primary/40 font-bold uppercase tracking-widest">Sonraki Ödeme</span>
                <span className="font-mono text-lime-primary">01.06.2026</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 pt-2">
               <button onClick={() => setActiveOverlay('membership')} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 text-[10px] font-black uppercase tracking-widest transition-all">
                  Avantajları Gör
               </button>
               <button onClick={() => setActiveOverlay('membership')} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 text-[10px] font-black uppercase tracking-widest transition-all">
                  {currentUser.membershipTier === 'Elit' ? 'Aboneliği Yönet' : 'Planı Yükselt'}
               </button>
            </div>
          </Section>

          <Section title="Aktivite Durumu" icon={Activity}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.entries(PRESENCE_CONFIG) as [PresenceStatus, typeof PRESENCE_CONFIG[PresenceStatus]][]).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => { updatePresence(key); showToast('Aktivite durumu güncellendi'); }}
                  className="settings-radio-btn flex items-center justify-start gap-2 px-3 py-2"
                  data-selected={currentUser.presence === key || (key === 'online' && !currentUser.presence)}
                >
                  <div 
                    className={cn("w-3 h-3 rounded-full flex-shrink-0", config.animationClass)} 
                    style={{ backgroundColor: config.color }} 
                  />
                  <span className="flex-1 text-left text-sm whitespace-nowrap overflow-hidden text-ellipsis">
                    {config.emoji} {config.label}
                  </span>
                </button>
              ))}
            </div>
          </Section>

          <Section title={t('notifications')} icon={Bell}>
            <ToggleRow label={t('push_notifications')} checked={settings.pushNotifications} onChange={() => updateSetting('pushNotifications', !settings.pushNotifications)} />
            <ToggleRow label={t('message_notifications')} checked={settings.dmNotifications} onChange={() => updateSetting('dmNotifications', !settings.dmNotifications)} />
            <ToggleRow label={t('live_notifications')} checked={settings.liveNotifications} onChange={() => updateSetting('liveNotifications', !settings.liveNotifications)} />
          </Section>

          <Section title={t('privacy')} icon={Lock}>
            <ToggleRow label={t('private_account')} description={t('private_account_desc')} checked={settings.privateAccount} onChange={() => updateSetting('privateAccount', !settings.privateAccount)} />
            <ToggleRow label={t('online_status')} checked={settings.onlineStatus} onChange={() => updateSetting('onlineStatus', !settings.onlineStatus)} />
            <ToggleRow label={t('visible_in_search')} checked={settings.searchVisible} onChange={() => updateSetting('searchVisible', !settings.searchVisible)} />
          </Section>

          <Section title="İçerik Filtreleme" icon={Shield}>
            <ToggleRow 
              label="Sansürlemeyi Etkinleştir" 
              description="Belirlediğiniz kelimeler ve genel argo kelimeler yorumlarda gizlenir." 
              checked={isFilteringEnabled} 
              onChange={() => toggleFiltering(!isFilteringEnabled)} 
            />
            
            <div className="pt-4 mt-4 border-t border-text-primary/10">
              <div className="font-medium mb-3">Engellenen Kelimeler</div>
              <form onSubmit={handleAddWord} className="flex gap-2 mb-4">
                <input 
                  type="text"
                  value={newWord}
                  onChange={e => setNewWord(e.target.value)}
                  placeholder="Yeni kelime ekle..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-lime-primary transition-all"
                />
                <button type="submit" className="w-10 h-10 bg-lime-primary rounded-xl flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all">
                  <Plus size={20} />
                </button>
              </form>
              
              <div className="flex flex-wrap gap-2">
                {blockedWords.length > 0 ? (
                  blockedWords.map(word => (
                    <div key={word} className="flex items-center gap-2 bg-text-primary/5 px-3 py-1.5 rounded-full border border-text-primary/10 group">
                      <span className="text-xs font-bold">{word}</span>
                      <button 
                        onClick={() => removeBlockedWord(word)}
                        className="text-text-primary/20 hover:text-red-500 transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-text-primary/30 italic">Henüz özel bir kelime engellemediniz.</p>
                )}
              </div>
            </div>
          </Section>

          <Section title={t('account')} icon={Accessibility}>
            <div className="flex items-center justify-between logo-style-item mb-4">
              <div>
                <div className="font-medium">{t('account_history')}</div>
                <div className="text-xs text-text-primary/40 mt-1">{t('account_history_desc')}</div>
              </div>
              <button 
                onClick={() => {
                  setActiveProfileTab('history');
                  setActiveProfileUserId(currentUser.id);
                  setActiveOverlay('none');
                }}
                className="flex items-center gap-1 text-lime-primary font-bold hover:underline"
              >
                {t('view')} <ChevronRight size={16} />
              </button>
            </div>

            <div className="flex items-center justify-between logo-style-item">
              <div>
                <div className="font-medium">Geri Bildirim & İstek</div>
                <div className="text-xs text-text-primary/40 mt-1">Deneyimlerinizi ve geliştirme isteklerinizi paylaşın</div>
              </div>
              <button 
                onClick={() => setActiveOverlay('feedback')}
                className="flex items-center gap-1 font-bold hover:underline"
                style={{ color: accentColor }}
              >
                Gönder <ChevronRight size={16} />
              </button>
            </div>
          </Section>

          <Section title={t('media')} icon={PlayCircle}>
            <ToggleRow label={t('autoplay')} checked={settings.autoPlay} onChange={() => updateSetting('autoPlay', !settings.autoPlay)} />
            <ToggleRow label={t('start_muted')} checked={settings.startMuted} onChange={() => updateSetting('startMuted', !settings.startMuted)} />
            <ToggleRow label={t('data_saver')} description={t('data_saver_desc')} checked={settings.dataSaver} onChange={() => updateSetting('dataSaver', !settings.dataSaver)} />
          </Section>

          <Section title="Hakkında & Lisans" icon={ShieldCheck}>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-primary/40 uppercase font-bold tracking-widest">Geliştirici</span>
                <span className="font-bold text-sm">{license?.leadDeveloper || 'Yusuf Tekmil'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-primary/40 uppercase font-bold tracking-widest">Sürüm</span>
                <span className="font-mono text-xs text-lime-primary">{license?.appVersion || '4.2.0'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-primary/40 uppercase font-bold tracking-widest">Build</span>
                <span className="font-mono text-[10px] opacity-60">{license?.buildTag || 'B20260426'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-primary/40 uppercase font-bold tracking-widest">Lisans Durumu</span>
                <div className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  {license?.licenseStatus || 'ACTIVE'}
                </div>
              </div>
              <div className="pt-3 border-t border-white/5">
                <p className="text-[9px] text-text-primary/30 leading-relaxed italic">
                  {license?.legalRights || '© 2026 Yusuf Tekmil. Tüm hakları saklıdır.'}
                </p>
              </div>
            </div>
            
            <div className="mt-4 flex flex-col items-center justify-center gap-2 opacity-20 hover:opacity-100 transition-opacity">
               <div className="flex items-center gap-2 font-display text-sm tracking-widest">
                  <span style={{ color: accentColor }}>VITA</span>PLATZ
               </div>
               <div className="flex items-center gap-1 text-[8px] uppercase font-black">
                  Made with <Heart size={8} className="fill-red-500 text-red-500" /> by YT
               </div>
            </div>
          </Section>

        </div>
      </motion.div>
    </motion.div>
  );
};

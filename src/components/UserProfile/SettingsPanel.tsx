import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Palette, Bell, Lock, MessageSquare, Settings as SettingsIcon, LogOut, Activity, User, Phone, Mail, Shield } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Toggle, Select, Input } from '../ui/UI';
import { THEME_COLORS, PRESENCE_CONFIG } from '@/constants';
import { LanguageCode, PresenceStatus, VisibilityScope } from '@/types';
import { cn } from '@/lib/utils';
import { AccountHistoryModal } from './AccountHistoryModal';
import { DataRepository } from '@/services/api/repository';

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
    currentUser,
    updateCurrentUser,
    updatePresence
  } = useAppContext();

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [privacyModalData, setPrivacyModalData] = useState<{ isOpen: boolean; pendingValue: any } | null>(null);

  const [accountEdit, setAccountEdit] = useState({
    email: currentUser.email || '',
    phoneNumber: currentUser.phoneNumber || '',
    username: currentUser.username || ''
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleUpdatePrivacy = async (key: string, value: any, scope?: VisibilityScope) => {
    try {
      if (key === 'profileVisibility' && value === 'private' && !scope) {
        setPrivacyModalData({ isOpen: true, pendingValue: value });
        return;
      }

      if (key === 'profileVisibility') {
          try {
             await fetch(`/api/v1/users/${currentUser.id}/toggle-privacy`, { method: 'POST' });
          } catch(e) { console.error(e); }
      }

      const newPrivacy = {
        ...(currentUser.privacySettings || {
          profileVisibility: 'public',
          showStats: true,
          showReviews: true,
          showFollowers: true,
          showAwards: true,
          showMedia: true,
          showHealth: true,
          showMatches: true,
        }),
        [key]: value,
        ...(scope ? { visibilityScope: scope } : {})
      };
      
      const updatedUser = await DataRepository.patchUser(currentUser.id, {
        privacySettings: newPrivacy
      });
      // Force update the updatedUser with the new profileVisibility even if patchUser ignored it
      updatedUser.privacySettings = newPrivacy;
      
      updateCurrentUser(updatedUser);
      setPrivacyModalData(null);
      showToast('Gizlilik ayarı güncellendi');
    } catch (err: any) {
      showToast('Ayar güncellenirken hata oluştu');
    }
  };

  const handleUpdateAccount = async () => {
    setIsSaving(true);
    try {
      const updatedUser = await DataRepository.patchUser(currentUser.id, accountEdit);
      updateCurrentUser(updatedUser);
      showToast('Hesap bilgileri başarıyla güncellendi');
    } catch (err: any) {
      showToast(err.message || 'Güncelleme başarısız');
    } finally {
      setIsSaving(false);
    }
  };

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
          <div className="flex gap-2">
            {(['system', 'light', 'dark'] as const).map(t_val => (
              <button
                key={t_val}
                onClick={() => updateSetting('theme', t_val)}
                className="settings-radio-btn"
                data-selected={settings.theme === t_val}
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
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {THEME_COLORS.map(color => (
              <button
                key={color.color}
                onClick={() => { setAccentColor(color.color); showToast('Tema rengi güncellendi'); }}
                className="settings-radio-btn flex items-center gap-2 justify-start px-3"
                data-selected={accentColor === color.color}
              >
                <div className="w-3 h-3 cut-corner-sm" style={{ backgroundColor: color.color }} />
                <span>{color.name}</span>
              </button>
            ))}
            <div className="relative">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="settings-radio-btn flex items-center gap-2 justify-start px-3 w-full h-full"
                data-selected={showColorPicker}
              >
                <Palette size={14} className="text-text-primary/60" />
                <span>Özel Renk</span>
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
                onClick={() => { setLanguage(lang.code as LanguageCode); showToast('Dil güncellendi'); }}
                className="settings-radio-btn"
                data-selected={language === lang.code}
              >
                {lang.label}
              </button>
            ))}
          </div>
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

      <Section title="Canlı Yayın & Bildirimler" icon={Bell}>
        <ToggleRow label="Push Bildirimleri" checked={settings.pushNotifications} onChange={() => updateSetting('pushNotifications', !settings.pushNotifications)} />
        <ToggleRow label="Mesaj Bildirimleri" checked={settings.dmNotifications} onChange={() => updateSetting('dmNotifications', !settings.dmNotifications)} />
        <ToggleRow label="Canlı Yayın Bildirimleri" checked={settings.liveNotifications} onChange={() => updateSetting('liveNotifications', !settings.liveNotifications)} />
      </Section>

      <Section title="Gizlilik Denetimi" icon={Shield}>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 ml-1">Profil Görünürlüğü</label>
            <div className="grid grid-cols-3 gap-2">
              {(['public', 'private', 'followers'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => handleUpdatePrivacy('profileVisibility', v)}
                  className="settings-radio-btn text-[10px] h-9"
                  data-selected={(currentUser.privacySettings?.profileVisibility || 'public') === v}
                >
                  {v === 'public' ? 'Herkes' : v === 'private' ? 'Gizli' : 'Takipçiler'}
                </button>
              ))}
            </div>
            <p className="text-[9px] text-text-primary/40 ml-1 italic">
              {currentUser.privacySettings?.profileVisibility === 'private' 
                ? 'Profilini sadece sen görebilirsin.' 
                : currentUser.privacySettings?.profileVisibility === 'followers' 
                ? 'Sadece takipçilerin profil içeriğini görebilir.' 
                : 'Profilin tüm kullanıcılara açıktır.'}
            </p>
          </div>

          <div className="h-px bg-text-primary/10 my-2" />

          <ToggleRow 
            label="İstatistiklerimi Göster" 
            description="AI Scout ve oyun metriklerini diğer kullanıcılara açar" 
            checked={currentUser.privacySettings?.showStats !== false} 
            onChange={() => handleUpdatePrivacy('showStats', !(currentUser.privacySettings?.showStats !== false))} 
          />
          <ToggleRow 
            label="Değerlendirmelerimi Göster" 
            description="Aldığın yorum ve puanların görünürlüğü"
            checked={currentUser.privacySettings?.showReviews !== false} 
            onChange={() => handleUpdatePrivacy('showReviews', !(currentUser.privacySettings?.showReviews !== false))} 
          />
          <ToggleRow 
            label="Takipçi Listemi Göster" 
            checked={currentUser.privacySettings?.showFollowers !== false} 
            onChange={() => handleUpdatePrivacy('showFollowers', !(currentUser.privacySettings?.showFollowers !== false))} 
          />
          <ToggleRow 
            label="Başarılarımı & Kupalarımı Göster" 
            checked={currentUser.privacySettings?.showAwards !== false} 
            onChange={() => handleUpdatePrivacy('showAwards', !(currentUser.privacySettings?.showAwards !== false))} 
          />
          <ToggleRow 
            label="Sağlık Verilerimi Göster" 
            description="Adım sayısı, kalori vb. veriler"
            checked={currentUser.privacySettings?.showHealth !== false} 
            onChange={() => handleUpdatePrivacy('showHealth', !(currentUser.privacySettings?.showHealth !== false))} 
          />
          <ToggleRow 
            label="Maç Geçmişimi Göster" 
            checked={currentUser.privacySettings?.showMatches !== false} 
            onChange={() => handleUpdatePrivacy('showMatches', !(currentUser.privacySettings?.showMatches !== false))} 
          />
        </div>
      </Section>

      <Section title="Güvenlik & Hesap Yönetimi" icon={Lock}>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 ml-1">E-Posta Adresi</label>
            <div className="relative">
              <Input 
                value={accountEdit.email}
                onChange={e => setAccountEdit({...accountEdit, email: e.target.value})}
                placeholder="E-posta"
                className="bg-bg-sidebar/50 pl-10"
              />
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-primary/40" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 ml-1">Telefon Numarası</label>
            <div className="relative">
              <Input 
                value={accountEdit.phoneNumber}
                onChange={e => setAccountEdit({...accountEdit, phoneNumber: e.target.value})}
                placeholder="Telefon"
                className="bg-bg-sidebar/50 pl-10"
              />
              <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-primary/40" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 ml-1">Kullanıcı Adı</label>
            <div className="relative">
              <Input 
                value={accountEdit.username}
                onChange={e => setAccountEdit({...accountEdit, username: e.target.value})}
                placeholder="Kullanıcı Adı"
                className="bg-bg-sidebar/50 pl-10"
              />
              <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-primary/40" />
            </div>
          </div>

          <Button 
            variant="primary" 
            className="w-full mt-4 cut-corner"
            style={{ backgroundColor: accentColor }}
            onClick={handleUpdateAccount}
            disabled={isSaving}
          >
            {isSaving ? 'KAYDEDİLİYOR...' : 'DEĞİŞİKLİKLERİ KAYDET'}
          </Button>
        </div>

        <div className="h-px bg-text-primary/10 my-6" />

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

      <AnimatePresence>
        {privacyModalData?.isOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setPrivacyModalData(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-bg-card border border-white/10 p-6 cut-corner shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-lime-primary/10 flex items-center justify-center text-lime-primary">
                  <Shield size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest italic">HESAP GİZLİLİK KAPSAMI</h3>
                  <p className="text-[10px] text-text-primary/40 font-bold uppercase tracking-widest mt-0.5">KİMLERDEN GİZLENSİN?</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'non_followers' as const, title: 'Takip Etmeyenlerden', desc: 'Sadece seni takip edenler profilini görebilir.' },
                  { id: 'contacts' as const, title: 'Rehberimdekilerden', desc: 'Telefon numaranı rehberine ekleyenlerden gizlenir.' },
                  { id: 'everyone' as const, title: 'Herkezden (Ghost Mod)', desc: 'Profilini senin dışında kimse göremez.' }
                ].map(option => (
                  <button
                    key={option.id}
                    onClick={() => handleUpdatePrivacy('profileVisibility', privacyModalData.pendingValue, option.id)}
                    className="w-full text-left p-4 bg-text-primary/5 hover:bg-text-primary/10 border border-white/5 rounded-xl transition-all group"
                  >
                    <div className="font-bold text-xs uppercase tracking-wider mb-1 group-hover:text-lime-primary transition-colors">{option.title}</div>
                    <div className="text-[10px] text-text-primary/40 font-medium leading-relaxed">{option.desc}</div>
                  </button>
                ))}
              </div>

              <Button 
                variant="ghost" 
                className="w-full mt-6 text-[10px] font-black uppercase tracking-widest text-text-primary/40 hover:text-text-primary"
                onClick={() => setPrivacyModalData(null)}
              >
                İPTAL ET
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

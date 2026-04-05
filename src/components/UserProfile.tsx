import React from 'react';
import { motion } from 'motion/react';
import { X, MapPin, Calendar, Trophy, Star, Shield, Activity, Settings as SettingsIcon, LogOut, Moon, Sun, Bell, Lock, PlayCircle } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button } from './UI';
import { cn } from '@/lib/utils';
import { DEMO_POSTS, DEMO_COURTS, LanguageCode, LANGUAGES } from '@/types';
import { AdminPanel } from './AdminPanel';

interface UserProfileProps {
  user: any;
  onClose: () => void;
  initialTab?: 'posts' | 'saved' | 'admin' | 'settings';
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onClose, initialTab = 'posts' }) => {
  const { showToast, currentUser, followUser, unfollowUser, t, logout, settings, updateSetting, language, setLanguage, accentColor, setAccentColor } = useAppContext();
  const [activeTab, setActiveTab] = React.useState<'posts' | 'saved' | 'admin' | 'settings'>(initialTab);
  const isFollowing = currentUser.following.includes(user.id);
  const isOwnProfile = currentUser.id === user.id;
  const isManagementVisible = isOwnProfile && (user.role === 'admin' || user.role === 'owner');

  const handleFollow = () => {
    if (isFollowing) {
      unfollowUser(user.id);
    } else {
      followUser(user.id);
    }
  };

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
      className="fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center sm:p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="glass-modal cut-corner w-full max-w-2xl overflow-hidden flex flex-col h-[85vh] sm:h-[80vh]"
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 sm:hidden absolute top-0 z-10">
          <div className="w-12 h-1.5 bg-text-primary/20 rounded-full" />
        </div>

        {/* Header Cover */}
        <div className="relative h-40 shrink-0 bg-gradient-to-br from-lime-primary/20 to-cyan-400/20">
          <div className="absolute inset-0 bg-black/40" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-black/40 backdrop-blur-md hover:bg-black/60 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pb-safe">
          <div className="px-6 relative -mt-12">
            {/* User Info */}
            <div className="flex justify-between items-end mb-4">
              <Avatar src={user.avatar} size="xl" className="border-4 border-bg-primary" />
              <div className="flex gap-2">
                {!isOwnProfile && (
                  <>
                    <Button variant="outline" className="px-6" onClick={() => showToast('Mesajlaşma yakında!')}>Mesaj</Button>
                    <Button 
                      className={cn("px-6", isFollowing ? "bg-red-500 hover:bg-red-600" : "bg-lime-primary")} 
                      onClick={handleFollow}
                    >
                      {isFollowing ? 'Takibi Bırak' : 'Takip Et'}
                    </Button>
                  </>
                )}
                {isOwnProfile && <Button variant="outline" className="px-6" onClick={() => showToast('Düzenleme yakında!')}>Düzenle</Button>}
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                {user.name}
                {user.isVerified && <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-text-primary">✓</div>}
              </h2>
              <div className="text-text-primary/60">@{user.username}</div>
              
              <div className="flex items-center gap-4 text-sm text-text-primary/60 mt-3">
                <span className="flex items-center gap-1"><MapPin size={14} /> {user.location}</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> Joined 2023</span>
              </div>
              
              <p className="text-sm mt-4 text-text-primary/80 leading-relaxed max-w-lg">
                {user.bio}
              </p>

              {/* Follow/Following Info */}
              <div className="flex gap-4 mt-4 text-sm">
                <div className="cursor-pointer hover:text-lime-primary">
                  <span className="font-bold">{user.following.length}</span> <span className="text-text-primary/60">Following</span>
                </div>
                <div className="cursor-pointer hover:text-lime-primary">
                  <span className="font-bold">{user.followers.length}</span> <span className="text-text-primary/60">Followers</span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-text-primary/10 mb-4">
              <button 
                className={cn("flex-1 py-3 text-sm font-bold border-b-2 transition-colors", activeTab === 'posts' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                onClick={() => setActiveTab('posts')}
              >
                {t('posts')}
              </button>
              <button 
                className={cn("flex-1 py-3 text-sm font-bold border-b-2 transition-colors", activeTab === 'saved' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                onClick={() => setActiveTab('saved')}
              >
                {t('saved')}
              </button>
              {isOwnProfile && (
                <button 
                  className={cn("flex-1 py-3 text-sm font-bold border-b-2 transition-colors", activeTab === 'settings' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                  onClick={() => setActiveTab('settings')}
                >
                  {t('settings')}
                </button>
              )}
            </div>

            {/* Content */}
            {activeTab === 'settings' ? (
              <div className="space-y-6 pb-20">
                <Section title="Görünüm & Dil" icon={Moon}>
                  <div className="mb-4">
                    <div className="font-medium mb-3">Tema</div>
                    <div className="grid grid-cols-3 gap-2">
                      {(['system', 'light', 'dark'] as const).map(t => (
                        <button
                          key={t}
                          onClick={() => updateSetting('theme', t)}
                          className={cn(
                            "py-2 rounded-xl text-xs font-bold border transition-all",
                            settings.theme === t ? "bg-lime-primary/20 border-lime-primary text-lime-primary" : "bg-text-primary/5 border-text-primary/10 text-text-primary/40 hover:bg-text-primary/10"
                          )}
                        >
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <SettingRow 
                    label="Animasyonlar" 
                    control={<Toggle checked={settings.animations} onChange={() => updateSetting('animations', !settings.animations)} />} 
                  />
                  <div className="pt-4 mt-4 border-t border-text-primary/10">
                    <div className="font-medium mb-3">Tema Rengi</div>
                    <div className="flex gap-3">
                      {['#5ca815', '#3b82f6', '#ef4444', '#eab308', '#ec4899'].map(color => (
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
                </Section>

                <Section title="Hesap" icon={SettingsIcon}>
                  <Button 
                    variant="primary" 
                    className="w-full bg-red-500 hover:bg-red-600 text-text-primary gap-2"
                    onClick={logout}
                  >
                    <LogOut size={18} /> {t('logout') || 'Oturumu Kapat'}
                  </Button>
                </Section>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1">
                {(activeTab === 'posts' ? DEMO_POSTS.filter(p => p.userId === user.id) : DEMO_POSTS.filter(p => user.savedPosts.includes(p.id))).map(post => (
                  <div key={post.id} className="aspect-square bg-text-primary/5 flex items-center justify-center text-text-primary/20">
                    {post.media ? <img src={post.media} className="w-full h-full object-cover" /> : post.content.substring(0, 10)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

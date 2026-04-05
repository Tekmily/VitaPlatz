import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { X, MapPin, Calendar, Trophy, Star, Shield, Activity, Settings as SettingsIcon, LogOut, Moon, Sun, Bell, Lock, PlayCircle, Brain, History, CreditCard } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button } from './UI';
import { cn } from '@/lib/utils';
import { DEMO_POSTS, DEMO_COURTS, LanguageCode, LANGUAGES, Transaction } from '@/types';
import { AIScoutContent } from './AIScout';
import { AdminPanel } from './AdminPanel';

interface UserProfileProps {
  user: any;
  onClose: () => void;
  initialTab?: 'posts' | 'saved' | 'admin' | 'settings' | 'history' | 'ai-scout';
}

export const UserProfile: React.FC<UserProfileProps> = ({ user: initialUser, onClose, initialTab = 'posts' }) => {
  const containerRef = useRef(null);
  const { showToast, currentUser, followUser, unfollowUser, t, logout, settings, updateSetting, language, setLanguage, accentColor, setAccentColor, setActiveOverlay, setActiveTab: setGlobalTab, updateCurrentUser, isSidebarCollapsed } = useAppContext();
  const [user, setUser] = React.useState(initialUser);
  const [activeTab, setActiveTab] = React.useState<'posts' | 'saved' | 'admin' | 'settings' | 'history' | 'ai-scout'>(initialTab);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editData, setEditData] = React.useState({
    name: user.name,
    username: user.username,
    bio: user.bio,
    location: user.location,
    motto: user.motto || 'Hayallerinin peşinden git! ⚽',
    avatar: user.avatar,
    cover: user.cover || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80'
  });

  const y = useMotionValue(0);
  // Allow dragging up to the top of the screen (e.g., -100vh), keeping the bottom fixed.
  const height = useTransform(y, [0, -window.innerHeight + 200], ['50vh', 'calc(100vh - 32px)']);
  const opacity = useTransform(y, [0, -200], [1, 0.5]);

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.y > 150) {
      onClose();
    }
  };

  const isFollowing = currentUser.following.includes(user.id);
  const isOwnProfile = currentUser.id === user.id;
  const isManagementVisible = isOwnProfile && (user.role === 'admin' || user.role === 'owner');

  const handleSave = () => {
    const updatedUser = { ...user, ...editData };
    setUser(updatedUser);
    if (isOwnProfile) {
      updateCurrentUser(editData);
    }
    setIsEditing(false);
    showToast('Profil güncellendi!');
  };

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
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "fixed inset-0 bg-bg-primary/80 z-50 flex items-end p-4 backdrop-blur-sm",
        isSidebarCollapsed ? "justify-center" : "justify-end md:pl-64"
      )}
    >
      <motion.div
        drag="y"
        dragConstraints={containerRef}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        style={{ y, height }}
        initial={{ y: 0 }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="glass cut-corner w-full max-w-5xl overflow-hidden flex flex-col shadow-2xl mr-0 md:mr-4 md:ml-4"
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 absolute top-0 z-10 cursor-grab active:cursor-grabbing">
          <div className="w-12 h-1 bg-white/10 rounded-full" />
        </div>

        {/* Header Cover */}
        <div className="relative h-48 shrink-0 group">
          <img 
            src={isEditing ? editData.cover : editData.cover} 
            className="w-full h-full object-cover" 
            alt="cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {isEditing && (
            <button 
              className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => showToast('Kapak fotoğrafı yükleme yakında!')}
            >
              Kapağı Değiştir
            </button>
          )}

          <button 
            onClick={onClose}
            className="absolute top-4 left-4 w-8 h-8 bg-black/40 backdrop-blur-md hover:bg-black/60 rounded-lg flex items-center justify-center transition-colors z-10"
          >
            <X size={16} />
          </button>

          {/* Avatar Overlay */}
          <div className="absolute bottom-4 left-6 z-20">
            <div className="relative group">
              <Avatar src={isEditing ? editData.avatar : editData.avatar} size="xl" className="border-4 border-[#0a0a0a] shadow-2xl" />
              {isEditing && (
                <button 
                  className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center text-[10px] font-black text-white uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => showToast('Profil fotoğrafı yükleme yakında!')}
                >
                  Değiştir
                </button>
              )}
            </div>
          </div>

          {/* Motto & Short Data in Cover */}
          <div className="absolute top-4 right-4 text-right max-w-[200px]">
            {isEditing ? (
              <textarea
                value={editData.motto}
                onChange={e => setEditData({...editData, motto: e.target.value})}
                className="bg-black/40 border border-white/10 rounded-lg p-2 text-[10px] text-white font-bold italic w-full resize-none outline-none focus:border-lime-primary"
                rows={2}
              />
            ) : (
              <p className="text-[10px] text-white font-bold italic drop-shadow-lg leading-tight">
                "{editData.motto}"
              </p>
            )}
            <div className="mt-2 flex flex-col items-end gap-1">
              <span className="text-[8px] font-black text-lime-primary uppercase tracking-widest bg-black/40 px-2 py-0.5 rounded-full border border-lime-primary/20">
                PRO ATHLETE
              </span>
              <span className="text-[8px] font-black text-white/60 uppercase tracking-widest bg-black/40 px-2 py-0.5 rounded-full border border-white/10">
                {user.level} • {user.branch}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pb-safe">
          <div className="px-6 pt-6">
            {/* User Info - Adjusted margin */}
            <div className="flex justify-between items-end mb-4">
              <div className="w-24" /> {/* Spacer for avatar */}
              <div className="flex gap-2 mb-2">
                {!isOwnProfile && (
                  <>
                    <Button variant="secondary" className="px-6 rounded-xl font-black text-xs uppercase" onClick={() => showToast('Mesajlaşma yakında!')}>Mesaj</Button>
                    <Button 
                      className={cn("px-6 rounded-xl font-black text-xs uppercase", isFollowing ? "bg-red-500 hover:bg-red-600" : "bg-lime-primary")} 
                      onClick={handleFollow}
                    >
                      {isFollowing ? 'Takibi Bırak' : 'Takip Et'}
                    </Button>
                  </>
                )}
                {isOwnProfile && (
                  isEditing ? (
                    <div className="flex gap-2">
                      <Button variant="secondary" className="px-6 rounded-xl font-black text-xs uppercase" onClick={() => setIsEditing(false)}>İptal</Button>
                      <Button className="px-6 rounded-xl font-black text-xs uppercase" onClick={handleSave}>Kaydet</Button>
                    </div>
                  ) : (
                    <Button variant="outline" className="px-6 rounded-xl font-black text-xs uppercase border-white/10" onClick={() => setIsEditing(true)}>Düzenle</Button>
                  )
                )}
              </div>
            </div>

            <div className="mb-6">
              {isEditing ? (
                <div className="space-y-3">
                  <input 
                    value={editData.name}
                    onChange={e => setEditData({...editData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm font-bold outline-none focus:border-lime-primary"
                    placeholder="Ad Soyad"
                  />
                  <input 
                    value={editData.username}
                    onChange={e => setEditData({...editData, username: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-lime-primary"
                    placeholder="Kullanıcı Adı"
                  />
                  <textarea 
                    value={editData.bio}
                    onChange={e => setEditData({...editData, bio: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-lime-primary h-24 resize-none"
                    placeholder="Biyografi"
                  />
                  <input 
                    value={editData.location}
                    onChange={e => setEditData({...editData, location: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-lime-primary"
                    placeholder="Konum"
                  />
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-black flex items-center gap-2 tracking-tighter italic uppercase">
                    {editData.name}
                    {user.isVerified && <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white">✓</div>}
                  </h2>
                  <div className="text-white/40 font-bold text-sm">@{editData.username}</div>
                  
                  <div className="flex items-center gap-4 text-[10px] text-white/40 font-bold uppercase tracking-widest mt-3">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {editData.location}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> Joined 2023</span>
                    {isOwnProfile && (
                      <button 
                        onClick={() => { onClose(); setGlobalTab(8); }}
                        className="flex items-center gap-1 text-lime-primary font-black hover:underline"
                      >
                        <CreditCard size={12} /> {user.VtCoinBalance} VtCoin
                      </button>
                    )}
                  </div>
                  
                  <p className="text-sm mt-4 text-white/60 leading-relaxed max-w-lg italic">
                    {editData.bio}
                  </p>

                  {/* Follow/Following Info */}
                  <div className="flex gap-6 mt-6 text-[10px] font-black uppercase tracking-widest">
                    <div className="cursor-pointer hover:text-lime-primary transition-colors">
                      <span className="text-white text-base mr-1">{user.following.length}</span> <span className="text-white/20">TAKİP</span>
                    </div>
                    <div className="cursor-pointer hover:text-lime-primary transition-colors">
                      <span className="text-white text-base mr-1">{user.followers.length}</span> <span className="text-white/20">TAKİPÇİ</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Tabs */}
            <div className="flex border-b border-text-primary/10 mb-4 overflow-x-auto no-scrollbar">
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'posts' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                onClick={() => setActiveTab('posts')}
              >
                {t('posts')}
              </button>
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'saved' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                onClick={() => setActiveTab('saved')}
              >
                {t('saved')}
              </button>
              {isOwnProfile && (
                <>
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'history' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                    onClick={() => setActiveTab('history')}
                  >
                    Hesap Geçmişi
                  </button>
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'ai-scout' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                    onClick={() => setActiveTab('ai-scout')}
                  >
                    AI Scout
                  </button>
                  {isManagementVisible && (
                    <button 
                      className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'admin' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                      onClick={() => setActiveTab('admin')}
                    >
                      Saha Sahibi Paneli
                    </button>
                  )}
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'settings' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                    onClick={() => setActiveTab('settings')}
                  >
                    {t('settings')}
                  </button>
                </>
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
            ) : activeTab === 'history' ? (
              <div className="space-y-4 pb-20">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <History size={20} className="text-lime-primary" />
                  İşlem Geçmişi
                </h3>
                <div className="space-y-2">
                  {user.transactions?.map((tx: Transaction) => (
                    <div key={tx.id} className="glass p-4 rounded-2xl flex items-center justify-between border border-text-primary/5">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          tx.type === 'deposit' ? "bg-lime-primary/10 text-lime-primary" : "bg-red-500/10 text-red-500"
                        )}>
                          {tx.type === 'deposit' ? <CreditCard size={18} /> : <History size={18} />}
                        </div>
                        <div>
                          <div className="font-bold text-sm">{tx.description}</div>
                          <div className="text-[10px] text-text-primary/40">{new Date(tx.timestamp).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className={cn("font-bold", tx.amount > 0 ? "text-lime-primary" : "text-red-500")}>
                        {tx.amount > 0 ? '+' : ''}{tx.amount} VtC
                      </div>
                    </div>
                  ))}
                  {(!user.transactions || user.transactions.length === 0) && (
                    <div className="text-center py-12 text-text-primary/20 italic">Henüz işlem bulunmuyor.</div>
                  )}
                </div>
              </div>
            ) : activeTab === 'ai-scout' ? (
              <div className="pb-20">
                <div className="glass p-6 rounded-3xl border border-lime-primary/20">
                  <AIScoutContent />
                </div>
              </div>
            ) : activeTab === 'admin' ? (
              <div className="pb-20">
                <AdminPanel type="court" data={user} />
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

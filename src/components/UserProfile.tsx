import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { X, MapPin, Calendar, Trophy, Star, Shield, Activity, Settings as SettingsIcon, LogOut, Moon, Sun, Bell, Lock, PlayCircle, Brain, History, CreditCard, UserPlus, UserCheck } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button, Input, Textarea, Select, Toggle } from './ui/UI';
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
  const { showToast, currentUser, followUser, unfollowUser, t, logout, settings, updateSetting, language, setLanguage, accentColor, setAccentColor, setActiveOverlay, setActiveTab: setGlobalTab, updateCurrentUser, isSidebarCollapsed, activeProfileTab, setActiveProfileTab } = useAppContext();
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

  const isFollowing = currentUser.following.includes(user.id);
  const isOwnProfile = currentUser.id === user.id;
  const isManagementVisible = isOwnProfile && (user.role === 'admin' || user.role === 'owner');

  useEffect(() => {
    if (activeProfileTab) {
      setActiveTab(activeProfileTab as any);
    }
  }, [activeProfileTab]);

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

  const ToggleRow = ({ label, description, checked, onChange }: any) => (
    <div className="flex items-center justify-between">
      <div>
        <div className="font-medium">{label}</div>
        {description && <div className="text-xs text-text-primary/40 mt-1">{description}</div>}
      </div>
      <Toggle checked={checked} onChange={() => { onChange(); showToast('Ayar güncellendi'); }} />
    </div>
  );

  const Section = ({ title, icon: Icon, children }: any) => (
    <div className="mb-8">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary/80">
        <Icon size={20} className="text-lime-primary" />
        {title}
      </h3>
      <div className="space-y-4 bg-text-primary/5 cut-corner p-4">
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
      className="modal-overlay"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="modal-content w-full h-full"
      >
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
              onClick={() => {
                const sportsImages = [
                  '1574629810360-7efbbe195018', // Football
                  '1504450758481-7338eba7524a', // Basketball
                  '1595435934249-5df7ed86e1c0', // Tennis
                  '1599058917212-d750089bc07e', // MMA
                  '1552674605-db6ffd4faceb', // Running
                  '1554068865-24ce3e1325fe', // Volleyball
                  '1530541930197-ff16ac968b0e'  // Swimming
                ];
                const randomImage = sportsImages[Math.floor(Math.random() * sportsImages.length)];
                const newCover = `https://images.unsplash.com/photo-${randomImage}?auto=format&fit=crop&w=1200&q=80`;
                setEditData({...editData, cover: newCover});
                showToast('Kapak fotoğrafı güncellendi!');
              }}
            >
              Kapağı Değiştir
            </button>
          )}

          <Button 
            variant="glass"
            size="icon"
            onClick={onClose}
            className="absolute top-4 left-4 w-8 h-8 z-10"
          >
            <X size={16} />
          </Button>

          {/* Avatar Overlay */}
          <div className="absolute -bottom-16 left-8 z-20">
            <div className="relative group">
              <Avatar 
                src={isEditing ? editData.avatar : editData.avatar} 
                size="xl" 
                cut={true}
                className="w-32 h-32 border-none shadow-2xl" 
              />
              {isEditing && (
                <button 
                  className="absolute inset-0 cut-corner bg-black/40 flex items-center justify-center text-[10px] font-black text-white uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => {
                    const newAvatar = `https://i.pravatar.cc/150?u=${Math.random()}`;
                    setEditData({...editData, avatar: newAvatar});
                    showToast('Profil fotoğrafı güncellendi!');
                  }}
                >
                  Değiştir
                </button>
              )}
            </div>
            {isOwnProfile && !isEditing && (
              <Button 
                variant="secondary"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="mt-2 flex items-center gap-1.5 px-3 py-1.5 bg-text-primary/5 hover:bg-text-primary/10 rounded-lg transition-all group border-none"
              >
                <SettingsIcon size={12} className="text-text-primary/40 group-hover:text-lime-primary transition-colors" />
                <span className="text-[10px] font-bold text-text-primary/60 whitespace-nowrap">Kullanıcı bilgilerini ve fotoğraflarını düzenle</span>
              </Button>
            )}
          </div>

          {/* Motto & Short Data in Cover */}
          <div className="absolute top-4 right-4 text-right max-w-[150px] sm:max-w-[200px] z-20">
            {isEditing ? (
              <textarea
                value={editData.motto}
                onChange={e => setEditData({...editData, motto: e.target.value})}
                className="bg-black/60 border border-white/20 rounded-xl p-2 text-[10px] text-white font-bold italic w-full resize-none outline-none focus:border-lime-primary backdrop-blur-md"
                rows={2}
              />
            ) : (
              <div className="bg-black/40 backdrop-blur-md rounded-xl p-2 shadow-2xl">
                <p className="text-[10px] text-white font-bold italic leading-tight">
                  "{editData.motto}"
                </p>
              </div>
            )}
            <div className="mt-2 flex flex-col items-end gap-1">
              <span className="text-[8px] font-black text-lime-primary uppercase tracking-widest bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-lime-primary/30 shadow-lg">
                PRO ATHLETE
              </span>
              <span className="text-[8px] font-black text-white/80 uppercase tracking-widest bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg shadow-lg">
                {user.level} • {user.branch}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pb-safe">
          <div className="px-6 pt-6">
            {/* User Info - Adjusted margin */}
            <div className="flex justify-between items-start mb-4">
              <div className="w-32" /> {/* Spacer for avatar */}
              <div className="flex flex-col items-start gap-4">
                <div className="flex gap-2">
                  {!isOwnProfile && (
                    <>
                      <Button 
                        variant="glass" 
                        className="px-6 py-4 font-black uppercase tracking-widest shadow-lg shadow-lime-primary/20" 
                        onClick={() => showToast('Mesajlaşma yakında!')}
                      >
                        Mesaj
                      </Button>
                      <Button 
                        variant="glass"
                        className={cn(
                          "w-12 h-12 p-0 flex items-center justify-center font-black uppercase tracking-widest shadow-lg shadow-lime-primary/20", 
                          isFollowing ? "text-red-500 border-red-500/30" : "text-lime-primary border-lime-primary/30"
                        )} 
                        onClick={handleFollow}
                      >
                        {isFollowing ? <UserCheck size={20} /> : <UserPlus size={20} />}
                      </Button>
                      <Button 
                        variant="glass"
                        className="w-12 h-12 p-0 flex items-center justify-center font-black uppercase tracking-widest shadow-lg shadow-lime-primary/20 text-lime-primary border-lime-primary/30" 
                        onClick={() => setActiveTab('ai-scout')}
                      >
                        <Brain size={20} />
                      </Button>
                    </>
                  )}
                  {isOwnProfile && isEditing && (
                    <div className="flex gap-2">
                      <Button variant="glass" className="px-6 py-4" onClick={() => setIsEditing(false)}>İptal</Button>
                      <Button variant="glass" className="px-6 py-4" onClick={handleSave}>Kaydet</Button>
                    </div>
                  )}
                </div>

                {!isEditing && (
                  <div className="text-left w-full">
                    <div className="flex items-center justify-start gap-2">
                      <h2 className="text-3xl font-black tracking-tighter italic uppercase leading-none">
                        {editData.name}
                      </h2>
                      {user.isVerified && (
                        <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white shadow-lg shadow-blue-500/20">
                          ✓
                        </div>
                      )}
                    </div>
                    <div className="text-lime-primary font-black text-sm mt-1">@{editData.username}</div>
                  </div>
                )}
              </div>
            </div>

            <div className="mb-6">
              {isEditing ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-2">Ad Soyad</label>
                      <Input 
                        value={editData.name}
                        onChange={e => setEditData({...editData, name: e.target.value})}
                        placeholder="Ad Soyad"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-2">Kullanıcı Adı</label>
                      <Input 
                        value={editData.username}
                        onChange={e => setEditData({...editData, username: e.target.value})}
                        placeholder="Kullanıcı Adı"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-2">Konum</label>
                      <Input 
                        value={editData.location}
                        onChange={e => setEditData({...editData, location: e.target.value})}
                        placeholder="Konum"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-2">Biyografi</label>
                    <Textarea 
                      value={editData.bio}
                      onChange={e => setEditData({...editData, bio: e.target.value})}
                      className="h-[188px]"
                      placeholder="Biyografi"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-text-primary/40 font-bold uppercase tracking-widest mt-4">
                    <span className="flex items-center gap-1.5 bg-text-primary/5 px-2 py-1 rounded-lg"><MapPin size={12} className="text-lime-primary" /> {editData.location}</span>
                    <span className="flex items-center gap-1.5 bg-text-primary/5 px-2 py-1 rounded-lg"><Calendar size={12} className="text-lime-primary" /> Joined 2023</span>
                    {isOwnProfile && (
                      <button 
                        onClick={() => { onClose(); setGlobalTab(8); }}
                        className="flex items-center gap-1.5 bg-lime-primary/10 px-2 py-1 rounded-lg text-lime-primary font-black hover:bg-lime-primary/20 transition-all"
                      >
                        <CreditCard size={12} /> {user.VtCoinBalance} VtCoin
                      </button>
                    )}
                  </div>
                  
                  <div className="relative mt-6">
                    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-lime-primary/20 rounded-full" />
                    <p className="text-sm text-text-primary/60 leading-relaxed max-w-2xl italic pl-2">
                      {editData.bio}
                    </p>
                  </div>

                  {/* Follow/Following Info */}
              <div className="flex gap-6 mt-6 text-[10px] font-black uppercase tracking-widest">
                <Button variant="ghost" className="p-0 h-auto hover:text-lime-primary transition-colors border-none">
                  <span className="text-text-primary text-base mr-1">{user.following.length}</span> <span className="text-text-primary/20">TAKİP</span>
                </Button>
                <Button variant="ghost" className="p-0 h-auto hover:text-lime-primary transition-colors border-none">
                  <span className="text-text-primary text-base mr-1">{user.followers.length}</span> <span className="text-text-primary/20">TAKİPÇİ</span>
                </Button>
              </div>
                </>
              )}
            </div>

            {/* Tabs */}
            <div className="flex border-b border-text-primary/10 mb-4 overflow-x-auto no-scrollbar">
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'posts' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                onClick={() => { setActiveTab('posts'); setActiveProfileTab('posts'); }}
              >
                {t('posts')}
              </button>
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'saved' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                onClick={() => { setActiveTab('saved'); setActiveProfileTab('saved'); }}
              >
                {t('saved')}
              </button>
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'ai-scout' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                onClick={() => { setActiveTab('ai-scout'); setActiveProfileTab('ai-scout'); }}
              >
                AI Scout
              </button>
              {isOwnProfile && (
                <>
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'history' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                    onClick={() => { setActiveTab('history'); setActiveProfileTab('history'); }}
                  >
                    Hesap Geçmişi
                  </button>
                  {isManagementVisible && (
                    <button 
                      className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'admin' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                      onClick={() => { setActiveTab('admin'); setActiveProfileTab('admin'); }}
                    >
                      Saha Sahibi Paneli
                    </button>
                  )}
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'settings' ? "border-lime-primary text-lime-primary" : "border-transparent text-text-primary/40")}
                    onClick={() => { setActiveTab('settings'); setActiveProfileTab('settings'); }}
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
                            "py-2 cut-corner text-xs font-bold border transition-all",
                            settings.theme === t ? "bg-lime-primary/20 border-lime-primary text-lime-primary" : "bg-text-primary/5 border-text-primary/10 text-text-primary/40 hover:bg-text-primary/10"
                          )}
                        >
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <ToggleRow 
                    label="Animasyonlar" 
                    checked={settings.animations} 
                    onChange={() => updateSetting('animations', !settings.animations)} 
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
                    <Select 
                      value={language}
                      onChange={(e) => { setLanguage(e.target.value as LanguageCode); showToast('Dil güncellendi'); }}
                    >
                      <option value="TR">Türkçe</option>
                      <option value="EN">English</option>
                      <option value="DE">Deutsch</option>
                      <option value="ES">Español</option>
                      <option value="FR">Français</option>
                      <option value="RU">Русский</option>
                      <option value="AR">العربية</option>
                      <option value="ZH">中文</option>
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

                <Section title="Hesap" icon={SettingsIcon}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Hesap Geçmişi</div>
                      <div className="text-xs text-text-primary/40 mt-1">Tüm işlemlerinizi ve hareketlerinizi görüntüleyin</div>
                    </div>
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="rounded-lg"
                      onClick={() => setActiveTab('history')}
                    >
                      Görüntüle
                    </Button>
                  </div>
                  <div className="h-px bg-text-primary/10 my-4" />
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
                <div className="glass p-6 rounded-3xl">
                  <AIScoutContent />
                </div>
              </div>
            ) : activeTab === 'admin' ? (
              <div className="pb-20">
                <AdminPanel type="court" data={user} />
              </div>
            ) : (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-1">
                {(activeTab === 'posts' ? DEMO_POSTS.filter(p => p.userId === user.id) : DEMO_POSTS.filter(p => user.savedPosts.includes(p.id))).map(post => (
                  <div 
                    key={post.id} 
                    className="aspect-square bg-text-primary/5 flex items-center justify-center text-text-primary/20 relative overflow-hidden transition-transform duration-300 active:scale-[1.5] active:z-50 active:shadow-2xl active:rounded-lg cursor-pointer origin-center"
                  >
                    {post.media ? <img src={post.media} className="w-full h-full object-cover" /> : <span className="text-[8px] p-1 text-center">{post.content.substring(0, 20)}</span>}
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

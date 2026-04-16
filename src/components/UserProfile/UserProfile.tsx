/**
 * PURPOSE:
 * Kullanıcı profilini, ayarlarını, geçmişini ve diğer kişisel verilerini gösteren ve yöneten ana bileşen.
 * 
 * WHY:
 * Kullanıcıların kendi profillerini düzenlemeleri, diğer kullanıcıların profillerini incelemeleri,
 * uygulama ayarlarını (tema, dil vb.) değiştirmeleri ve geçmiş işlemlerini görmeleri için gereklidir.
 * 
 * HOW:
 * - `user` prop'u ile gösterilecek kullanıcı verisini alır.
 * - `activeTab` state'i ile profil içindeki alt sekmeleri (Gönderiler, Ayarlar, Geçmiş vb.) yönetir.
 * - Kendi profili ise düzenleme (`isEditing`) modunu aktif edebilir.
 * - `AppContext` üzerinden global state güncellemelerini (örn. tema rengi) tetikler.
 * 
 * CONTEXT:
 * Uygulamanın herhangi bir yerinden bir kullanıcı profiline tıklandığında tam ekran overlay olarak açılır.
 */
import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, Trophy, Star, Shield, Activity, Settings as SettingsIcon, LogOut, Moon, Sun, Bell, Lock, PlayCircle, Brain, History, CreditCard, UserPlus, UserCheck, Copy, Trash2, PauseCircle, Handshake, Send, Edit2, Check, Heart, MessageCircle, Share2, Palette, Download, RefreshCcw, Flame, Zap, Clock, Camera, MessageSquare } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button, Input, Textarea, Select, Toggle } from '../ui/UI';
import { ClubLogo } from '../ui/ClubLogo';
import { cn, isVideoUrl, formatNumber } from '@/lib/utils';
import { DEMO_POSTS, DEMO_COURTS, LanguageCode, LANGUAGES, Transaction, DEMO_USERS, DEMO_CLUBS } from '@/types';
import { AIScoutContent } from '../AIScout/AIScout';
import { PlatzAdmin } from '../PlatzAdmin/PlatzAdmin';
import { TrophyCabinet } from './TrophyCabinet';
import { AccountHistoryModal } from './AccountHistoryModal';
import { ReviewModal } from './ReviewModal';
import { ScoutCard } from '../ScoutCard/ScoutCard';
import { PlayerCard } from '../PlayerCard/PlayerCard';
import { THEME_COLORS, SPORTS_DATA } from '@/constants';
import { SPORT_ROLES } from '@/constants/roles';

interface UserProfileProps {
  user: any;
  onClose: () => void;
  initialTab?: 'posts' | 'saved' | 'admin' | 'settings' | 'history' | 'ai-scout' | 'bookings' | 'health' | 'player-card';
}

/**
 * PURPOSE:
 * Kullanıcı profil bileşeni.
 */
export const UserProfile: React.FC<UserProfileProps> = ({ user: initialUser, onClose, initialTab = 'posts' }) => {
  const { showToast, currentUser, followUser, unfollowUser, t, logout, settings, updateSetting, language, setLanguage, accentColor, setAccentColor, setActiveOverlay, setActiveTab: setGlobalTab, updateCurrentUser, isSidebarCollapsed, setActiveProfileTab, bookings, cancelBooking, setActivePostId, createMateGroup, notifications, clearAllNotifications, markNotificationAsRead, posts, setActiveClubId, addUserReview, deleteUserReview } = useAppContext();
  const [user, setUser] = React.useState(initialUser);
  const [activeTab, setActiveTab] = React.useState<'posts' | 'saved' | 'admin' | 'settings' | 'history' | 'ai-scout' | 'bookings' | 'mates' | 'notifications' | 'card' | 'health' | 'player-card' | 'followed-clubs' | 'reviews'>(initialTab as any);
  const [isEditing, setIsEditing] = React.useState(false);
  const [sportSearch, setSportSearch] = React.useState('');

  /**
   * PURPOSE:
   * Holds the temporary data for the user profile during editing.
   * 
   * WHY:
   * Allows users to modify their profile information without immediately
   * affecting the global state until they save their changes.
   */
  const [editData, setEditData] = React.useState({
    name: user.name,
    username: user.username,
    bio: user.bio,
    location: user.location,
    motto: user.motto || 'Hayallerinin peşinden git! ⚽',
    avatar: user.avatar,
    cover: user.cover || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    extraDetails: user.extraDetails,
    sportRole: user.sportRole,
    branch: user.branch,
    lookingForMates: user.lookingForMates || []
  });
  const [followModalType, setFollowModalType] = React.useState<'followers' | 'following' | null>(null);
  const [cancellingBookingId, setCancellingBookingId] = React.useState<string | null>(null);
  const [showColorPicker, setShowColorPicker] = React.useState(false);
  const [showHistoryModal, setShowHistoryModal] = React.useState(false);
  const [showReviewModal, setShowReviewModal] = React.useState(false);

  const isFollowing = currentUser.following?.includes(user.id);
  const isOwnProfile = currentUser.id === user.id;
  const displayUser = isOwnProfile ? currentUser : user;
  const isManagementVisible = isOwnProfile && (displayUser.role === 'admin' || displayUser.role === 'owner');

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab as any);
    }
  }, [initialTab]);

  const handleSave = () => {
    const updatedUser = { ...user, ...editData };
    setUser(updatedUser);
    if (isOwnProfile) {
      updateCurrentUser(editData);
    }
    setIsEditing(false);
    showToast('Profil güncellendi!');
  };

  /**
   * PURPOSE:
   * Takip et/Takipten çık eylemini yönetir.
   * 
   * HOW:
   * - `isFollowing` state'ine göre `followUser` veya `unfollowUser` çağrılır.
   * - Kendi profili değilse, görüntülenen kullanıcının takipçi sayısını anlık günceller.
   */
  const handleFollow = () => {
    if (isFollowing) {
      unfollowUser(displayUser.id);
      if (!isOwnProfile) {
        setUser(prev => ({ ...prev, followers: prev.followers.filter(id => id !== currentUser.id) }));
      }
    } else {
      followUser(displayUser.id);
      if (!isOwnProfile) {
        setUser(prev => ({ ...prev, followers: [...prev.followers, currentUser.id] }));
      }
    }
  };

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cover') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === 'avatar') {
          setEditData({...editData, avatar: result});
          showToast('Profil fotoğrafı güncellendi!');
        } else if (type === 'cover') {
          setEditData({...editData, cover: result});
          showToast('Kapak fotoğrafı güncellendi!');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const ToggleRow = ({ label, description, checked, onChange }: any) => (
    <div className="flex items-center justify-between logo-style-item">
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
        <Icon size={20} style={{ color: accentColor }} />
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
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        {/* Header Cover */}
        <div className="relative h-48 shrink-0 group">
          <input 
            type="file" 
            ref={coverInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={(e) => handleFileChange(e, 'cover')} 
          />
          <img 
            src={editData.cover} 
            className="w-full h-full object-cover" 
            alt="cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {isEditing && (
            <button 
              className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => coverInputRef.current?.click()}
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
          <div className="absolute -bottom-4 left-8 z-20">
            <div className="relative group">
              <input 
                type="file" 
                ref={avatarInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={(e) => handleFileChange(e, 'avatar')} 
              />
              <Avatar 
                src={editData.avatar} 
                size="xl" 
                cut={true}
                className="w-32 h-32 border-none shadow-2xl" 
                roleEmoji={user.role === 'admin' ? '🛡️' : SPORT_ROLES[user.branch as keyof typeof SPORT_ROLES]?.find(r => r.name === user.sportRole)?.emoji}
                roleName={user.role === 'admin' ? 'Admin' : user.sportRole}
              />
              {isEditing && (
                <button 
                  className="absolute inset-0 cut-corner bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-[10px] font-black text-white uppercase tracking-tighter transition-all hover:bg-black/80 z-30"
                  onClick={(e) => {
                    e.stopPropagation();
                    avatarInputRef.current?.click();
                  }}
                >
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mb-1">
                    <Camera size={14} />
                  </div>
                  Fotoğrafı<br/>Değiştir
                </button>
              )}
            </div>
          </div>

          {/* Motto & Short Data in Cover */}
          <div className="absolute top-4 right-4 flex flex-col items-end gap-3 z-30">
            <div className="flex items-center gap-2">
              {/* Action Buttons (Moved from fixed position) */}
              {!isOwnProfile && (
                <div className="flex items-center gap-2">
                  <Button 
                    variant="primary" 
                    className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg logo-style-button !rounded-full" 
                    style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                    onClick={() => showToast('Mesajlaşma yakında!')}
                    title="Mesaj"
                  >
                    <Send size={14} />
                  </Button>
                  <Button 
                    variant={isFollowing ? "secondary" : "primary"}
                    className={cn(
                      "h-8 px-4 flex items-center justify-center shadow-lg logo-style-button cut-corner font-black text-[10px] uppercase tracking-widest", 
                      isFollowing ? "bg-red-500/20 text-red-500 border-red-500/30" : ""
                    )} 
                    style={!isFollowing ? { backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` } : {}}
                    onClick={handleFollow}
                  >
                    {isFollowing ? (
                      <>
                        <UserCheck size={14} className="mr-2" />
                        Takibi Bırak
                      </>
                    ) : (
                      <>
                        <UserPlus size={14} className="mr-2" />
                        Takip Et
                      </>
                    )}
                  </Button>
                  <Button 
                    variant="primary"
                    className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg logo-style-button !rounded-full" 
                    style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                    onClick={() => setActiveTab('ai-scout')}
                    title="AI Scout"
                  >
                    <Brain size={14} />
                  </Button>
                  <Button 
                    variant="primary"
                    className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg logo-style-button !rounded-full" 
                    style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                    onClick={() => setShowReviewModal(true)}
                    title="Değerlendir"
                  >
                    <Star size={14} />
                  </Button>
                  {user.lookingForMates && user.lookingForMates.some(l => l.isEnabled) && (
                    <Button 
                      variant="primary"
                      className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg logo-style-button !rounded-full" 
                      style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                      onClick={() => showToast('Davet gönderildi!')}
                      title="Davet Et"
                    >
                      <Handshake size={14} />
                    </Button>
                  )}
                </div>
              )}
            </div>

            <div className="text-right max-w-[150px] sm:max-w-[200px]">
              {isEditing ? (
                <textarea
                  value={editData.motto}
                  onChange={e => setEditData({...editData, motto: e.target.value})}
                  className="bg-black/60 border border-white/20 rounded-xl p-2 text-[10px] text-white font-bold italic w-full resize-none outline-none backdrop-blur-md transition-colors"
                  style={{ outlineColor: accentColor }}
                  rows={2}
                />
              ) : (
                <div className="logo-style-overlay p-2 shadow-2xl">
                  <p className="text-[10px] text-white font-bold italic leading-tight">
                    "{editData.motto}"
                  </p>
                </div>
              )}
              <div className="mt-2 flex flex-col items-end gap-1">
                <span 
                  className="text-[8px] font-black uppercase tracking-widest bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border shadow-lg"
                  style={{ color: accentColor, borderColor: `${accentColor}4d` }}
                >
                  PRO ATHLETE
                </span>
                <span className="text-[8px] font-black text-white/80 uppercase tracking-widest bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg shadow-lg">
                  {user.level} • {user.branch} {user.sportRole && SPORT_ROLES[user.branch as keyof typeof SPORT_ROLES]?.find(r => r.name === user.sportRole)?.emoji}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pb-safe">
          <div className="px-6 pt-6">
            {/* User Info - Adjusted margin */}
            <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-6">
              <div className="flex flex-col items-start gap-4 flex-1 w-full">
                <div className="text-left w-full relative">
                  {isEditing ? (
                    <div className="space-y-3 max-w-md">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">Ad Soyad</label>
                        <Input 
                          value={editData.name}
                          onChange={e => setEditData({...editData, name: e.target.value})}
                          className="text-xl font-black italic uppercase h-10"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">Kullanıcı Adı</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-black text-text-primary/40">@</span>
                          <Input 
                            value={editData.username}
                            onChange={e => setEditData({...editData, username: e.target.value})}
                            className="pl-7 text-sm font-black h-9"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">Konum</label>
                        <Input 
                          value={editData.location}
                          onChange={e => setEditData({...editData, location: e.target.value})}
                          className="text-xs h-8"
                        />
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button 
                          variant="primary" 
                          size="sm" 
                          className="h-8 px-4 cut-corner text-[10px] font-black uppercase tracking-widest"
                          onClick={handleSave}
                        >
                          Kaydet
                        </Button>
                        <Button 
                          variant="glass" 
                          size="sm" 
                          className="h-8 px-4 cut-corner text-[10px] font-black uppercase tracking-widest"
                          onClick={() => setIsEditing(false)}
                        >
                          İptal
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h2 className="text-3xl font-black tracking-tighter italic uppercase leading-none">
                              {editData.name}
                            </h2>
                            {user.isVerified && (
                              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white shadow-lg shadow-blue-500/20">
                                ✓
                              </div>
                            )}
                          </div>
                          {displayUser.trustScore && (
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex items-center gap-1 bg-black/20 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
                                <Star size={12} className="text-yellow-400 fill-yellow-400" />
                                <span className="text-[10px] font-black text-white">{displayUser.trustScore.averageRating}</span>
                              </div>
                              <div 
                                className="flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[9px] font-black uppercase tracking-widest shadow-lg"
                                style={{ 
                                  backgroundColor: displayUser.trustScore.score >= 80 ? `${accentColor}22` : displayUser.trustScore.score >= 60 ? 'rgba(234, 179, 8, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                  color: displayUser.trustScore.score >= 80 ? accentColor : displayUser.trustScore.score >= 60 ? '#eab308' : '#ef4444',
                                  borderColor: displayUser.trustScore.score >= 80 ? `${accentColor}44` : displayUser.trustScore.score >= 60 ? 'rgba(234, 179, 8, 0.3)' : 'rgba(239, 68, 68, 0.3)'
                                }}
                              >
                                <Shield size={10} />
                                {displayUser.trustScore.badge} ({displayUser.trustScore.score}%)
                              </div>
                            </div>
                          )}
                        </div>
                        {user.id === currentUser.id && (
                          <Button 
                            variant="glass" 
                            size="icon" 
                            className="w-[30px] h-[30px] cut-corner flex items-center justify-center p-0 text-black shadow-lg" 
                            style={{ backgroundColor: accentColor }}
                            onClick={() => setIsEditing(true)}
                          >
                            <Edit2 size={16} />
                          </Button>
                        )}
                      </div>
                      <div className="font-black text-sm mt-1" style={{ color: accentColor }}>@{editData.username}</div>
                      <div className="flex items-center gap-1 text-[10px] text-text-primary/40 mt-1 uppercase font-bold tracking-widest">
                        <MapPin size={10} /> {editData.location}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-6">
              {isEditing ? (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">Biyografi</label>
                    <Textarea 
                      value={editData.bio}
                      onChange={e => setEditData({...editData, bio: e.target.value})}
                      className="h-[120px] text-sm italic leading-relaxed"
                      placeholder="Kendinizden bahsedin..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">Rol Seçimi</label>
                      <Input 
                        value={sportSearch}
                        onChange={e => setSportSearch(e.target.value)}
                        placeholder="Rol ara..."
                        className="mb-2"
                      />
                      <div className="max-h-[200px] overflow-y-auto no-scrollbar border border-text-primary/10 rounded-xl p-2 space-y-1 bg-text-primary/5">
                        {SPORT_ROLES[editData.branch as keyof typeof SPORT_ROLES]?.filter(r => r.name.toLowerCase().includes(sportSearch.toLowerCase())).map(r => (
                          <div 
                            key={r.name}
                            onClick={() => setEditData({...editData, sportRole: r.name})}
                            className={cn(
                              'flex items-center gap-2 p-2 rounded-lg cursor-pointer text-xs transition-colors',
                              editData.sportRole === r.name ? 'text-black font-bold' : 'hover:bg-text-primary/5'
                            )}
                            style={editData.sportRole === r.name ? { backgroundColor: accentColor } : {}}
                          >
                            <span>{r.emoji}</span>
                            <span>{r.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">Ek Detaylar (JSON)</label>
                      <Textarea 
                        value={JSON.stringify(editData.extraDetails || {}, null, 2)}
                        onChange={e => {
                          try {
                            setEditData({...editData, extraDetails: JSON.parse(e.target.value)});
                          } catch (err) {
                            // Ignore invalid JSON while typing
                          }
                        }}
                        className="h-[200px] font-mono text-[10px] bg-text-primary/5"
                        placeholder='{"Deneyim": "5 Yıl", "Sertifika": "UEFA B"}'
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl border" style={{ backgroundColor: `${accentColor}1a`, borderColor: `${accentColor}33` }}>
                      <div>
                        <div className="text-xs font-bold text-text-primary">Saha Arkadaşı Arama</div>
                        <div className="text-[10px] text-text-primary/40">Hangi sporlarda takım arkadaşı aradığınızı seçin.</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {SPORTS_DATA.filter(s => ['Football', 'Basketball', 'Volleyball', 'Cricket', 'Rugby', 'Baseball', 'American Football', 'IceHockey'].includes(s.id)).map(sport => {
                        const isEnabled = editData.lookingForMates.find(l => l.branch === sport.id)?.isEnabled || false;
                        return (
                          <button 
                            key={sport.id}
                            onClick={() => {
                              const exists = editData.lookingForMates.find(l => l.branch === sport.id);
                              let newLookingForMates;
                              if (exists) {
                                newLookingForMates = editData.lookingForMates.map(l => l.branch === sport.id ? { ...l, isEnabled: !l.isEnabled } : l);
                              } else {
                                newLookingForMates = [...editData.lookingForMates, { branch: sport.id, isEnabled: true }];
                              }
                              setEditData({ ...editData, lookingForMates: newLookingForMates });
                            }}
                            className={cn(
                              "flex flex-col items-center gap-2 p-3 rounded-xl border transition-all",
                              isEnabled ? "text-black" : "bg-text-primary/5 border-transparent text-text-primary/40"
                            )}
                            style={isEnabled ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                          >
                            <span className="text-2xl">{sport.emoji}</span>
                            <span className="text-[10px] font-black uppercase tracking-tighter">{sport.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-text-primary/40 font-bold uppercase tracking-widest mt-4">
                    <span className="flex items-center gap-1.5 bg-text-primary/5 px-2 py-1 rounded-lg"><MapPin size={12} style={{ color: accentColor }} /> {editData.location}</span>
                    <span className="flex items-center gap-1.5 bg-text-primary/5 px-2 py-1 rounded-lg"><Calendar size={12} style={{ color: accentColor }} /> Joined 2023</span>
                    {user.lookingForMates && user.lookingForMates.some(l => l.isEnabled) && (
                      <div className="flex flex-wrap gap-2">
                        {user.lookingForMates.filter(l => l.isEnabled).map(l => {
                          const sport = SPORTS_DATA.find(s => s.id === l.branch);
                          return (
                            <span key={l.branch} className="flex items-center gap-1.5 px-2 py-1 rounded-lg border" style={{ backgroundColor: `${accentColor}1a`, color: accentColor, borderColor: `${accentColor}33` }}>
                              <UserPlus size={12} /> {sport?.emoji} {sport?.name} Arkadaşı Arıyor
                            </span>
                          );
                        })}
                      </div>
                    )}
                    {isOwnProfile && (
                      <button 
                        onClick={() => { onClose(); setGlobalTab(9); }}
                        className="flex items-center gap-1.5 px-2 py-1 rounded-lg font-black transition-all"
                        style={{ backgroundColor: `${accentColor}1a`, color: accentColor }}
                      >
                        <CreditCard size={12} /> {user.VtCoinBalance} VtCoin
                      </button>
                    )}
                  </div>
                  
                  <div className="relative mt-6">
                    <div className="absolute -left-4 top-0 bottom-0 w-1 rounded-full" style={{ backgroundColor: `${accentColor}33` }} />
                    <p className="text-sm text-text-primary/60 leading-relaxed max-w-2xl italic pl-2">
                      {editData.bio}
                    </p>
                    {/* Role Specific Details */}
                    {user.sportRole && (
                      <div className="mt-4 pl-2 space-y-4">
                        <TrophyCabinet />
                        
                        {/* Conquered Courts */}
                        <div className="space-y-2">
                          <div className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                            Fethettiği Sahalar
                          </div>
                          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                            {[
                              { name: 'Arena Park', location: 'Kadıköy', icon: '🏟️' },
                              { name: 'City Pitch', location: 'Beşiktaş', icon: '⚽' }
                            ].map(court => (
                              <div key={court.name} className="shrink-0 bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-3 group hover:border-accent transition-all" style={{ '--accent-color': accentColor } as any}>
                                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl group-hover:scale-110 transition-transform" style={{ backgroundColor: `${accentColor}1a` }}>
                                  {court.icon}
                                </div>
                                <div>
                                  <div className="text-[10px] font-black uppercase tracking-tight">{court.name}</div>
                                  <div className="text-[8px] text-text-primary/40 font-bold uppercase">{court.location}</div>
                                </div>
                                <div className="ml-2">
                                  <Trophy size={14} className="drop-shadow-lg" style={{ color: accentColor, filter: `drop-shadow(0 0 8px ${accentColor}66)` }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                          {user.sportRole} Detayları
                        </div>
                        {user.extraDetails ? (
                          Object.entries(user.extraDetails).map(([key, value]) => (
                            <div key={key} className="text-xs text-text-primary/80">
                              <span className="font-bold">{key}:</span> {String(value)}
                            </div>
                          ))
                        ) : (
                          <div className="text-xs text-text-primary/40 italic">Henüz detay eklenmedi.</div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Follow/Following Info */}
            {!isEditing && (
              <div className="flex items-center gap-8 mb-8">
                <div 
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => setFollowModalType('followers')}
                >
                  <span className="text-2xl font-black transition-colors" style={{ color: followModalType === 'followers' ? accentColor : undefined }}>{formatNumber(displayUser.followers.length)}</span>
                  <span className="text-[10px] text-text-primary/40 uppercase tracking-widest group-hover:text-text-primary transition-colors">Takipçi</span>
                </div>
                <div 
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => setFollowModalType('following')}
                >
                  <span className="text-2xl font-black transition-colors" style={{ color: followModalType === 'following' ? accentColor : undefined }}>{formatNumber(displayUser.following.length)}</span>
                  <span className="text-[10px] text-text-primary/40 uppercase tracking-widest group-hover:text-text-primary transition-colors">Takip</span>
                </div>
              </div>
            )}

            {/* Tabs */}
            <div className="flex border-b border-text-primary/10 mb-4 overflow-x-auto no-scrollbar">
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'posts' ? "border-current" : "border-transparent text-text-primary/40")}
                style={activeTab === 'posts' ? { color: accentColor, borderColor: accentColor } : {}}
                onClick={() => { setActiveTab('posts'); setActiveProfileTab('posts'); }}
              >
                {t('posts')}
              </button>
              {isOwnProfile && (
                <button 
                  className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'mates' ? "border-current" : "border-transparent text-text-primary/40")}
                  style={activeTab === 'mates' ? { color: accentColor, borderColor: accentColor } : {}}
                  onClick={() => { setActiveTab('mates'); setActiveProfileTab('mates'); }}
                >
                  Saha Arkadaşlarım
                </button>
              )}
              {isOwnProfile && (
                <button 
                  className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'bookings' ? "border-current" : "border-transparent text-text-primary/40")}
                  style={activeTab === 'bookings' ? { color: accentColor, borderColor: accentColor } : {}}
                  onClick={() => { setActiveTab('bookings'); setActiveProfileTab('bookings'); }}
                >
                  Rezervasyonlarım
                </button>
              )}
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'followed-clubs' ? "border-current" : "border-transparent text-text-primary/40")}
                style={activeTab === 'followed-clubs' ? { color: accentColor, borderColor: accentColor } : {}}
                onClick={() => { setActiveTab('followed-clubs'); setActiveProfileTab('followed-clubs' as any); }}
              >
                Takip Edilen Kulüpler
              </button>
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'saved' ? "border-current" : "border-transparent text-text-primary/40")}
                style={activeTab === 'saved' ? { color: accentColor, borderColor: accentColor } : {}}
                onClick={() => { setActiveTab('saved'); setActiveProfileTab('saved'); }}
              >
                Kaydedilenler
              </button>
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'ai-scout' ? "border-current" : "border-transparent text-text-primary/40")}
                style={activeTab === 'ai-scout' ? { color: accentColor, borderColor: accentColor } : {}}
                onClick={() => { setActiveTab('ai-scout'); setActiveProfileTab('ai-scout'); }}
              >
                AI Scout Analizi
              </button>
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'health' ? "border-current" : "border-transparent text-text-primary/40")}
                style={activeTab === 'health' ? { color: accentColor, borderColor: accentColor } : {}}
                onClick={() => { setActiveTab('health'); setActiveProfileTab('health'); }}
              >
                Sağlık & Performans
              </button>
              <button 
                className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'reviews' ? "border-current" : "border-transparent text-text-primary/40")}
                style={activeTab === 'reviews' ? { color: accentColor, borderColor: accentColor } : {}}
                onClick={() => { setActiveTab('reviews'); setActiveProfileTab('reviews'); }}
              >
                Değerlendirmeler
              </button>
              {isOwnProfile && (
                <>
                  {isManagementVisible && (
                    <button 
                      className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'admin' ? "border-current" : "border-transparent text-text-primary/40")}
                      style={activeTab === 'admin' ? { color: accentColor, borderColor: accentColor } : {}}
                      onClick={() => { setActiveTab('admin'); setActiveProfileTab('admin'); }}
                    >
                      Saha Sahibi Paneli
                    </button>
                  )}
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'settings' ? "border-current" : "border-transparent text-text-primary/40")}
                    style={activeTab === 'settings' ? { color: accentColor, borderColor: accentColor } : {}}
                    onClick={() => { setActiveTab('settings'); setActiveProfileTab('settings'); }}
                  >
                    {t('settings')}
                  </button>
                </>
              )}
            </div>

            {/* Content */}
            {activeTab === 'card' ? (
              <div className="pb-20">
                <PlayerCard user={displayUser} />
              </div>
            ) : activeTab === 'notifications' ? (
                <div className="space-y-6 pb-20">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      <Bell size={20} style={{ color: accentColor }} />
                      Bildirimler
                    </h3>
                    <Button variant="secondary" size="sm" onClick={() => clearAllNotifications()}>Tümünü Temizle</Button>
                  </div>
                  <div className="space-y-6">
                    {(Object.entries(notifications.reduce((acc: Record<string, any[]>, notif) => {
                      if (!acc[notif.type]) acc[notif.type] = [];
                      acc[notif.type].push(notif);
                      return acc;
                    }, {})) as [string, any[]][]).map(([type, group]) => (
                      <div key={type} className="space-y-2">
                        <h3 className="text-xs font-bold text-text-primary/40 uppercase tracking-widest px-2">{t(type)}</h3>
                        {group.map((notif) => (
                          <div 
                            key={notif.id} 
                            onClick={() => {
                              markNotificationAsRead(notif.id);
                              showToast('Bildirim okundu');
                            }}
                            className={cn("flex items-start gap-3 p-3 rounded-xl transition-colors cursor-pointer", notif.read ? "hover:bg-text-primary/5" : "bg-text-primary/5 hover:bg-text-primary/10")}
                          >
                            <div className="relative">
                              <Avatar src={`https://i.pravatar.cc/150?u=${notif.user}`} size="md" />
                              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-text-primary/10 rounded-full flex items-center justify-center border-2 border-bg-primary">
                                {type === 'like' && <Heart size={16} className="text-red-500 fill-red-500" />}
                                {type === 'comment' && <MessageCircle size={16} className="text-blue-500" />}
                                {type === 'follow' && <UserPlus size={16} style={{ color: accentColor }} />}
                                {type === 'match' && <Trophy size={16} className="text-yellow-500" />}
                              </div>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm">
                                <span className="font-bold">{notif.user}</span> {notif.text}
                              </p>
                              <span className="text-xs text-text-primary/40">{notif.time}</span>
                            </div>
                            {!notif.read && <div className="w-2 h-2 rounded-full mt-2" style={{ backgroundColor: accentColor }} />}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'followed-clubs' ? (
              <div className="space-y-6 pb-20">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Shield size={20} style={{ color: accentColor }} />
                    Taraftarı Olduğun Kulüpler
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {DEMO_CLUBS.filter(t => (displayUser.followedClubs || []).includes(t.id)).map(team => (
                    <div 
                      key={team.id} 
                      className="logo-style-card group cursor-pointer hover:border-[var(--accent-color)] transition-all"
                      style={{ '--accent-color': accentColor } as any}
                      onClick={() => {
                        setActiveClubId(team.id);
                        // Overlay is handled by App.tsx when activeClubId is set
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <ClubLogo 
                          teamName={team.name} 
                          fallbackLogo={team.logo} 
                          size="md" 
                          className="group-hover:rotate-6 transition-transform" 
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <h4 className="font-bold text-white truncate">{team.name}</h4>
                            {team.isVerified && (
                              <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center text-[6px] text-white shrink-0">
                                ✓
                              </div>
                            )}
                          </div>
                          <div className="text-[10px] text-white/40 uppercase font-black tracking-widest">{team.branch}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-black" style={{ color: accentColor }}>{team.points}</div>
                          <div className="text-[8px] text-white/40 uppercase font-bold">Puan</div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {displayUser.followedClubs.length === 0 && (
                    <div className="col-span-full text-center py-20 logo-style-card">
                      <Shield size={48} className="mx-auto text-text-primary/10 mb-4" />
                      <p className="text-text-primary/40 italic font-medium">Henüz bir takımın taraftarı değilsiniz.</p>
                    </div>
                  )}
                </div>
              </div>
            ) : activeTab === 'settings' ? (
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
                            settings.theme === t ? "" : "bg-text-primary/5 border-text-primary/10 text-text-primary/40 hover:bg-text-primary/10"
                          )}
                          style={settings.theme === t ? { backgroundColor: `${accentColor}33`, borderColor: accentColor, color: accentColor } : {}}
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
                    transactions={user.transactions || []} 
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
            ) : activeTab === 'bookings' ? (
              <div className="space-y-4 pb-20">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Calendar size={20} style={{ color: accentColor }} />
                  Aktif Rezervasyonlarım
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bookings.filter(b => b.userId === currentUser.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(booking => {
                    const court = DEMO_COURTS.find(c => c.id === booking.courtId);
                    return (
                      <div key={booking.id} className="logo-style-card space-y-4 relative overflow-hidden group">
                        {booking.status === 'cancelled' && (
                          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
                            <span className="text-red-500 font-black uppercase tracking-widest text-xl rotate-12 border-4 border-red-500 px-4 py-2 rounded-xl">İPTAL EDİLDİ</span>
                          </div>
                        )}
                        <div className="flex justify-between items-start">
                          <div className="flex gap-3">
                            <img src={court?.image} alt={court?.name} className="w-16 h-16 rounded-xl object-cover border border-white/10" />
                            <div>
                              <h4 className="font-bold text-base">{court?.name}</h4>
                              <div className="text-[10px] text-text-primary/40 uppercase font-black">{court?.sport}</div>
                              <div className="flex items-center gap-1 text-[10px] text-text-primary/60 mt-1">
                                <MapPin size={10} /> {court?.location}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-black" style={{ color: accentColor }}>{booking.price} VtC</div>
                            <div className="text-[10px] text-text-primary/40">{new Date(booking.createdAt).toLocaleDateString()}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div className="logo-style-item !p-2">
                            <div className="text-[8px] text-text-primary/40 uppercase font-black">Tarih & Saat</div>
                            <div className="text-xs font-bold">{booking.date} • {booking.time}</div>
                          </div>
                          <div className="logo-style-item !p-2">
                            <div className="text-[8px] text-text-primary/40 uppercase font-black">Pozisyon</div>
                            <div className="text-xs font-bold">{booking.position}</div>
                          </div>
                        </div>

                        <div className="logo-style-item !p-3 flex items-center justify-between group/code">
                          <div>
                            <div className="text-[8px] text-text-primary/40 uppercase font-black">Rezervasyon Kodu</div>
                            <div className="text-sm font-mono font-bold tracking-widest" style={{ color: accentColor }}>{booking.bookingCode}</div>
                          </div>
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(booking.bookingCode);
                              showToast('Kod kopyalandı!');
                            }}
                            className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all"
                          >
                            <Copy size={14} />
                          </button>
                        </div>

                        {booking.status === 'confirmed' && (
                          <div className="flex gap-2 pt-2">
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              className="flex-1 text-[10px] gap-1.5 h-10 border-none bg-white/5 hover:bg-white/10"
                              onClick={() => showToast('Rezervasyon askıya alındı. (Demo)')}
                            >
                              <PauseCircle size={14} /> ASKIYA AL
                            </Button>
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              className="flex-1 text-[10px] gap-1.5 h-10 border-none bg-red-500/10 hover:bg-red-500/20 text-red-500"
                              onClick={() => setCancellingBookingId(booking.id)}
                            >
                              <Trash2 size={14} /> İPTAL ET
                            </Button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {bookings.filter(b => b.userId === currentUser.id).length === 0 && (
                    <div className="col-span-full text-center py-20 logo-style-card">
                      <Calendar size={48} className="mx-auto text-text-primary/10 mb-4" />
                      <p className="text-text-primary/40 italic font-medium">Henüz bir rezervasyonunuz bulunmuyor.</p>
                      <Button 
                        variant="outline" 
                        className="mt-4"
                        style={{ borderColor: `${accentColor}4d`, color: accentColor }}
                        onClick={() => { onClose(); setGlobalTab(5); }}
                      >
                        SAHALARI KEŞFET
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ) : activeTab === 'history' ? (
              <div className="space-y-4 pb-20">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <History size={20} style={{ color: accentColor }} />
                  İşlem Geçmişi
                </h3>
                <div className="space-y-2">
                  {displayUser.transactions?.map((tx: Transaction) => (
                    <div key={tx.id} className="logo-style-card flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          tx.type === 'deposit' ? "" : "bg-red-500/10 text-red-500"
                        )}
                        style={tx.type === 'deposit' ? { backgroundColor: `${accentColor}1a`, color: accentColor } : {}}>
                          {tx.type === 'deposit' ? <CreditCard size={18} /> : <History size={18} />}
                        </div>
                        <div>
                          <div className="font-bold text-sm">{tx.description}</div>
                          <div className="text-[10px] text-text-primary/40">{new Date(tx.timestamp).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className={cn("font-bold", tx.amount > 0 ? "" : "text-red-500")} style={tx.amount > 0 ? { color: accentColor } : {}}>
                        {tx.amount > 0 ? '+' : ''}{tx.amount} VtC
                      </div>
                    </div>
                  ))}
                  {(!displayUser.transactions || displayUser.transactions.length === 0) && (
                    <div className="text-center py-12 text-text-primary/20 italic">Henüz işlem bulunmuyor.</div>
                  )}
                </div>
              </div>
            ) : activeTab === 'ai-scout' ? (
              <div className="pb-20 space-y-8">
                {displayUser.scoutStats && (
                  <div className="flex flex-col items-center gap-6 py-8 bg-text-primary/5 rounded-3xl border border-text-primary/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-lime-primary/5 to-transparent pointer-events-none" />
                    <h3 className="text-lg font-black uppercase tracking-widest flex items-center gap-2 relative z-10">
                      <Trophy size={20} className="text-yellow-500" />
                      Dijital Scout Kartın
                    </h3>
                    <div className="relative z-10 scale-110 sm:scale-125 my-8">
                       <ScoutCard user={displayUser} stats={displayUser.scoutStats} variant={displayUser.scoutStats.overall >= 85 ? 'gold' : 'silver'} />
                    </div>
                    <div className="flex gap-3 relative z-10">
                      <Button 
                        variant="primary" 
                        className="gap-2"
                        onClick={() => showToast('Kart sosyal medyada paylaşıldı! 🚀')}
                      >
                        <Share2 size={16} /> Kartı Paylaş
                      </Button>
                      <Button 
                        variant="secondary" 
                        className="gap-2"
                        onClick={() => setActiveTab('posts')}
                      >
                        Yeni Video Analiz Et
                      </Button>
                    </div>
                  </div>
                )}
                <div className="logo-style-card">
                  <AIScoutContent />
                </div>
              </div>
            ) : activeTab === 'health' ? (
              <div className="pb-20 space-y-6">
                <div className="logo-style-card flex items-center justify-between p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-lime-primary/10 rounded-2xl flex items-center justify-center text-lime-primary">
                      <Activity size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Giyilebilir Teknoloji</h3>
                      <p className="text-xs text-text-primary/40">Apple Health, Google Fit veya Garmin ile senkronize et</p>
                    </div>
                  </div>
                  <Button 
                    variant="primary" 
                    className="gap-2"
                    onClick={() => {
                      const { syncHealthData } = useAppContext();
                      syncHealthData?.();
                    }}
                  >
                    <RefreshCcw size={16} /> Şimdi Senkronize Et
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="logo-style-card p-6 flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 mb-3">
                      <Zap size={20} />
                    </div>
                    <div className="text-2xl font-black">{displayUser.healthData?.steps || 0}</div>
                    <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Adım</div>
                  </div>
                  <div className="logo-style-card p-6 flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500 mb-3">
                      <Flame size={20} />
                    </div>
                    <div className="text-2xl font-black">{displayUser.healthData?.calories || 0}</div>
                    <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Kalori</div>
                  </div>
                  <div className="logo-style-card p-6 flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-lime-primary/10 rounded-xl flex items-center justify-center text-lime-primary mb-3">
                      <Clock size={20} />
                    </div>
                    <div className="text-2xl font-black">{displayUser.healthData?.activeMinutes || 0}</div>
                    <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Aktif Dakika</div>
                  </div>
                </div>

                {displayUser.healthData?.lastSync && (
                  <p className="text-center text-[10px] text-text-primary/40 italic">
                    Son senkronizasyon: {new Date(displayUser.healthData.lastSync).toLocaleString()}
                  </p>
                )}
              </div>
            ) : activeTab === 'reviews' ? (
              <div className="p-6 space-y-6 pb-24">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black uppercase tracking-widest italic flex items-center gap-2">
                    <Star size={20} style={{ color: accentColor }} />
                    Değerlendirmeler ({formatNumber(displayUser.reviews?.length || 0)})
                  </h3>
                  {!isOwnProfile && (
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="h-8 px-4 cut-corner text-[10px] font-black uppercase tracking-widest"
                      onClick={() => setShowReviewModal(true)}
                      style={{ backgroundColor: accentColor, color: 'black' }}
                    >
                      DEĞERLENDİR
                    </Button>
                  )}
                </div>

                {displayUser.reviews && displayUser.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {displayUser.reviews.map((review: any) => {
                      const reviewer = DEMO_USERS.find(u => u.id === review.reviewerId) || currentUser;
                      return (
                        <div key={review.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 relative group">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <Avatar src={reviewer.avatar} size="sm" />
                              <div>
                                <div className="text-xs font-black uppercase tracking-tight">{reviewer.name}</div>
                                <div className="text-[8px] text-white/40 font-bold uppercase">{new Date(review.timestamp).toLocaleDateString()}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star 
                                  key={i} 
                                  size={10} 
                                  className={cn(i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-white/10")} 
                                />
                              ))}
                            </div>
                          </div>
                          
                          {review.tags && review.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {review.tags.map((tag: string) => (
                                <span key={tag} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] font-black uppercase tracking-widest text-white/60">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {review.comment && (
                            <p className="text-xs text-white/80 leading-relaxed italic">
                              "{review.comment}"
                            </p>
                          )}

                          {currentUser.id === review.reviewerId && review.comment && (
                            <button 
                              onClick={() => {
                                if (confirm('Yorumunuzu silmek istediğinize emin misiniz? (Puanınız kalacaktır)')) {
                                  deleteUserReview(review.id);
                                }
                              }}
                              className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-red-500/40 hover:text-red-500"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-12 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
                    <Star size={48} className="mx-auto mb-4 text-white/10" />
                    <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Henüz değerlendirme yapılmamış</p>
                  </div>
                )}
              </div>
            ) : activeTab === 'player-card' ? (
              <div className="pb-20 flex flex-col items-center justify-center min-h-[400px] space-y-8">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-lime-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <ScoutCard 
                    user={displayUser} 
                    stats={displayUser.scoutStats || { pace: 75, shooting: 70, passing: 80, dribbling: 75, defending: 60, physical: 70, overall: 72 }} 
                    variant={displayUser.scoutStats?.overall && displayUser.scoutStats.overall >= 85 ? 'gold' : 'silver'} 
                  />
                </div>
                <div className="flex flex-col items-center gap-4 text-center max-w-xs">
                  <h3 className="font-black italic uppercase tracking-widest text-xl">Senin Dijital Kimliğin</h3>
                  <p className="text-xs text-text-primary/60">Bu kart senin sahadaki performansını ve yeteneklerini temsil eder. Maçlar kazandıkça ve AI Scout analizleri yaptıkça gelişir.</p>
                  <div className="flex gap-2 w-full">
                    <Button variant="primary" className="flex-1 gap-2" onClick={() => showToast('Kart indiriliyor... 📥')}>
                      <Download size={16} /> İndir
                    </Button>
                    <Button variant="secondary" className="flex-1 gap-2" onClick={() => showToast('Kart paylaşıldı! 🚀')}>
                      <Share2 size={16} /> Paylaş
                    </Button>
                  </div>
                </div>
              </div>
            ) : activeTab === 'admin' ? (
              <div className="pb-20">
                <PlatzAdmin type="court" data={displayUser} />
              </div>
            ) : activeTab === 'mates' ? (
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold">Gruplarım</h3>
                  <Button variant="primary" size="sm" onClick={() => {
                    const name = prompt('Grup Adı:');
                    if (name) createMateGroup(name, 'Football');
                  }}>Grup Oluştur</Button>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {user.mateGroups?.map(group => (
                    <div key={group.id} className="p-4 bg-text-primary/5 rounded-xl">
                      <div className="font-bold">{group.name}</div>
                      <div className="text-xs text-text-primary/60">{group.branch}</div>
                      <div className="text-xs mt-2">{formatNumber(group.userIds.length)} arkadaş</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-1">
                {(activeTab === 'posts' ? posts.filter(p => p.userId === displayUser.id) : posts.filter(p => (displayUser.savedPosts || []).includes(p.id))).map(post => (
                  <div 
                    key={post.id} 
                    className="aspect-square bg-text-primary/5 flex items-center justify-center text-text-primary/20 relative overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-[1.5] active:z-50 active:shadow-2xl cut-corner cursor-pointer origin-center"
                    onClick={() => {
                      setActivePostId(post.id);
                      setGlobalTab(0);
                      onClose?.();
                    }}
                  >
                    {post.media ? <img src={post.media} className="w-full h-full object-cover" /> : <span className="text-[8px] p-1 text-center">{post.content.substring(0, 20)}</span>}
                    
                    {/* View Count Overlay */}
                    <div className="absolute top-1 right-1 logo-style-overlay px-1.5 py-0.5 gap-1">
                      <Activity size={8} style={{ color: accentColor }} />
                      <span className="text-[8px] font-black text-white">{formatNumber(post.views || 0)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Follow Modal */}
      {followModalType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setFollowModalType(null)}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            onClick={e => e.stopPropagation()}
            className="w-full sm:max-w-md bg-bg-primary border-t sm:border border-text-primary/10 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          >
            <div className="p-4 border-b border-text-primary/10 flex items-center justify-between sticky top-0 bg-bg-primary/80 backdrop-blur-md z-10">
              <h2 className="text-lg font-black uppercase tracking-widest text-text-primary">
                {followModalType === 'followers' ? 'Takipçiler' : 'Takip Edilenler'}
              </h2>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setFollowModalType(null)}
                className="w-8 h-8 rounded-full bg-text-primary/5 hover:bg-text-primary/10"
              >
                <X size={16} />
              </Button>
            </div>
            <div className="p-4 overflow-y-auto no-scrollbar flex-1 space-y-4">
              {(followModalType === 'followers' ? displayUser.followers : displayUser.following).map((id: string) => {
                const followUser = DEMO_USERS.find(u => u.id === id);
                if (!followUser) {
                  // Fallback for demo data
                  return (
                    <div key={id} className="flex items-center justify-between p-3 rounded-2xl bg-text-primary/5 border border-text-primary/5">
                      <div className="flex items-center gap-3">
                        <Avatar src={`https://i.pravatar.cc/150?u=${id}`} size="md" />
                        <div>
                          <div className="font-bold text-sm text-text-primary">User {id}</div>
                          <div className="text-[10px] text-text-primary/40">@user_{id}</div>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-[10px] font-bold px-4 py-1.5 transition-colors hover:text-black"
                        style={{ borderColor: `${accentColor}4d`, color: accentColor }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = accentColor}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        Takip Et
                      </Button>
                    </div>
                  );
                }
                return (
                  <div key={id} className="flex items-center justify-between p-3 rounded-2xl bg-text-primary/5 border border-text-primary/5">
                    <div className="flex items-center gap-3">
                      <Avatar src={followUser.avatar} size="md" />
                      <div>
                        <div className="font-bold text-sm text-text-primary">{followUser.name}</div>
                        <div className="text-[10px] text-text-primary/40">@{followUser.username}</div>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className={cn(
                        "text-[10px] font-bold px-4 py-1.5 transition-colors",
                        currentUser.following?.includes(followUser.id) 
                          ? "border-text-primary/20 text-text-primary/60 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30" 
                          : "hover:text-black"
                      )}
                      style={!currentUser.following?.includes(followUser.id) ? { borderColor: `${accentColor}4d`, color: accentColor } : {}}
                      onMouseEnter={(e) => { if (!currentUser.following?.includes(followUser.id)) e.currentTarget.style.backgroundColor = accentColor; }}
                      onMouseLeave={(e) => { if (!currentUser.following?.includes(followUser.id)) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      {currentUser.following?.includes(followUser.id) ? 'Takip Ediliyor' : 'Takip Et'}
                    </Button>
                  </div>
                );
              })}
              {(followModalType === 'followers' ? user.followers : user.following).length === 0 && (
                <div className="text-center py-8 text-text-primary/40 italic text-sm">
                  Henüz kimse yok.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Cancel Booking Confirmation Modal */}
      {cancellingBookingId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setCancellingBookingId(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-sm bg-bg-primary border border-text-primary/10 rounded-3xl shadow-2xl overflow-hidden p-6 text-center"
          >
            <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 size={32} />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight mb-2">Rezervasyonu İptal Et?</h3>
            <p className="text-sm text-text-primary/60 mb-6">
              Bu işlemi onayladığınızda rezervasyonunuz iptal edilecek ve VtCoin iadeniz hesabınıza tanımlanacaktır. Emin misiniz?
            </p>
            <div className="flex gap-3">
              <Button 
                variant="secondary" 
                className="flex-1"
                onClick={() => setCancellingBookingId(null)}
              >
                Vazgeç
              </Button>
              <Button 
                variant="primary" 
                className="flex-1 bg-red-500 hover:bg-red-600 text-white border-none"
                onClick={() => {
                  cancelBooking(cancellingBookingId);
                  setCancellingBookingId(null);
                }}
              >
                Evet, İptal Et
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
      {showReviewModal && (
        <ReviewModal 
          targetUserId={displayUser.id}
          targetUserName={displayUser.name}
          onClose={() => setShowReviewModal(false)}
        />
      )}
    </motion.div>
  );
};

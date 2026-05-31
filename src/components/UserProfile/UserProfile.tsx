// © Yusuf Tekmil - All Rights Reserved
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
import { X, MapPin, Calendar, Trophy, Star, Shield, Activity, Settings as SettingsIcon, LogOut, Moon, Sun, Bell, Lock, PlayCircle, Brain, History, CreditCard, UserPlus, UserCheck, Users, Copy, Trash2, PauseCircle, Handshake, Send, Edit2, Check, Heart, MessageCircle, Share2, Palette, Download, RefreshCcw, Flame, Zap, Clock, Camera, MessageSquare, Target, Crown } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button, Input, Textarea, Select, Toggle } from '../ui/UI';
import { ClubLogo } from '../ui/ClubLogo';
import { cn, isVideoUrl, formatNumber } from '@/lib/utils';
import { censorText } from '@/lib/moderation';
import { useModerationStore } from '@/features/moderation/store/useModerationStore';
import { LanguageCode, LANGUAGES, Transaction, MembershipTier, UserPrivacySettings, SportBranch } from '@/types';
import { FollowRequestsModal } from './FollowRequestsModal';
import { getSuggestedMatches } from '@/lib/matchmaking';

const defaultPrivacySettings: UserPrivacySettings = {
  profileVisibility: 'public',
  showStats: true,
  showReviews: true,
  showFollowers: true,
  showAwards: true,
  showMedia: true,
  showHealth: true,
  showMatches: true,
};
import { MEMBERSHIP_TIERS } from '@/constants/membership';
import { AIScoutContent } from '../AIScout/AIScout';
import { PlatzAdmin } from '../PlatzAdmin/PlatzAdmin';
import { TrophyCabinet } from './TrophyCabinet';
import { AccountHistoryModal } from './AccountHistoryModal';
import { ReviewModal } from './ReviewModal';
import { ProfilePosts } from './ProfilePosts';
import { SettingsPanel } from './SettingsPanel';
import { ProfileBookings } from './ProfileBookings';
import { ProfileHealth } from './ProfileHealth';
import { ProfileReviews } from './ProfileReviews';
import { ProfileComments } from './ProfileComments';
import { ProfileMates } from './ProfileMates';
import { ProfileFollowing } from './ProfileFollowing';
import { ProfileHistory } from './ProfileHistory';
import { ProfileNotifications } from './ProfileNotifications';
import { AthleteScoutAnalysis } from './AthleteScoutAnalysis';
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
  const { 
    showToast, 
    currentUser, 
    followUser, 
    unfollowUser, 
    followClub,
    unfollowClub,
    requestClubMembership,
    leaveClubMembership,
    t, 
    logout, 
    settings, 
    updateSetting, 
    language, 
    setLanguage, 
    accentColor, 
    setAccentColor, 
    setActiveOverlay, 
    setActiveTab: setGlobalTab, 
    updateCurrentUser, 
    isSidebarCollapsed, 
    setActiveProfileTab, 
    bookings, 
    cancelBooking, 
    setActivePostId, 
    createMateGroup, 
    notifications, 
    clearAllNotifications, 
    markNotificationAsRead, 
    posts, 
    users, 
    setActiveClubId, 
    addUserReview, 
    deleteUserReview 
  } = useAppContext();
  const { blockedWords, isFilteringEnabled } = useModerationStore();
  const [user, setUser] = React.useState(initialUser);
  // ... inside UserProfile component
  const suggestedMatches = React.useMemo(() => {
    return getSuggestedMatches(currentUser as any, users as any, 10);
  }, [currentUser, users]);

  const [activeTab, setActiveTab] = React.useState<'posts' | 'saved' | 'admin' | 'settings' | 'history' | 'ai-scout' | 'bookings' | 'mates' | 'notifications' | 'card' | 'health' | 'player-card' | 'followed-clubs' | 'reviews' | 'facilities' | 'team' | 'comments' | 'matchmaker' | 'scout-analysis' | 'ai-coach'>(initialTab as any);

  // Example of dynamic tab logic (simplified for implementation)
  const getTabs = () => {
    let tabs = ['posts'];
    if (user.userType === 'creator') tabs.push('reels');
    if (user.userType === 'club') tabs.push('team');
    if (user.userType === 'facility') tabs.push('facilities');
    tabs.push('about', 'stats', 'reviews');
    return tabs;
  };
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
    coverPhoto: user.coverPhoto || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    coverPosition: user.coverPosition || { x: 50, y: 50 },
    extraDetails: user.extraDetails,
    sportRole: user.sportRole,
    preferredSport: user.preferredSport,
    branch: user.branch,
    lookingForMates: user.lookingForMates || [],
    email: user.email || '',
    phoneNumber: user.phoneNumber || ''
  });
  const [followModalType, setFollowModalType] = React.useState<'followers' | 'following' | null>(null);
  const [cancellingBookingId, setCancellingBookingId] = React.useState<string | null>(null);
  const [showColorPicker, setShowColorPicker] = React.useState(false);
  const [showHistoryModal, setShowHistoryModal] = React.useState(false);
  const [showReviewModal, setShowReviewModal] = React.useState(false);
  const [showFollowRequestsModal, setShowFollowRequestsModal] = React.useState(false);

  const isFollowing = currentUser?.following?.includes(user?.id);
  const isPending = currentUser?.pendingFollowing?.includes(user?.id);
  const isOwnProfile = currentUser?.id === user?.id;
  const displayUser = isOwnProfile ? currentUser : user;
  const displayFollowers = displayUser?.followers || [];
  const displayFollowing = displayUser?.following || [];
  
  const isManagementVisible = isOwnProfile && (displayUser.role === 'admin' || displayUser.role === 'owner');
  
  // Viewer Role Checks
  const isViewerScout = currentUser.appRole === 'Scout';
  const isTargetAthlete = displayUser.appRole === 'Athlete';

  const userPrivacy = displayUser.privacySettings || defaultPrivacySettings;
  
  const getIsContentVisible = () => {
    if (isOwnProfile) return true;
    
    const visibility = userPrivacy.profileVisibility;
    const scope = userPrivacy.visibilityScope;

    if (visibility === 'public') return true;
    
    if (visibility === 'followers') return isFollowing;
    
    if (visibility === 'private') {
      if (scope === 'everyone') return false;
      if (scope === 'non_followers') return isFollowing;
      if (scope === 'contacts') {
        const isMutual = isFollowing && (displayUser.following?.includes(currentUser.id));
        return isMutual;
      }
      return isFollowing; // Default private is hidden from all non-approved (which we simulate as followers)
    }
    
    return true;
  };

  const isContentVisible = getIsContentVisible();

  const canSee = (field: keyof UserPrivacySettings) => {
    if (isOwnProfile) return true;
    if (!isContentVisible) return false;
    return userPrivacy[field] !== false;
  };

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab as any);
    }
  }, [initialTab]);

  const handleSave = async () => {
    try {
      const response = await fetch(`/api/v1/users/${user.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        showToast(errorData.error || 'Hata oluştu!');
        return;
      }

      const updatedUser = await response.json();
      setUser(updatedUser);
      if (isOwnProfile) {
        updateCurrentUser(updatedUser);
      }
      setIsEditing(false);
      showToast('Profil başarıyla güncellendi!');
    } catch (error) {
      console.error(error);
      showToast('Profil güncellenirken bir hata oluştu');
    }
  };

  const handleCancelEditing = () => {
    setEditData({
      name: user.name,
      username: user.username,
      bio: user.bio,
      location: user.location,
      motto: user.motto || 'Hayallerinin peşinden git! ⚽',
      avatar: user.avatar,
      coverPhoto: user.coverPhoto || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
      coverPosition: user.coverPosition || { x: 50, y: 50 },
      extraDetails: user.extraDetails,
      sportRole: user.sportRole,
      preferredSport: user.preferredSport,
      branch: user.branch,
      lookingForMates: user.lookingForMates || [],
      email: user.email || '',
      phoneNumber: user.phoneNumber || ''
    });
    setIsEditing(false);
  };

  /**
   * PURPOSE:
   * Takip et/Takipten çık eylemini yönetir.
   */
  const handleFollow = () => {
    if (isFollowing || isPending) {
      if (displayUser.userType === 'club') {
        unfollowClub(displayUser.id);
      } else {
        unfollowUser(displayUser.id);
      }
      if (!isOwnProfile && isFollowing) {
        setUser(prev => ({ ...prev, followers: prev.followers.filter(id => id !== currentUser.id) }));
      }
    } else {
      if (displayUser.userType === 'club') {
        followClub(displayUser.id);
      } else {
        followUser(displayUser.id);
      }
      if (!isOwnProfile && displayUser.privacySettings?.profileVisibility === 'public') {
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
          setEditData({...editData, coverPhoto: result});
          showToast('Kapak fotoğrafı güncellendi!');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-50 w-full h-full flex flex-col overflow-y-auto no-scrollbar bg-bg-sidebar"
      >
      {/* Header Cover */}
        <div className={cn(
          "relative h-48 shrink-0 group overflow-hidden z-0",
          isEditing && "cursor-grab active:cursor-grabbing"
        )}>
          <input 
            type="file" 
            ref={coverInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={(e) => handleFileChange(e, 'cover')} 
          />
          <motion.img 
            src={isEditing ? editData.coverPhoto : (displayUser.coverPhoto || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80')} 
            className="w-full h-full object-cover select-none pointer-events-none" 
            alt="cover"
            referrerPolicy="no-referrer"
            animate={{ 
              objectPosition: isEditing 
                ? `${editData.coverPosition.x}% ${editData.coverPosition.y}%`
                : `${(displayUser.coverPosition?.x ?? 50)}% ${(displayUser.coverPosition?.y ?? 50)}%`,
              scale: isEditing ? 1.05 : 1
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          />
          
          {isEditing && (
            <div 
              className="absolute inset-0 z-10"
              onMouseDown={(e) => {
                const startX = e.clientX;
                const startY = e.clientY;
                const initialX = editData.coverPosition.x;
                const initialY = editData.coverPosition.y;

                const onMouseMove = (moveEvent: MouseEvent) => {
                  const deltaX = (moveEvent.clientX - startX) / 5;
                  const deltaY = (moveEvent.clientY - startY) / 5;
                  
                  setEditData(prev => ({
                    ...prev,
                    coverPosition: {
                      x: Math.max(0, Math.min(100, initialX - deltaX)),
                      y: Math.max(0, Math.min(100, initialY - deltaY))
                    }
                  }));
                };

                const onMouseUp = () => {
                  window.removeEventListener('mousemove', onMouseMove);
                  window.removeEventListener('mouseup', onMouseUp);
                };

                window.addEventListener('mousemove', onMouseMove);
                window.addEventListener('mouseup', onMouseUp);
              }}
              onTouchStart={(e) => {
                const touch = e.touches[0];
                const startX = touch.clientX;
                const startY = touch.clientY;
                const initialX = editData.coverPosition.x;
                const initialY = editData.coverPosition.y;

                const onTouchMove = (moveEvent: TouchEvent) => {
                  const moveTouch = moveEvent.touches[0];
                  const deltaX = (moveTouch.clientX - startX) / 5;
                  const deltaY = (moveTouch.clientY - startY) / 5;
                  
                  setEditData(prev => ({
                    ...prev,
                    coverPosition: {
                      x: Math.max(0, Math.min(100, initialX - deltaX)),
                      y: Math.max(0, Math.min(100, initialY - deltaY))
                    }
                  }));
                };

                const onTouchEnd = () => {
                  window.removeEventListener('touchmove', onTouchMove);
                  window.removeEventListener('touchend', onTouchEnd);
                };

                window.addEventListener('touchmove', onTouchMove);
                window.addEventListener('touchend', onTouchEnd);
              }}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          
          {isEditing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
              <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-[10px] font-black uppercase tracking-widest text-white flex items-center gap-2 mb-2">
                <RefreshCcw size={12} className="animate-spin-slow" />
                {t('position_search')}
              </div>
              <button 
                className="bg-white text-black px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest pointer-events-auto hover:bg-gray-200 transition-colors"
                onClick={() => coverInputRef.current?.click()}
              >
                {t('change_image')}
              </button>
            </div>
          )}

          {/* Motto & Short Data in Cover */}
          <div className="absolute top-4 right-4 flex flex-col items-end gap-3 z-30">
            <div className="flex items-center gap-2">
              <Button 
                variant="glass"
                size="icon"
                onClick={onClose}
                className="w-8 h-8"
              >
                <X size={16} />
              </Button>
              {/* Action Buttons (Moved from fixed position) */}
              {!isOwnProfile && (
                <div className="flex items-center gap-2">
                  <Button 
                    variant="primary" 
                    className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg cut-corner-sm" 
                    style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                    onClick={() => showToast(t('messaging_coming_soon') || 'Mesajlaşma yakında!')}
                    title={t('message')}
                  >
                    <Send size={14} />
                  </Button>
                  <Button 
                    variant={isFollowing ? "secondary" : "primary"}
                    className={cn(
                      "h-8 px-4 flex items-center justify-center shadow-lg cut-corner font-black text-[10px] uppercase tracking-widest", 
                      isFollowing ? "bg-red-500/20 text-red-500 border-red-500/30" : 
                      isPending ? "bg-yellow-500/20 text-yellow-500 border-yellow-500/30" : ""
                    )} 
                    style={(!isFollowing && !isPending) ? { backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` } : {}}
                    onClick={handleFollow}
                  >
                    {isFollowing ? (
                      <UserCheck size={14} />
                    ) : isPending ? (
                      <Clock size={14} />
                    ) : (
                      <UserPlus size={14} />
                    )}
                  </Button>
                  {user.userType === 'club' && (
                    <Button 
                      variant={(currentUser?.clubMemberships?.some((m: any) => m.clubId === user.id)) ? "secondary" : "primary"}
                      className="h-8 px-4 flex items-center justify-center shadow-lg cut-corner font-black text-[10px] uppercase tracking-widest"
                      style={!(currentUser?.clubMemberships?.some((m: any) => m.clubId === user.id)) ? { backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` } : {}}
                      onClick={() => {
                        const m = currentUser?.clubMemberships?.find((m: any) => m.clubId === user.id);
                        if (m) {
                          leaveClubMembership(user.id);
                        } else {
                          requestClubMembership(user.id);
                        }
                      }}
                    >
                      <Users size={14} className="mr-2" />
                      {(currentUser?.clubMemberships?.find((m: any) => m.clubId === user.id)) 
                        ? (currentUser?.clubMemberships?.find((m: any) => m.clubId === user.id)?.status === 'pending' ? t('request_sent') || 'İstek Gönderildi' : t('leave_club') || 'Üyelikten Ayrıl') 
                        : t('join_club') || 'Üye Ol'}
                    </Button>
                  )}
                  <Button 
                    variant="primary"
                    className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg cut-corner-sm" 
                    style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                    onClick={() => setActiveTab('ai-scout' as any)}
                    title="AI Scout"
                  >
                    <Brain size={14} />
                  </Button>
                  {isTargetAthlete && user.membershipTier === 'Elit' && (
                    <Button 
                      variant="primary"
                      className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg cut-corner-sm" 
                      style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                      onClick={() => setActiveTab('ai-coach' as any)} 
                      title="AI Antrenör"
                    >
                      <Target size={14} />
                    </Button>
                  )}
                  <Button 
                    variant="primary"
                    className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg cut-corner-sm" 
                    style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                    onClick={() => setShowReviewModal(true)}
                    title={t('rate') || 'Değerlendir'}
                  >
                    <Star size={14} />
                  </Button>
                  {user.lookingForMates && user.lookingForMates.some((l: any) => l.isEnabled) && (
                    <Button 
                      variant="primary"
                      className="w-[30px] h-[30px] p-0 flex items-center justify-center shadow-lg cut-corner-sm" 
                      style={{ backgroundColor: accentColor, boxShadow: `0 4px 10px ${accentColor}44` }}
                      onClick={() => showToast(t('challenge_sent') || 'Davet gönderildi!')}
                      title={t('send_challenge') || 'Davet Et'}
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
                  className="bg-black/60 border border-white/20 cut-corner-sm p-2 text-[10px] text-white font-bold italic w-full resize-none outline-none backdrop-blur-md transition-colors"
                  style={{ outlineColor: accentColor }}
                  rows={2}
                />
              ) : (
                <div className="bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-2xl p-2 cut-corner-sm">
                  <p className="text-[10px] text-white font-bold italic leading-tight">
                    "{isFilteringEnabled ? censorText(editData.motto || '', blockedWords) : editData.motto}"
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

        <div className="flex-1 relative z-10 pb-safe">
          <div className="px-6 pb-6 relative">
            <div className="flex justify-between items-start">
              {/* Avatar Layering using negative top margin */}
              <div className="relative -mt-20 z-[100] group inline-block transform -translate-y-[30%]">
                <input 
                  type="file" 
                  ref={avatarInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={(e) => handleFileChange(e, 'avatar')} 
                />
                <div 
                  className={cn(
                    "relative p-1 rounded-full transition-all duration-300 group-hover:shadow-[0_0_30px_var(--accent-color)]",
                    user.hasStory ? "animate-[spin_3s_linear_infinite]" : "hover:scale-105"
                  )}
                  style={user.hasStory ? { 
                    background: 'conic-gradient(from 0deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #8b00ff, #ff0000)',
                    '--accent-color': accentColor 
                  } as any : { '--accent-color': accentColor } as any}
                >
                  <div className={cn("p-1 bg-bg-sidebar rounded-full", user.hasStory && "bg-transparent")}>
                    <Avatar 
                      src={editData.avatar} 
                      size="xl" 
                      cut={true}
                      className="w-32 h-32 border-none shadow-2xl" 
                      roleEmoji={user.role === 'admin' ? '🛡️' : SPORT_ROLES[user.branch as keyof typeof SPORT_ROLES]?.find(r => r.name === user.sportRole)?.emoji}
                      roleName={user.role === 'admin' ? 'Admin' : user.sportRole}
                      sportEmoji={user.branch ? (SPORT_ROLES[user.branch as keyof typeof SPORT_ROLES]?.[0]?.emoji || '🏅') : undefined}
                    />
                    {isEditing && (
                      <button 
                        className="absolute inset-0 cut-corner bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-[10px] font-black text-white uppercase tracking-tighter transition-all hover:bg-black/80 z-30"
                        onClick={(e) => {
                          e.stopPropagation();
                          avatarInputRef.current?.click();
                        }}
                      >
                        <div className="w-8 h-8 cut-corner-sm bg-white/20 flex items-center justify-center mb-1">
                          <Camera size={14} />
                        </div>
                        Fotoğrafı<br/>Değiştir
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons Right Side Area - Removed Profile Edit button from here */}
              <div className="pt-4 flex gap-2 z-10">
              </div>
            </div>

            {/* User Info Grid */}
            <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-6 mt-4">
              <div className="flex flex-col items-start gap-4 flex-1 w-full">
                <div className="text-left w-full relative">
                  {!isContentVisible && !isOwnProfile ? (
                    <div className="card-base p-8 text-center flex flex-col items-center justify-center gap-4 bg-black/40 border-lime-primary/20">
                      <div className="w-16 h-16 bg-lime-primary/10 rounded-full flex items-center justify-center text-accent-primary">
                        <Lock size={32} />
                      </div>
                      <div>
                        <h3 className="text-lg font-black uppercase tracking-widest italic">{t('private_account')}</h3>
                        <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mt-1">
                          {t('private_account_desc')}
                        </p>
                      </div>
                      {!isFollowing && (
                        <Button 
                          variant="primary" 
                          className={cn(
                            "h-9 w-9 flex items-center justify-center cut-corner font-black text-[10px] uppercase tracking-widest",
                            isPending ? "bg-yellow-500/20 text-yellow-500 border-yellow-500/30" : ""
                          )}
                          style={!isPending ? { backgroundColor: accentColor } : {}}
                          onClick={handleFollow}
                          title={isPending ? 'İstek Gönderildi' : t('follow')}
                        >
                          {isPending ? <Clock size={16} /> : <UserPlus size={16} />}
                        </Button>
                      )}
                    </div>
                  ) : isEditing ? (
                    <div className="space-y-3 max-w-md w-full">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 space-y-1">
                          <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">{t('name_surname')}</label>
                          <Input 
                            value={editData.name}
                            onChange={e => setEditData({...editData, name: e.target.value})}
                            className="text-xl font-black italic uppercase h-10"
                          />
                        </div>
                        <div className="flex gap-1 pt-5">
                          <button 
                            onClick={handleSave}
                            className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 shadow-lg transition-all"
                            title={t('save')}
                          >
                            <Check size={16} />
                          </button>
                          <button 
                            onClick={handleCancelEditing}
                            className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 shadow-lg transition-all"
                            title={t('cancel')}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">{t('username')}</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-black text-text-primary/40">@</span>
                          <Input 
                            value={editData.username}
                            disabled={true}
                            className="pl-7 text-sm font-black h-9 opacity-50 cursor-not-allowed"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">{t('location')}</label>
                        <Input 
                          value={editData.location}
                          onChange={e => setEditData({...editData, location: e.target.value})}
                          className="text-xs h-8"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">{t('email')}</label>
                        <Input 
                          value={editData.email}
                          onChange={e => setEditData({...editData, email: e.target.value})}
                          className="text-xs h-8"
                          type="email"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">{t('phone_number')}</label>
                        <Input 
                          value={editData.phoneNumber}
                          onChange={e => setEditData({...editData, phoneNumber: e.target.value})}
                          className="text-xs h-8"
                          type="tel"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="w-full">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-col flex-1">
                          <div className="flex items-center gap-3">
                            <h2 className="text-3xl font-black tracking-tighter italic uppercase leading-none">
                              {editData.name}
                            </h2>
                            <div className="flex items-center gap-2">
                              {user.membershipTier && user.membershipTier !== 'Standart' && (
                                <motion.div 
                                  whileHover={{ scale: 1.05 }}
                                  className={cn(
                                    "px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 shadow-xl transition-all duration-300",
                                    user.membershipTier === 'Elit' 
                                      ? "bg-gradient-to-r from-[#0d0d0d] via-[#1a1711] to-[#0d0d0d] text-[#D4AF37] border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.25)] elite-card-glow" 
                                      : "bg-blue-500 text-white shadow-blue-500/20"
                                  )}
                                >
                                  {user.membershipTier === 'Elit' ? <Crown size={10} className="stroke-[2.5]" /> : <Zap size={10} />}
                                  {user.membershipTier}
                                </motion.div>
                              )}
                              {user.isVerified && (
                                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white shadow-lg shadow-blue-500/20">
                                  ✓
                                </div>
                              )}
                              
                              {/* Edit Icon Button */}
                              {user.id === currentUser.id && (
                                <div className="flex items-center">
                                  {user.privacySettings?.profileVisibility === 'private' && (
                                    <button
                                      onClick={() => setShowFollowRequestsModal(true)}
                                      className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all ml-1 shadow-[0_0_10px_rgba(59,130,246,0.1)]"
                                      title="Takip İstekleri"
                                    >
                                      <Bell size={14} />
                                    </button>
                                  )}
                                  <button
                                    onClick={() => setIsEditing(true)}
                                    className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 hover:bg-orange-500/20 hover:border-orange-500/40 transition-all ml-1 shadow-[0_0_10px_rgba(249,115,22,0.1)]"
                                    title="Profili Düzenle"
                                  >
                                    <Edit2 size={14} />
                                  </button>
                                </div>
                              )}
                            </div>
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
                      </div>
                      <div className="font-black text-sm mt-1" style={{ color: accentColor }}>@{editData.username}</div>
                      <div className="flex items-center gap-1 text-[10px] text-text-primary/40 mt-1 uppercase font-bold tracking-widest">
                        <MapPin size={10} /> {editData.location}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-6">
              {!isContentVisible && !isOwnProfile ? null : isEditing ? (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">{t('bio')}</label>
                    <Textarea 
                      value={editData.bio}
                      onChange={e => setEditData({...editData, bio: e.target.value})}
                      className="h-[120px] text-sm italic leading-relaxed"
                      placeholder={t('bio_placeholder') || 'Kendinizden bahsedin...'}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">{t('role_selection')}</label>
                      <Input 
                        value={sportSearch}
                        onChange={e => setSportSearch(e.target.value)}
                        placeholder={t('role_search') || 'Rol ara...'}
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
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">Tercih Edilen Spor</label>
                      <select 
                        value={editData.preferredSport || ''}
                        onChange={e => setEditData({...editData, preferredSport: e.target.value as SportBranch})}
                        className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl p-3 text-xs outline-none focus:border-current transition-colors h-10"
                        style={{ focusColor: accentColor } as any}
                      >
                        <option value="" className="bg-bg-sidebar">Seçiniz</option>
                        {SPORTS_DATA.map(s => (
                          <option key={s.id} value={s.id} className="bg-bg-sidebar">{s.emoji} {s.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest ml-1">{t('physical_technical_details')}</label>
                      
                      <div className="bg-text-primary/5 rounded-2xl p-4 space-y-4 border border-white/5">
                        {/* Standard Athlete Metrics */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <span className="text-[9px] font-black text-text-primary/30 uppercase tracking-tighter">{t('physical_metric')}</span>
                            <Select 
                              value="height" // Logic to track current selected generic key
                              onChange={(e) => {
                                // Logic to change metric type if needed
                              }}
                              className="text-[10px]"
                            >
                              <option value="height">📏 {t('height')}</option>
                              <option value="weight">⚖️ {t('weight')}</option>
                              <option value="age">🎂 {t('age')}</option>
                              <option value="blood_type">🩸 {t('blood_type')}</option>
                              <option value="dominant_foot">👣 {t('dominant_foot')}</option>
                              <option value="dominant_hand">✍️ {t('dominant_hand')}</option>
                              <option value="stamina">🫁 {t('stamina')}</option>
                              <option value="speed">⚡ {t('speed')}</option>
                              <option value="strength">💪 {t('strength')}</option>
                              <option value="technique">🪄 {t('technique')}</option>
                            </Select>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[9px] font-black text-text-primary/30 uppercase tracking-tighter">{t('value')}</span>
                            <Input 
                              placeholder="..."
                              value={editData.extraDetails?.['Boy'] || ''}
                              onChange={(e) => setEditData({...editData, extraDetails: { ...editData.extraDetails, 'Boy': e.target.value }})}
                              className="h-9 text-xs font-bold"
                            />
                          </div>
                        </div>

                        {/* Professional Sports Interests Multi-Select */}
                        <div className="space-y-2">
                          <span className="text-[9px] font-black text-text-primary/30 uppercase tracking-tighter">{t('interested_sport_fields')}</span>
                          <div className="flex flex-wrap gap-1.5 p-2 bg-black/20 rounded-xl border border-white/5 min-h-[44px]">
                            {(editData.extraDetails?.['İlgi Alanları'] || '').split(',').filter(Boolean).map(interest => {
                              const s = SPORTS_DATA.find(sd => sd.name === interest.trim());
                              return (
                                <div key={interest} className="flex items-center gap-1.5 bg-lime-primary text-black px-2 py-1 rounded-lg text-[10px] font-black group transition-all hover:pr-1" style={{ backgroundColor: accentColor }}>
                                  <span>{s?.emoji || '🏅'}</span>
                                  <span>{interest.trim()}</span>
                                  <button 
                                    onClick={() => {
                                      const current = (editData.extraDetails?.['İlgi Alanları'] || '').split(',').filter(Boolean).map((i: string) => i.trim());
                                      const updated = current.filter((i: string) => i !== interest.trim()).join(', ');
                                      setEditData({
                                        ...editData,
                                        extraDetails: { ...editData.extraDetails, 'İlgi Alanları': updated }
                                      });
                                    }}
                                    className="w-4 h-4 rounded-full bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                  >
                                    <X size={10} />
                                  </button>
                                </div>
                              );
                            })}
                            <select 
                              className="bg-transparent border-none outline-none text-[10px] font-bold flex-1 cursor-pointer min-w-[100px] text-white/40 focus:text-white"
                              onChange={(e) => {
                                const selectedSportArr = (editData.extraDetails?.['İlgi Alanları'] || '').split(',').filter(Boolean).map((i: string) => i.trim());
                                if (e.target.value && !selectedSportArr.includes(e.target.value)) {
                                  const updated = [...selectedSportArr, e.target.value].join(', ');
                                  setEditData({
                                    ...editData,
                                    extraDetails: { ...editData.extraDetails, 'İlgi Alanları': updated }
                                  });
                                }
                                e.target.value = '';
                              }}
                            >
                              <option value="" className="bg-bg-sidebar">{t('add_sport')}</option>
                              {SPORTS_DATA.map(s => (
                                <option key={s.id} value={s.name} className="bg-bg-sidebar">{s.emoji} {s.name}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Custom Details List */}
                        <div className="space-y-2 pt-2 border-t border-white/5">
                          {Object.entries(editData.extraDetails || {}).filter(([k]) => !['Boy', 'İlgi Alanları'].includes(k)).map(([key, value]) => (
                            <div key={key} className="flex gap-2 items-center animate-in fade-in slide-in-from-left-2">
                              <Input 
                                value={key}
                                placeholder="Özellik"
                                className="w-1/3 text-[10px] h-8 font-bold"
                                onChange={(e) => {
                                  const newDetails = { ...editData.extraDetails };
                                  const val = newDetails[key];
                                  delete newDetails[key];
                                  newDetails[e.target.value] = val;
                                  setEditData({...editData, extraDetails: newDetails});
                                }}
                              />
                              <Input 
                                value={String(value)}
                                placeholder="Değer"
                                className="flex-1 text-[10px] h-8"
                                onChange={(e) => {
                                  setEditData({
                                    ...editData, 
                                    extraDetails: { ...editData.extraDetails, [key]: e.target.value }
                                  });
                                }}
                              />
                              <button 
                                onClick={() => {
                                  const newDetails = { ...editData.extraDetails };
                                  delete newDetails[key];
                                  setEditData({...editData, extraDetails: newDetails});
                                }}
                                className="text-red-500/40 hover:text-red-500 p-2 hover:bg-red-500/10 rounded-lg transition-all"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                        
                        <Button 
                          variant="secondary"
                          className="w-full text-[9px] font-black uppercase tracking-widest py-2 border-dashed border bg-transparent text-text-primary/40 hover:text-text-primary hover:border-text-primary/30 transition-all rounded-xl"
                          onClick={() => {
                            setEditData({
                              ...editData,
                              extraDetails: { ...editData.extraDetails, [t('new_feature') || `Yeni Özellik`]: "" }
                            });
                          }}
                        >
                          {t('add_special_detail')}
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl border" style={{ backgroundColor: `${accentColor}1a`, borderColor: `${accentColor}33` }}>
                      <div>
                        <div className="text-xs font-bold text-text-primary">{t('mate_search')}</div>
                        <div className="text-[10px] text-text-primary/40">{t('mate_search_desc')}</div>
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
                    <span className="flex items-center gap-1.5 bg-text-primary/5 px-2 py-1 rounded-lg"><Calendar size={12} style={{ color: accentColor }} /> {t('joined')} 2023</span>
                    {user.lookingForMates && user.lookingForMates.some((l: any) => l.isEnabled) && (
                      <div className="flex flex-wrap gap-2">
                        {user.lookingForMates.filter((l: any) => l.isEnabled).map((l: any) => {
                          const sport = SPORTS_DATA.find(s => s.id === l.branch);
                          return (
                            <span key={l.branch} className="flex items-center gap-1.5 px-2 py-1 rounded-lg border" style={{ backgroundColor: `${accentColor}1a`, color: accentColor, borderColor: `${accentColor}33` }}>
                              <UserPlus size={12} /> {sport?.emoji} {sport?.name} {t('looking_for_mate') || 'Arkadaşı Arıyor'}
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
                      {isFilteringEnabled ? censorText(editData.bio || '', blockedWords) : editData.bio}
                    </p>
                    {/* Role Specific Details */}
                    {user.sportRole && (
                      <div className="mt-4 pl-2 space-y-4">
                        {canSee('showAwards') && <TrophyCabinet />}
                        
                        {/* Conquered Courts */}
                        {canSee('showMatches') && (
                          <div className="space-y-2">
                            <div className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                              {t('conquered_courts') || 'Fethettiği Sahalar'}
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
                        )}

                        {canSee('showStats') && user.extraDetails && Object.keys(user.extraDetails).length > 0 && (
                          <>
                            <div className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest mt-6 mb-2">
                              {user.sportRole} {t('metrics') || 'Metrikleri'}
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                              {Object.entries(user.extraDetails).map(([key, value]) => (
                                <div key={key} className="bg-text-primary/5 border border-text-primary/10 rounded-xl p-3 flex flex-col justify-center">
                                  <span className="text-[9px] font-bold text-text-primary/50 uppercase tracking-widest mb-1 truncate">{key}</span>
                                  <span className="text-sm font-black text-text-primary truncate">{String(value)}</span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Follow/Following Info */}
            {!isEditing && canSee('showFollowers') && (
              <div className="flex items-center gap-8 mb-8">
                <div 
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => setFollowModalType('followers')}
                >
                  <span className="text-2xl font-black transition-colors" style={{ color: followModalType === 'followers' ? accentColor : undefined }}>{formatNumber(displayFollowers.length)}</span>
                  <span className="text-[10px] text-text-primary/40 uppercase tracking-widest group-hover:text-text-primary transition-colors">{t('followers')}</span>
                </div>
                <div 
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => setFollowModalType('following')}
                >
                  <span className="text-2xl font-black transition-colors" style={{ color: followModalType === 'following' ? accentColor : undefined }}>{formatNumber(displayFollowing.length)}</span>
                  <span className="text-[10px] text-text-primary/40 uppercase tracking-widest group-hover:text-text-primary transition-colors">{t('following')}</span>
                </div>
              </div>
            )}

            {/* Tabs */}
            {isContentVisible && (
              <div className="flex border-b border-text-primary/10 mb-4 overflow-x-auto no-scrollbar">
                <button 
                  className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'card' ? "border-current" : "border-transparent text-text-primary/40")}
                  style={activeTab === 'card' ? { color: displayUser.membershipTier === 'Elit' ? '#D4AF37' : accentColor, borderColor: displayUser.membershipTier === 'Elit' ? '#D4AF37' : accentColor } : {}}
                  onClick={() => { setActiveTab('card' as any); setActiveProfileTab('card' as any); }}
                >
                  {displayUser.membershipTier === 'Elit' ? '👑 Elit Lisans Kartı' : '🏆 Oyuncu Lisansı'}
                </button>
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
                    {t('my_mates') || 'Saha Arkadaşlarım'}
                  </button>
                )}
                {isOwnProfile && (
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'bookings' ? "border-current" : "border-transparent text-text-primary/40")}
                    style={activeTab === 'bookings' ? { color: accentColor, borderColor: accentColor } : {}}
                    onClick={() => { setActiveTab('bookings'); setActiveProfileTab('bookings'); }}
                  >
                    {t('my_bookings') || 'Rezervasyonlarım'}
                  </button>
                )}
                <button 
                  className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'followed-clubs' ? "border-current" : "border-transparent text-text-primary/40")}
                  style={activeTab === 'followed-clubs' ? { color: accentColor, borderColor: accentColor } : {}}
                  onClick={() => { setActiveTab('followed-clubs'); setActiveProfileTab('followed-clubs' as any); }}
                >
                  {t('following')}
                </button>
                {canSee('showMedia') && (
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'saved' ? "border-current" : "border-transparent text-text-primary/40")}
                    style={activeTab === 'saved' ? { color: accentColor, borderColor: accentColor } : {}}
                    onClick={() => { setActiveTab('saved'); setActiveProfileTab('saved'); }}
                  >
                    {t('saved')}
                  </button>
                )}
                {canSee('showStats') && (
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'ai-scout' ? "border-current" : "border-transparent text-text-primary/40")}
                    style={activeTab === 'ai-scout' ? { color: accentColor, borderColor: accentColor } : {}}
                    onClick={() => { setActiveTab('ai-scout'); setActiveProfileTab('ai-scout'); }}
                  >
                    {t('ai_scout_analysis') || 'AI Scout Analizi'}
                  </button>
                )}
                {canSee('showHealth') && (
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'health' ? "border-current" : "border-transparent text-text-primary/40")}
                    style={activeTab === 'health' ? { color: accentColor, borderColor: accentColor } : {}}
                    onClick={() => { setActiveTab('health'); setActiveProfileTab('health'); }}
                  >
                    Sağlık & Performans
                  </button>
                )}
                {canSee('showReviews') && (
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'reviews' ? "border-current" : "border-transparent text-text-primary/40")}
                    style={activeTab === 'reviews' ? { color: accentColor, borderColor: accentColor } : {}}
                    onClick={() => { setActiveTab('reviews'); setActiveProfileTab('reviews' as any); }}
                  >
                    Değerlendirmeler
                  </button>
                )}
                <button 
                  className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'comments' ? "border-current" : "border-transparent text-text-primary/40")}
                  style={activeTab === 'comments' ? { color: accentColor, borderColor: accentColor } : {}}
                  onClick={() => { setActiveTab('comments'); setActiveProfileTab('comments' as any); }}
                >
                  Yorumlar
                </button>
                {isViewerScout && isTargetAthlete && !isOwnProfile && (
                  <button 
                    className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'scout-analysis' ? "border-current" : "border-transparent text-text-primary/40")}
                    style={activeTab === 'scout-analysis' ? { color: accentColor, borderColor: accentColor } : {}}
                    onClick={() => { setActiveTab('scout-analysis' as any); }}
                  >
                    Yetenek Analizi
                  </button>
                )}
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
                      className={cn("px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap", activeTab === 'matchmaker' ? "border-current" : "border-transparent text-text-primary/40")}
                      style={activeTab === 'matchmaker' ? { color: accentColor, borderColor: accentColor } : {}}
                      onClick={() => { setActiveTab('matchmaker' as any); }}
                    >
                      Sanal Eşleştirici
                    </button>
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
            )}

            {/* Content */}
            {!isContentVisible ? (
              !isOwnProfile && <div className="py-20 text-center text-text-primary/20 italic font-black uppercase tracking-widest text-[10px]">İçeriği görmek için takip etmelisin.</div>
            ) : activeTab === 'card' ? (
              <div className="pb-20">
                <PlayerCard user={displayUser} />
              </div>
            ) : activeTab === 'scout-analysis' ? (
              <div className="pb-20">
                <AthleteScoutAnalysis athlete={displayUser} />
              </div>
            ) : activeTab === 'notifications' ? (
                <ProfileNotifications />
              ) : activeTab === 'followed-clubs' ? (
                <ProfileFollowing user={displayUser} accentColor={accentColor} />
            ) : activeTab === 'matchmaker' ? (
              <div className="pb-20 space-y-6">
                <div className="card-base p-6 border-lime-primary/20 bg-lime-primary/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Zap size={100} className="text-lime-primary" />
                  </div>
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-lime-primary/20 flex items-center justify-center text-lime-primary shadow-[0_0_15px_rgba(163,230,53,0.3)]">
                      <Brain size={24} />
                    </div>
                    <div>
                      <h3 className="font-black uppercase tracking-widest italic text-lg leading-none">Sanal Eşleştirici</h3>
                      <p className="text-[9px] text-lime-primary/60 font-black uppercase tracking-[0.2em] mt-1">Sanal Koç Destekli Neural Network</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                    <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <Target size={16} className="text-lime-primary" />
                           <span className="text-[10px] font-black uppercase tracking-widest">Precision Filtering</span>
                        </div>
                        <Toggle 
                          checked={true} 
                          onChange={() => showToast('Matchmaker hassasiyeti güncellendi.')}
                        />
                      </div>
                      <p className="text-[10px] text-white/40 leading-relaxed uppercase font-bold">
                        Sadece senin yetenek seviyenle %95+ uyumlu oyuncuları listele.
                      </p>
                    </div>

                    <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <Flame size={16} className="text-orange-500" />
                           <span className="text-[10px] font-black uppercase tracking-widest">Heat Map Discovery</span>
                        </div>
                        <Toggle 
                          checked={false} 
                          onChange={() => showToast('Isı haritası aktif edildi.')}
                        />
                      </div>
                      <p className="text-[10px] text-white/40 leading-relaxed uppercase font-bold">
                        Şu an sahada olan en yoğun "Saha Arkadaşı" aranan bölgeleri göster.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/5 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                       <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Suggested Combatants</h4>
                       <span className="text-[8px] font-mono text-lime-primary">SYNETH-ACTIVE</span>
                    </div>
                    <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                      {suggestedMatches.map(u => (
                        <div key={u.id} className="shrink-0 flex flex-col items-center gap-2 group cursor-pointer" onClick={() => showToast(`${u.name} ile eşleşme isteği gönderildi.`)}>
                          <div className="relative">
                            <div className="absolute -inset-1 bg-lime-primary/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity" />
                            <img src={u.avatar} className="w-12 h-12 rounded-full border-2 border-white/10 relative z-10" />
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-lime-primary rounded-full flex items-center justify-center text-[8px] font-black text-black z-20">
                              {u.matchScore}%
                            </div>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-tight truncate w-16 text-center">{u.name.split(' ')[0]}</span>
                          <span className="text-[7px] text-lime-primary/60 font-bold uppercase truncate w-16 text-center">{u.matchReason}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card-base p-6 flex items-center justify-between group cursor-pointer hover:border-lime-primary/40 transition-all bg-gradient-to-r from-bg-sidebar to-lime-primary/5">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-xl bg-lime-primary/10 flex items-center justify-center text-lime-primary group-hover:scale-110 transition-transform">
                        <Zap size={20} />
                     </div>
                     <div>
                       <div className="text-xs font-black uppercase tracking-widest italic">Fast-Track Matching</div>
                       <div className="text-[9px] font-bold text-white/30 uppercase tracking-[0.2em] mt-0.5">Skip the queue, find a match in <span className="text-lime-primary">30s</span></div>
                     </div>
                   </div>
                   <div className="h-8 px-4 rounded-full bg-lime-primary text-black font-black text-[9px] uppercase tracking-widest flex items-center justify-center">
                     Boost Me
                   </div>
                </div>
              </div>
            ) : activeTab === 'settings' ? (
              <SettingsPanel />
            ) : activeTab === 'bookings' ? (
              <ProfileBookings onDiscoverCourts={() => { onClose(); setGlobalTab(5); }} />
            ) : activeTab === 'history' ? (
              <ProfileHistory transactions={displayUser.transactions || []} accentColor={accentColor} />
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
              <ProfileHealth user={displayUser} />
            ) : activeTab === 'reviews' ? (
              <ProfileReviews 
                user={displayUser} 
                isOwnProfile={isOwnProfile} 
                accentColor={accentColor} 
                onShowReviewModal={() => setShowReviewModal(true)} 
              />
            ) : activeTab === 'comments' ? (
              <ProfileComments user={displayUser} accentColor={accentColor} />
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
                  <p className="text-xs text-text-primary/60">Bu kart senin sahadaki performansını ve yeteneklerini temsil eder. Maçlar kazandıkça ve Sanal Koç analizleri yaptıkça gelişir.</p>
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
              <ProfileMates user={displayUser} />
            ) : (
              <ProfilePosts 
                posts={activeTab === 'posts' ? posts.filter(p => p.authorId === displayUser.id) : posts.filter(p => (displayUser.savedPosts || []).includes(p.id))}
                accentColor={accentColor}
                onPostClick={(postId) => {
                  setActivePostId(postId);
                  setGlobalTab(0);
                  onClose?.();
                }}
              />
            )}
          </div>
        </div>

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
              {(followModalType === 'followers' ? displayFollowers : displayFollowing).map((id: string) => {
                const followUser = users.find(u => u.id === id);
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
                        className="h-8 w-8 flex items-center justify-center transition-colors p-0 rounded-full"
                        style={{ borderColor: `${accentColor}4d`, color: accentColor }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = accentColor}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        title="Takip Et"
                      >
                        <UserPlus size={14} />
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
                        "h-8 w-8 flex items-center justify-center transition-colors p-0 rounded-full",
                        currentUser.following?.includes(followUser.id) 
                          ? "border-text-primary/20 text-text-primary/60 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30" 
                          : "hover:text-black"
                      )}
                      style={!currentUser.following?.includes(followUser.id) ? { borderColor: `${accentColor}4d`, color: accentColor } : {}}
                      onMouseEnter={(e) => { if (!currentUser.following?.includes(followUser.id)) e.currentTarget.style.backgroundColor = accentColor; }}
                      onMouseLeave={(e) => { if (!currentUser.following?.includes(followUser.id)) e.currentTarget.style.backgroundColor = 'transparent'; }}
                      title={currentUser.following?.includes(followUser.id) ? 'Takip Ediliyor' : 'Takip Et'}
                    >
                      {currentUser.following?.includes(followUser.id) ? <UserCheck size={14} /> : <UserPlus size={14} />}
                    </Button>
                  </div>
                );
              })}
              {(followModalType === 'followers' ? displayFollowers : displayFollowing).length === 0 && (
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
      {showFollowRequestsModal && (
         <FollowRequestsModal onClose={() => setShowFollowRequestsModal(false)} />
      )}
    </motion.div>
    </>
  );
};

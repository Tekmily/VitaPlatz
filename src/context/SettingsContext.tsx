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
    const translations: Record<string, Record<string, string>> = {
      TR: {
        'booking_success': 'Rezervasyon başarıyla oluşturuldu!',
        'booking_error_conflict': 'pozisyonu zaten dolu.',
        'court': 'Saha',
        'courts': 'Sahalar',
        'like': 'Beğen',
        'unlike': 'Beğenme',
        'comment': 'Yorum Yap',
        'repost': 'Yeniden Paylaş',
        'unrepost_confirm': 'Bu paylaşımı geri almak istiyor musunuz?',
        'unshare_story_confirm': 'Hikayeyi kaldırmak istediğinizden emin misiniz?',
        'share_story': 'Hikayeye Ekle',
        'save': 'Kaydet',
        'saved': 'Kaydedildi',
        'view_all_comments': 'Tüm Yorumları Görüntüle',
        'reply': 'Yanıtla',
        'add_comment': 'Düşüncelerini paylaş...',
        'send': 'Gönder',
        'no_comments': 'Henüz yorum yok. İlk yorumu sen yap!',
        'following': 'Takip Ediliyor',
        'follow': 'Takip Et',
        'edit_profile': 'Profili Düzenle',
        'share': 'Paylaş',
        'reposts': 'Tekrar Paylaşımlar',
        'likes': 'Beğeni',
        'followers': 'Takipçi',
        'following_count': 'Takip Edilen',
        'cancel': 'İptal',
        'name_surname': 'Ad Soyad',
        'username': 'Kullanıcı Adı',
        'location': 'Konum',
        'email': 'E-posta',
        'phone_number': 'Telefon Gsm',
        'bio': 'Biyografi',
        'role_selection': 'Rol Seçimi',
        'physical_technical_details': 'Fiziksel / Teknik Detaylar (İsteğe Bağlı)',
        'physical_metric': 'Fiziksel Veri',
        'value': 'Değer',
        'interested_sport_fields': 'İlgilenilen Spor Alanları',
        'add_special_detail': '+ Özel Detay Ekle',
        'mate_search': 'Saha Arkadaşı Arama',
        'mate_search_desc': 'Hangi sporlarda takım arkadaşı aradığınızı seçin.',
        'joined': 'Katıldı',
        'height': 'Boy',
        'weight': 'Kilo',
        'age': 'Yaş',
        'blood_type': 'Kan Grubu',
        'dominant_foot': 'Baskın Ayak',
        'dominant_hand': 'Baskın El',
        'stamina': 'Dayanıklılık',
        'speed': 'Hız',
        'strength': 'Güç',
        'technique': 'Teknik',
        'add_sport': 'Spor Ekle...',
        'position_search': 'Sürükleyerek Pozisyonu Ayarla',
        'change_image': 'Görseli Değiştir',
        'private_account': 'Bu hesap gizlidir.',
        'private_account_desc': 'Gönderileri ve bilgileri görmek için kullanıcıyı takip etmelisin.',
        'follow_to_see': 'Gönderileri Görmek İçin Takip Et',
        'gift': 'Hediye',
        'gift_feature_coming_soon': 'Hediye gönderme özelliği yakında!',
        'show_more': 'devamını oku',
        'show_less': 'daha az',
        'feed': 'Akış',
        'explore': 'Keşfet',
        'reels': 'Reels',
        'live': 'Canlı',
        'sports_center': 'Spor Merkezi',
        'ai_coach': 'AI Antrenör',
        'matches': 'Maçlar',
        'clubs': 'Kulüpler',
        'fan_hubs': 'Fan Hubları',
        'leaderboard': 'Liderlik Tablosu',
        'payment': 'Ödemeler',
        'tournaments': 'Turnuvalar',
        'pro_hub': 'Pro Hub',
        'owner_panel': 'Owner Paneli',
        'create': 'Oluştur',
        'logout': 'Çıkış Yap',
        'message': 'Mesaj',
        'unfollow': 'Takibi Bırak',
        'new_feature': 'Yeni Özellik',
        'looking_for_mate': 'Arkadaşı Arıyor',
        'conquered_courts': 'Fethettiği Sahalar',
        'metrics': 'Metrikleri',
        'my_mates': 'Saha Arkadaşlarım',
        'my_bookings': 'Rezervasyonlarım',
        'ai_scout_analysis': 'AI Scout Analizi',
        'posts': 'Paylaşımlar',
        'request_sent': 'İstek Gönderildi',
        'join_club': 'Üye Ol',
        'leave_club': 'Üyelikten Ayrıl',
        'rate': 'Değerlendir',
        'send_challenge': 'Davet Et',
        'challenge_sent': 'Davet gönderildi!',
        'messaging_coming_soon': 'Mesajlaşma yakında!',
        'admin_refunds': 'İadeler',
        'admin_transfer': 'Transfer',
        'admin_expenses': 'Giderler',
        'admin_ads': 'Reklamlar',
        'admin_reviews': 'Değerlendirmeler',
        'user': 'Kullanıcı',
        'virtual_money': 'Sanal Para',
        'yours': 'Senin',
        'reels_feed': 'Reels Akışı',
        'no_posts_yet': 'Henüz gönderi yok',
        'feed_empty_desc': 'Akış şu an boş görünüyor.',
        'refresh_feed': 'Akışı Yenile',
        'replying_to': 'Yanıtlanıyor',
        'reposted_by': 'Yeniden Paylaşanlar',
        'live_streams': 'Canlı Yayınlar',
        'agenda': 'Gündemdekiler',
        'video': 'Video',
        'photo': 'Fotoğraf',
        'text': 'Metin',
        'content_not_found': 'İçerik Bulunamadı',
        'content_not_found_desc': 'Seçtiğiniz filtrelere uygun içerik bulunmuyor. Lütfen farklı etiketler deneyin.',
        'clear_filters': 'Filtreleri Temizle',
        'comment_success': 'Yorum başarıyla gönderildi!',
        'write_comment': 'Bir yorum yaz...',
        'all': 'Tümü',
        'search_placeholder': 'Ara...',
        'searching': 'Aranıyor',
        'follow_back': 'Geri Takip Et',
        'notifications': 'Bildirimler',
        'notif_likes': 'Beğeniler',
        'notif_comments': 'Yorumlar',
        'notif_follows': 'Takipler',
        'notif_matches': 'Maçlar ve Etkinlikler',
        'mark_all_read': 'Tümünü Okundu İşaretle',
        'clear_all': 'Tümünü Temizle',
        'turn_on_notifications': 'Bildirimleri Aç',
        'no_notifications': 'Henüz bir bildiriminiz yok.',
        'new': 'YENİ',
        'accept': 'Kabul Et',
        'decline': 'Reddet',
      },
      EN: {
        'booking_success': 'Booking created successfully!',
        'booking_error_conflict': 'position is already occupied.',
        'court': 'Court',
        'courts': 'Courts',
        'like': 'Like',
        'unlike': 'Unlike',
        'comment': 'Comment',
        'repost': 'Repost',
        'unrepost_confirm': 'Do you want to undo this repost?',
        'unshare_story_confirm': 'Are you sure you want to remove the story?',
        'share_story': 'Add to Story',
        'save': 'Save',
        'saved': 'Saved',
        'view_all_comments': 'View All Comments',
        'reply': 'Reply',
        'add_comment': 'Share your thoughts...',
        'send': 'Send',
        'no_comments': 'No comments yet. Be the first to comment!',
        'following': 'Following',
        'follow': 'Follow',
        'edit_profile': 'Edit Profile',
        'share': 'Share',
        'reposts': 'Reposts',
        'likes': 'Likes',
        'followers': 'Followers',
        'following_count': 'Following',
        'cancel': 'Cancel',
        'name_surname': 'Full Name',
        'username': 'Username',
        'location': 'Location',
        'email': 'Email',
        'phone_number': 'Phone Number',
        'bio': 'Biography',
        'role_selection': 'Role Selection',
        'physical_technical_details': 'Physical / Technical Details (Optional)',
        'physical_metric': 'Physical Metric',
        'value': 'Value',
        'interested_sport_fields': 'Interested Sports',
        'add_special_detail': '+ Add Custom Detail',
        'mate_search': 'Find Teammates',
        'mate_search_desc': 'Choose which sports you are looking for teammates in.',
        'joined': 'Joined',
        'height': 'Height',
        'weight': 'Weight',
        'age': 'Age',
        'blood_type': 'Blood Type',
        'dominant_foot': 'Dominant Foot',
        'dominant_hand': 'Dominant Hand',
        'stamina': 'Stamina',
        'speed': 'Speed',
        'strength': 'Strength',
        'technique': 'Technique',
        'add_sport': 'Add Sport...',
        'position_search': 'Drag to adjust position',
        'change_image': 'Change Image',
        'private_account': 'This account is private.',
        'private_account_desc': 'Follow this user to see their posts and info.',
        'follow_to_see': 'Follow to See Posts',
        'gift': 'Gift',
        'gift_feature_coming_soon': 'Gift feature coming soon!',
        'show_more': 'show more',
        'show_less': 'show less',
        'feed': 'Feed',
        'explore': 'Explore',
        'reels': 'Reels',
        'live': 'Live',
        'sports_center': 'Sports Center',
        'ai_coach': 'AI Coach',
        'matches': 'Matches',
        'clubs': 'Clubs',
        'fan_hubs': 'Fan Hubs',
        'leaderboard': 'Leaderboard',
        'payment': 'Payments',
        'tournaments': 'Tournaments',
        'pro_hub': 'Pro Hub',
        'owner_panel': 'Owner Panel',
        'create': 'Create',
        'logout': 'Logout',
        'message': 'Message',
        'unfollow': 'Unfollow',
        'new_feature': 'New Feature',
        'looking_for_mate': 'Looking for Mate',
        'conquered_courts': 'Conquered Courts',
        'metrics': 'Metrics',
        'my_mates': 'My Mates',
        'my_bookings': 'My Bookings',
        'ai_scout_analysis': 'AI Scout Analysis',
        'posts': 'Posts',
        'request_sent': 'Request Sent',
        'join_club': 'Join Club',
        'leave_club': 'Leave Club',
        'rate': 'Rate',
        'send_challenge': 'Send Challenge',
        'challenge_sent': 'Challenge sent!',
        'messaging_coming_soon': 'Messaging coming soon!',
        'admin_refunds': 'Refunds',
        'admin_transfer': 'Transfer',
        'admin_expenses': 'Expenses',
        'admin_ads': 'Ads',
        'admin_reviews': 'Reviews',
        'user': 'User',
        'virtual_money': 'Virtual Money',
        'yours': 'Yours',
        'reels_feed': 'Reels Feed',
        'no_posts_yet': 'No posts yet',
        'feed_empty_desc': 'The feed looks empty right now.',
        'refresh_feed': 'Refresh Feed',
        'replying_to': 'Replying to',
        'reposted_by': 'Reposted by',
        'live_streams': 'Live Streams',
        'agenda': 'Trending',
        'video': 'Video',
        'photo': 'Photo',
        'text': 'Text',
        'content_not_found': 'Content Not Found',
        'content_not_found_desc': 'No content matches your selected filters. Please try different tags.',
        'clear_filters': 'Clear Filters',
        'comment_success': 'Comment sent successfully!',
        'write_comment': 'Write a comment...',
        'all': 'All',
        'search_placeholder': 'Search...',
        'searching': 'Searching',
        'follow_back': 'Follow Back',
        'notifications': 'Notifications',
        'notif_likes': 'Likes',
        'notif_comments': 'Comments',
        'notif_follows': 'Follows',
        'notif_matches': 'Matches & Events',
        'mark_all_read': 'Mark All as Read',
        'clear_all': 'Clear All',
        'turn_on_notifications': 'Turn on Notifications',
        'no_notifications': 'You have no notifications yet.',
        'new': 'NEW',
        'accept': 'Accept',
        'decline': 'Decline',
      }
    };
    const lang = language || 'TR';
    return (translations[lang] && translations[lang][key]) || (translations['EN'] && translations['EN'][key]) || key;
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

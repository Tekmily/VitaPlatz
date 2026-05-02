export type SportBranch = 
  | 'Football' | 'Cricket' | 'Basketball' | 'Hockey' | 'Tennis' | 'Volleyball' 
  | 'Table Tennis' | 'Badminton' | 'Baseball' | 'Rugby' | 'Golf' | 'American Football' 
  | 'Athletics' | 'Swimming' | 'Fitness' | 'Cycling' | 'Amateur Football' | 'Padel' 
  | 'Club Tennis' | 'Street Basketball' | 'Beach Volleyball' | 'Club Badminton' 
  | 'Club Table Tennis' | 'Squash' | 'Handball' | 'Boxing' | 'Judo' | 'Taekwondo' 
  | 'Karate' | 'Wrestling' | 'Weightlifting' | 'Rowing' | 'Canoeing' | 'Sailing' 
  | 'Triathlon' | 'Archery' | 'Shooting' | 'Skateboarding' | 'Climbing' | 'Surfing' 
  | 'Figure Skating' | 'Speed Skating' | 'Curling' | 'Snowboarding' | 'Alpine Skiing' 
  | 'Cross-country Skiing' | 'MMA' | 'Running' | 'Other';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional' | 'Elite';

export type Rank = 'BRONZE' | 'SILVER' | 'GOLD I' | 'GOLD II' | 'PLATINUM I' | 'PLATINUM II' | 'DIAMOND' | 'MASTER';

export type BusinessRole = 
  | 'ClubManager' 
  | 'FacilityManager' 
  | 'EventManager' 
  | 'Sponsor' 
  | 'MarketingManager' 
  | 'Finance' 
  | 'SportsAgency' 
  | 'FederationManager';

export type UserRole = 
  | 'Athlete' 
  | 'Coach' 
  | 'Referee' 
  | 'Scout' 
  | 'Physiotherapist' 
  | 'Doctor' 
  | 'Nutritionist' 
  | 'Psychologist' 
  | 'PerformanceAnalyst' 
  | 'PersonalTrainer' 
  | 'Fan';

export type MediaRole = 
  | 'Commentator' 
  | 'Journalist' 
  | 'Photographer';

export type SuperAdminRole = 'SuperAdmin';

export type AppRole = BusinessRole | UserRole | MediaRole | SuperAdminRole;

export type PanelType = 'SuperAdminPanel' | 'BusinessAdminPanel' | 'UserPanel' | 'MediaPanel' | 'ExpertPanel';

export type UserType = 'user' | 'creator' | 'club' | 'facility' | 'verified';

export type PresenceStatus = 
  | 'online' 
  | 'offline' 
  | 'busy' 
  | 'dnd' 
  | 'in-match' 
  | 'watching-reels' 
  | 'training' 
  | 'traveling' 
  | 'looking-for-match';

export type ContentType = 
  | 'post' 
  | 'reel' 
  | 'longVideo' 
  | 'photo' 
  | 'text' 
  | 'mixed' 
  | 'story' 
  | 'club' 
  | 'court' 
  | 'tournament' 
  | 'match' 
  | 'profile'
  | 'poll'
  | 'event';

export type ContentVisibility = 'public' | 'followers' | 'private';

export type LanguageCode = 'TR' | 'EN' | 'DE' | 'FR' | 'ES' | 'IT' | 'PT' | 'RU' | 'ZH' | 'JA' | 'KO' | 'AR';

export const LANGUAGES: { code: LanguageCode; name: string; flag: string }[] = [
  { code: 'TR', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'EN', name: 'English', flag: '🇺🇸' },
  { code: 'DE', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'FR', name: 'Français', flag: '🇫🇷' },
  { code: 'ES', name: 'Español', flag: '🇪🇸' },
  { code: 'IT', name: 'Italiano', flag: '🇮🇹' },
  { code: 'PT', name: 'Português', flag: '🇵🇹' },
  { code: 'RU', name: 'Русский', flag: '🇷🇺' },
  { code: 'ZH', name: '中文', flag: '🇨🇳' },
  { code: 'JA', name: '日本語', flag: '🇯🇵' },
  { code: 'KO', name: '한국어', flag: '🇰🇷' },
  { code: 'AR', name: 'العربية', flag: '🇸🇦' }
];

export type MembershipTier = 'Standart' | 'Profesyonel' | 'Elit';

export type OverlayType = 'none' | 'profile' | 'inbox' | 'chat' | 'edit-profile' | 'userlist' | 'ai-scout' | 'newpost' | 'notifs' | 'settings' | 'messaging' | 'admin-refunds' | 'admin-payments' | 'admin-expenses' | 'admin-ads' | 'admin-reviews' | 'admin-transfer' | 'story-create' | 'reels-create' | 'live-stream' | 'create-menu' | 'feedback' | 'team-profile' | 'help-center' | 'membership';

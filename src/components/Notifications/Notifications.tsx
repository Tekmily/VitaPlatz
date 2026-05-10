import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, MessageCircle, UserPlus, Trophy, Activity } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { Avatar, Button, Badge } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';

export const Notifications: React.FC = () => {
  const { 
    showToast, notifications = [], markNotificationAsRead, t, accentColor,
    permissions, requestPermission 
  } = useAppContext();
  const { activeOverlay, setActiveOverlay, setActiveTab, openProfile, setActivePostId } = useUIStore();
  const safeNotifications = Array.isArray(notifications) ? notifications : [];

  const [filter, setFilter] = React.useState<string>('all');

  if (activeOverlay !== 'notifs') return null;

  const handleNotificationClick = (notif: any) => {
    markNotificationAsRead(notif.id);
    setActiveOverlay('none');
    
    switch (notif.type) {
      case 'like':
      case 'comment':
        setActiveTab('feed');
        showToast(`Gönderi detayları açılıyor: ${notif.id}`);
        break;
      case 'follow':
      case 'friend_request':
        openProfile('2'); 
        break;
      case 'match':
      case 'match_invite':
        setActiveTab('matches');
        break;
      default:
        break;
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <Heart size={14} className="text-red-500 fill-red-500" />;
      case 'comment': return <MessageCircle size={14} className="text-blue-500" />;
      case 'follow': 
      case 'friend_request': return <UserPlus size={14} style={{ color: accentColor }} />;
      case 'match':
      case 'match_invite': return <Trophy size={14} className="text-yellow-500" />;
      default: return <Activity size={14} className="text-text-primary/40" />;
    }
  };

  const getGroupTitle = (type: string) => {
    switch (type) {
      case 'like': return t('notif_likes');
      case 'comment': return t('notif_comments');
      case 'follow':
      case 'friend_request': return t('notif_follows');
      case 'match':
      case 'match_invite': return t('notif_matches');
      default: return t('notifications');
    }
  };

  const categories = [
    { id: 'all', label: t('all') },
    { id: 'like', label: t('notif_likes') },
    { id: 'comment', label: t('notif_comments') },
    { id: 'follow', label: t('notif_follows') },
    { id: 'match', label: t('notif_matches') }
  ];

  const filteredNotifications = safeNotifications.filter(n => {
    if (filter === 'all') return true;
    if (filter === 'follow') return n.type === 'follow' || n.type === 'friend_request';
    if (filter === 'match') return n.type === 'match' || n.type === 'match_invite';
    return n.type === filter;
  });

  const groupedAllNotifications: Record<string, any[]> = safeNotifications.reduce((acc: Record<string, any[]>, notif) => {
    let type = notif.type;
    if (type === 'friend_request') type = 'follow';
    if (type === 'match_invite') type = 'match';
    
    if (!acc[type]) acc[type] = [];
    acc[type].push(notif);
    return acc;
  }, {});

  const groupOrder = ['like', 'comment', 'follow', 'match'];
  
  const filteredGroups = Object.entries(groupedAllNotifications || {})
    .filter(([type]) => {
      if (filter === 'all') return true;
      if (filter === 'follow') return type === 'follow';
      if (filter === 'match') return type === 'match';
      return type === filter;
    })
    .sort((a, b) => groupOrder.indexOf(a[0]) - groupOrder.indexOf(b[0]));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        className="fixed inset-y-0 right-0 z-50 w-full md:w-96 backdrop-blur-3xl border-l border-border-card flex flex-col shadow-2xl"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 10%, var(--bg-card))` }}
      >
        <div className="p-4 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">{t('notifications')}</h2>
            <Badge variant="primary" className="text-[10px] px-1.5 py-0.5">
              {formatNumber(safeNotifications.filter(n => !n.isRead).length)}
            </Badge>
          </div>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-8 h-8 flex items-center justify-center text-text-primary/60 hover:text-text-primary hover:bg-text-primary/10 rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Categories Chips */}
        <div className="px-4 py-3 border-b border-text-primary/5 flex gap-2 overflow-x-auto no-scrollbar bg-text-primary/5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={cn(
                "px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border shrink-0",
                filter === cat.id 
                  ? "shadow-sm border-transparent" 
                  : "bg-transparent border-text-primary/10 text-text-primary/40 hover:border-text-primary/20"
              )}
              style={filter === cat.id ? { 
                backgroundColor: accentColor,
                color: '#000',
                boxShadow: `0 4px 12px ${accentColor}44`
              } : {}}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {permissions.notifications !== 'granted' && (
          <div className="p-4 bg-yellow-500/10 border-b border-yellow-500/20">
            <Button 
              variant="secondary" 
              className="w-full text-xs font-black uppercase text-yellow-500 border-yellow-500/20"
              onClick={() => requestPermission('notifications')}
            >
              Bildirimleri Aç
            </Button>
          </div>
        )}

        <div className="p-2 border-b border-text-primary/5 flex gap-2 overflow-x-auto no-scrollbar bg-text-primary/5">
          <Button 
            variant="ghost" 
            size="xs" 
            className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap"
            onClick={() => safeNotifications.forEach(n => markNotificationAsRead(n.id))}
          >
            {t('mark_all_read')}
          </Button>
          <Button 
            variant="ghost" 
            size="xs" 
            className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap text-red-500 hover:bg-red-500/10"
            onClick={() => {
              if (window.confirm(t('clear_all') + '?')) {
                showToast(t('clear_all'));
              }
            }}
          >
            {t('clear_all')}
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-8 no-scrollbar">
          {filteredGroups.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-text-primary/20 space-y-4">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-current flex items-center justify-center">
                <Activity size={32} />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest">{t('no_data')}</p>
            </div>
          ) : (
            filteredGroups.map(([type, group]) => (
              <div key={type} className="space-y-4">
                <div className="flex items-center gap-2 px-2">
                  <div className="w-1 h-4 rounded-full" style={{ backgroundColor: accentColor }} />
                  <h3 className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">{getGroupTitle(type)}</h3>
                  <span className="text-[10px] font-bold text-text-primary/20 ml-auto">{formatNumber(group.length)}</span>
                </div>
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {group.map((notif) => (
                      <motion.div 
                        key={notif.id} 
                        layout
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => handleNotificationClick(notif)}
                        className={cn(
                          "flex items-start gap-3 p-4 rounded-3xl transition-all cursor-pointer border relative overflow-hidden group", 
                          notif.isRead 
                            ? "bg-text-primary/[0.02] border-text-primary/5 hover:bg-text-primary/5" 
                            : "bg-text-primary/5 border-transparent shadow-lg"
                        )}
                        style={!notif.isRead ? { 
                          background: `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 8%, var(--bg-card)), color-mix(in srgb, ${accentColor} 2%, var(--bg-card)))`,
                          borderColor: `${accentColor}33`
                        } : {}}
                      >
                        {/* Status bar for unread */}
                        {!notif.isRead && (
                          <div 
                            className="absolute left-0 top-0 bottom-0 w-1" 
                            style={{ backgroundColor: accentColor }}
                          />
                        )}

                        <div className="relative shrink-0">
                          <Avatar 
                            src={`https://i.pravatar.cc/150?u=${notif.user || notif.actorId}`} 
                            size="md" 
                            className={cn(
                              "ring-2 ring-bg-primary transition-transform group-hover:scale-110",
                              !notif.isRead && "ring-accent-primary"
                            )} 
                          />
                          <div 
                            className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-bg-primary shadow-xl"
                            style={{ backgroundColor: notif.isRead ? 'var(--bg-card)' : 'var(--bg-secondary)' }}
                          >
                            {getIcon(notif.type)}
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] leading-tight text-text-primary/90">
                            <span className="font-black text-text-primary">{notif.user || notif.title}</span>
                            <span className="ml-1.5 font-medium">{notif.text || notif.message}</span>
                          </p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-[10px] font-bold text-text-primary/30 uppercase tracking-tight">{notif.time}</span>
                            {!notif.isRead && (
                              <Badge 
                                variant="primary" 
                                className="text-[8px] px-1 py-0 h-3 leading-none rounded-sm uppercase font-black"
                                style={{ backgroundColor: accentColor, color: '#000' }}
                              >
                                yeni
                              </Badge>
                            )}
                          </div>
                        </div>

                        {notif.type === 'friend_request' && !notif.isRead && (
                          <div className="mt-3 flex gap-2 w-full">
                            <Button size="xs" className="flex-1 h-7 text-[9px]">Kabul Et</Button>
                            <Button size="xs" variant="ghost" className="flex-1 h-7 text-[9px]">Reddet</Button>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            ))
          )}
        </div>

      </motion.div>
    </AnimatePresence>
  );
};

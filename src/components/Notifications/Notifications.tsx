import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, MessageCircle, UserPlus, Trophy, Activity } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button, Badge } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';

export const Notifications: React.FC = () => {
  const { activeOverlay, setActiveOverlay, setActiveTab, setActiveProfileUserId, setActivePostId, showToast, notifications = [], markNotificationAsRead, t, accentColor } = useAppContext();
  const safeNotifications = Array.isArray(notifications) ? notifications : [];

  if (activeOverlay !== 'notifs') return null;

  const handleNotificationClick = (notif: any) => {
    markNotificationAsRead(notif.id);
    setActiveOverlay('none');
    
    switch (notif.type) {
      case 'like':
      case 'comment':
        // In a real app, we would set activePostId and show a post detail modal
        // For now, we'll go to the feed and show a toast
        setActiveTab(0);
        showToast(`Gönderi detayları açılıyor: ${notif.id}`);
        break;
      case 'follow':
        // Open the user's profile
        setActiveProfileUserId('2'); // Demo: always open Ali Öztürk for now
        break;
      case 'match':
        // Go to matches tab
        setActiveTab(4);
        break;
      default:
        break;
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <Heart size={16} className="text-red-500 fill-red-500" />;
      case 'comment': return <MessageCircle size={16} className="text-blue-500" />;
      case 'follow': return <UserPlus size={16} style={{ color: accentColor }} />;
      case 'match': return <Trophy size={16} className="text-yellow-500" />;
      default: return <Heart size={16} />;
    }
  };

  const getGroupTitle = (type: string) => {
    switch (type) {
      case 'like': return t('notif_likes');
      case 'comment': return t('notif_comments');
      case 'follow': return t('notif_follows');
      case 'match': return t('notif_matches');
      default: return t('notifications');
    }
  };

  const groupedNotifications = safeNotifications.reduce((acc: Record<string, any[]>, notif) => {
    if (!acc[notif.type]) acc[notif.type] = [];
    acc[notif.type].push(notif);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        className="fixed inset-y-0 right-0 z-50 w-full md:w-96 backdrop-blur-3xl border-l border-border-card flex flex-col shadow-2xl"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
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
        {permissions.notifications === 'granted' && (
          <div className="p-4 bg-lime-primary/10 border-b border-lime-primary/20 text-center">
            <p className="text-xs text-lime-primary font-bold">Bildirimleri daha da geliştirmek için "Maç Özetleri" özelliğini etkinleştirdik!</p>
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
                // In a real app, we'd call clearAllNotifications
                showToast(t('clear_all'));
              }
            }}
          >
            {t('clear_all')}
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-8 no-scrollbar">
          {safeNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-text-primary/20 space-y-4">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-current flex items-center justify-center">
                <Activity size={32} />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest">{t('no_data')}</p>
            </div>
          ) : (
            (Object.entries(groupedNotifications || {}) as [string, any[]][]).map(([type, group]) => (
              <div key={type} className="space-y-3">
                <div className="flex items-center gap-2 px-2">
                  <div className="w-1 h-4 rounded-full" style={{ backgroundColor: accentColor }} />
                  <h3 className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">{getGroupTitle(type)}</h3>
                  <span className="text-[10px] font-bold text-text-primary/20 ml-auto">{formatNumber(group.length)}</span>
                </div>
                <div className="space-y-2">
                  {group.map((notif) => (
                    <motion.div 
                      key={notif.id} 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => handleNotificationClick(notif)}
                      className={cn(
                        "flex items-start gap-3 p-3 rounded-2xl transition-all cursor-pointer border border-transparent", 
                        notif.isRead 
                          ? "hover:bg-text-primary/5 hover:border-text-primary/5" 
                          : "bg-text-primary/5 hover:bg-text-primary/10"
                      )}
                      style={!notif.isRead ? { borderColor: `${accentColor}1a` } : {}}
                    >
                      <div className="relative">
                        <Avatar src={`https://i.pravatar.cc/150?u=${notif.user}`} size="md" className="ring-2 ring-bg-primary" />
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-bg-card rounded-full flex items-center justify-center border-2 border-bg-primary shadow-lg">
                          {getIcon(notif.type)}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm leading-tight">
                          <span className="font-bold text-text-primary">{notif.user}</span>
                          <span className="text-text-primary/70 ml-1">{notif.text}</span>
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-bold text-text-primary/30">{notif.time}</span>
                          {!notif.isRead && <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

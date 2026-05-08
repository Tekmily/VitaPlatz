import React from 'react';
import { Bell, Heart, MessageCircle, UserPlus, Trophy } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';

export const ProfileNotifications: React.FC = () => {
  const { notifications, clearAllNotifications, markNotificationAsRead, showToast, accentColor, t } = useAppContext();
  const safeNotifications = Array.isArray(notifications) ? notifications : [];

  const groupedNotifications = safeNotifications.reduce((acc: Record<string, any[]>, notif) => {
    if (!acc[notif.type]) acc[notif.type] = [];
    acc[notif.type].push(notif);
    return acc;
  }, {});

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Bell size={20} style={{ color: accentColor }} />
          Bildirimler
        </h3>
        <Button variant="secondary" size="sm" onClick={() => clearAllNotifications()}>Tümünü Temizle</Button>
      </div>
      <div className="space-y-6">
        {(Object.entries(groupedNotifications || {}) as [string, any[]][]).map(([type, group]) => (
          <div key={type} className="space-y-2">
            <h3 className="text-xs font-bold text-text-primary/40 uppercase tracking-widest px-2">{t(type)}</h3>
            {group.map((notif) => (
              <div 
                key={notif.id} 
                onClick={() => {
                  markNotificationAsRead(notif.id);
                  showToast('Bildirim okundu');
                }}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-xl transition-colors cursor-pointer", 
                  notif.read ? "hover:bg-text-primary/5" : "bg-text-primary/5 hover:bg-text-primary/10"
                )}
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
        {safeNotifications.length === 0 && (
          <div className="text-center py-20 text-text-primary/20 italic">
            Bildirim bulunmuyor.
          </div>
        )}
      </div>
    </div>
  );
};

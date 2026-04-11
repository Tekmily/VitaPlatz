import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, MessageCircle, UserPlus, Trophy } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';

const DEMO_NOTIFICATIONS = [
  { id: 1, type: 'like', user: 'Kaan Demir', text: 'gönderini beğendi.', time: '2d', read: false },
  { id: 2, type: 'comment', user: 'Sude Yılmaz', text: 'gönderine yorum yaptı: "Harika maçtı!"', time: '1s', read: false },
  { id: 3, type: 'follow', user: 'Ali Vefa', text: 'seni takip etmeye başladı.', time: '3s', read: true },
  { id: 4, type: 'match', user: 'VitaPlatz', text: 'Yaklaşan maçın 1 saat sonra başlıyor.', time: '5s', read: true },
];

export const Notifications: React.FC = () => {
  const { activeOverlay, setActiveOverlay, setActiveTab, setActiveProfileUserId, setActivePostId, showToast, notifications, markNotificationAsRead, t } = useAppContext();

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
      case 'follow': return <UserPlus size={16} className="text-lime-primary" />;
      case 'match': return <Trophy size={16} className="text-yellow-500" />;
      default: return <Heart size={16} />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        className="fixed inset-y-0 right-0 z-50 w-full md:w-96 bg-bg-card/60 backdrop-blur-3xl border-l border-border-card flex flex-col shadow-2xl"
      >
        <div className="p-4 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
          <h2 className="text-lg font-bold">Bildirimler</h2>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-8 h-8 flex items-center justify-center text-text-primary/60 hover:text-text-primary hover:bg-text-primary/10 rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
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
                  onClick={() => handleNotificationClick(notif)}
                  className={cn("flex items-start gap-3 p-3 rounded-xl transition-colors cursor-pointer", notif.read ? "hover:bg-text-primary/5" : "bg-text-primary/5 hover:bg-text-primary/10")}
                >
                  <div className="relative">
                    <Avatar src={`https://i.pravatar.cc/150?u=${notif.user}`} size="md" />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-text-primary/10 rounded-full flex items-center justify-center border-2 border-bg-primary">
                      {getIcon(notif.type)}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-bold">{notif.user}</span> {notif.text}
                    </p>
                    <span className="text-xs text-text-primary/40">{notif.time}</span>
                  </div>
                  {!notif.read && <div className="w-2 h-2 bg-lime-primary rounded-full mt-2" />}
                </div>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

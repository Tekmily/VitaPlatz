import React from 'react';
import { motion } from 'motion/react';
import { X, Copy, MessageCircle, Twitter, Facebook, Mail, Repeat, Camera } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { Avatar } from '../ui/UI';

const SHARE_OPTIONS = [
  { id: 'copy', name: 'Copy Link', icon: <Copy size={24} />, color: 'bg-zinc-700' },
  { id: 'whatsapp', name: 'WhatsApp', icon: <MessageCircle size={24} />, color: 'bg-green-500' },
  { id: 'twitter', name: 'Twitter', icon: <Twitter size={24} />, color: 'bg-blue-400' },
  { id: 'facebook', name: 'Facebook', icon: <Facebook size={24} />, color: 'bg-blue-600' },
  { id: 'email', name: 'Email', icon: <Mail size={24} />, color: 'bg-red-500' },
  { id: 'story', name: 'Hikayene Ekle', icon: <Camera size={24} />, color: 'bg-lime-primary' },
];

const RECENT_CONTACTS = [
  { id: 1, name: 'Kaan Demir', username: 'kaan.d' },
  { id: 2, user: 'Sude Yılmaz', username: 'sude.y' },
  { id: 3, user: 'Ali Vefa', username: 'ali.v' },
  { id: 4, user: 'Zeynep Kaya', username: 'zeynep.k' },
];

export const ShareSheet: React.FC = () => {
  const { setActiveSheet, showToast, repostPost, activePostId, accentColor, posts, setPendingStoryMedia } = useAppContext();
  const { setActiveOverlay } = useUIStore();

  const handleRepost = () => {
    if (activePostId) {
      setActiveSheet('none');
      setActiveOverlay('newpost');
      showToast('Yeniden paylaşım için düzenleme yapabilirsiniz');
    } else {
      showToast('Paylaşılacak gönderi bulunamadı');
    }
  };

  const handleShareToStory = () => {
    const post = posts.find((p: any) => p.id === activePostId);
    if (post && post.media) {
      setActiveSheet('none');
      setPendingStoryMedia(post.media);
      setActiveOverlay('story-create');
      showToast('Hikaye düzenleyiciye aktarılıyor...');
    } else {
      showToast('Bu gönderi hikayede paylaşılamaz');
    }
  };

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
        className="modal-content max-w-md"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-12 h-1.5 bg-text-primary/20 rounded-full" />
        </div>

        <div className="p-4 border-b border-text-primary/10 flex items-center justify-between">
          <h2 className="text-lg font-bold">Share to</h2>
          <button 
            onClick={() => setActiveSheet('none')}
            className="w-8 h-8 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto no-scrollbar space-y-6">
          
          {/* Recent Contacts */}
          <div>
            <h3 className="text-sm font-bold text-text-primary/60 mb-3 uppercase tracking-wider">Send to</h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {RECENT_CONTACTS.map(contact => (
                <button key={contact.id} className="flex flex-col items-center gap-2 min-w-[72px]" onClick={() => showToast(`${contact.username} kişisine gönderildi!`)}>
                  <Avatar src={`https://i.pravatar.cc/150?u=${contact.username}`} size="md" />
                  <span className="text-xs text-center line-clamp-1">{contact.username}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-text-primary/10" />

          {/* Share Options */}
          <div>
            <h3 className="text-sm font-bold text-text-primary/60 mb-3 uppercase tracking-wider">Share via</h3>
            <div className="grid grid-cols-4 gap-4">
              <button className="flex flex-col items-center gap-2" onClick={handleRepost}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-text-primary bg-lime-primary hover:scale-105 transition-transform">
                  <Repeat size={24} />
                </div>
                <span className="text-xs text-center">Yeniden Paylaş</span>
              </button>
              {SHARE_OPTIONS.map(option => (
                <button key={option.id} className="flex flex-col items-center gap-2" onClick={option.id === 'story' ? handleShareToStory : () => showToast(`${option.name} ile paylaşıldı!`)}>
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-text-primary ${option.color} hover:scale-105 transition-transform`}>
                    {option.icon}
                  </div>
                  <span className="text-xs text-center">{option.name}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

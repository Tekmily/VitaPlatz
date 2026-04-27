import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ThumbsUp, Clock } from 'lucide-react';
import { User } from '@/types';
import { Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';

interface ProfileCommentsProps {
  user: User;
  accentColor: string;
}

export const ProfileComments: React.FC<ProfileCommentsProps> = ({ user, accentColor }) => {
  // Mock data for user's comments since they are not strictly tied to global state in standard demo
  const userComments = React.useMemo(() => {
    return [
      {
        id: 'c1',
        postId: 'p1',
        postTitle: 'Maç özeti: Harika bir goldü!',
        text: 'Gerçekten inanılmaz bir vuruş olmuş, tebrikler! 👏',
        timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        likes: 12
      },
      {
        id: 'c2',
        postId: 'p2',
        postTitle: 'Yeni kramponlarım nasıl?',
        text: 'Nereden aldın dostum? Çok iyi duruyorlar.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        likes: 4
      },
      {
        id: 'c3',
        postId: 'p3',
        postTitle: 'Antrenman Günlüğü #4',
        text: 'Hangi programı uyguluyorsun şu sıralar? Ben de spora geri dönmeyi düşünüyorum.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        likes: 8
      },
      {
        id: 'c4',
        postId: 'p4',
        postTitle: 'Turnuva kayıtları başladı!',
        text: 'Bizim takımla katılıyoruz biz de, görüşmek üzere sahada 😉',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
        likes: 15
      }
    ];
  }, []);

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds}s önce`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}d önce`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}s önce`;
    return `${Math.floor(diffInSeconds / 86400)}g önce`;
  };

  if (userComments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-text-primary/40 min-h-[300px]">
        <MessageCircle size={48} className="mb-4 opacity-50" style={{ color: accentColor }} />
        <h3 className="text-lg font-black uppercase tracking-widest text-text-primary mb-2">Henüz Yorum Yok</h3>
        <p className="text-sm">Kullanıcı henüz hiçbir gönderiye yorum yapmadı.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      {userComments.map((comment, index) => (
        <motion.div
          key={comment.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="bg-bg-primary border border-text-primary/10 rounded-2xl p-4 flex flex-col gap-3 group hover:border-text-primary/20 transition-all"
        >
          <div className="flex gap-3">
            <Avatar src={user.avatar} size="md" className="shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-text-primary">{user.name}</span>
                  <span className="text-[10px] text-text-primary/40 truncate max-w-[120px] sm:max-w-xs">{comment.postTitle}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-text-primary/40 shrink-0">
                  <Clock size={10} />
                  <span>{formatTimeAgo(comment.timestamp)}</span>
                </div>
              </div>
              <p className="text-sm text-text-primary/80 leading-relaxed mb-3">
                {comment.text}
              </p>
              <div className="flex items-center gap-4 text-xs font-bold text-text-primary/40">
                <button className="flex items-center gap-1.5 hover:text-text-primary transition-colors group-hover:text-text-primary/60">
                  <ThumbsUp size={14} />
                  <span>{comment.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-text-primary transition-colors group-hover:text-text-primary/60">
                  <MessageCircle size={14} />
                  <span>Yanıtla</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

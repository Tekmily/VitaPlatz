import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ThumbsUp, Clock, Search, Filter, ArrowUpDown, Shield } from 'lucide-react';
import { User } from '@/types';
import { Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';
import { censorText } from '@/lib/moderation';
import { useModerationStore } from '@/features/moderation/store/useModerationStore';
import { SPORT_ROLES } from '@/constants/roles';

interface ProfileCommentsProps {
  user: User;
  accentColor: string;
}

type SortOption = 'newest' | 'most_liked';

export const ProfileComments: React.FC<ProfileCommentsProps> = ({ user, accentColor }) => {
  const { blockedWords, isFilteringEnabled } = useModerationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for user's comments since they are not strictly tied to global state in standard demo
  const initialComments = useMemo(() => {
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

  const filteredAndSortedComments = useMemo(() => {
    let result = [...initialComments];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(comment => 
        comment.text.toLowerCase().includes(query) ||
        comment.postTitle.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    } else if (sortBy === 'most_liked') {
      result.sort((a, b) => b.likes - a.likes);
    }

    return result;
  }, [initialComments, searchQuery, sortBy]);

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds}s önce`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}d önce`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}s önce`;
    return `${Math.floor(diffInSeconds / 86400)}g önce`;
  };

  return (
    <div className="space-y-4 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-black uppercase tracking-widest opacity-40">Tüm Yorumlar ({initialComments.length})</h3>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center transition-all",
            showFilters ? "bg-white/20" : "bg-white/5 hover:bg-white/10"
          )}
        >
          <Filter size={14} />
        </button>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 size-4" />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Yorumlarda ara..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white outline-none focus:border-white/30 transition-all"
                />
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpDown size={14} className="text-white/40" />
                <div className="flex gap-1 overflow-x-auto no-scrollbar">
                  {(['newest', 'most_liked'] as const).map((option) => (
                    <button
                      key={option}
                      onClick={() => setSortBy(option)}
                      className={cn(
                        "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all border whitespace-nowrap",
                        sortBy === option 
                          ? "bg-white text-black border-white" 
                          : "bg-transparent border-white/10 text-white/60 hover:border-white/30"
                      )}
                    >
                      {option === 'newest' && 'En Yeni'}
                      {option === 'most_liked' && 'En Çok Beğenilen'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {filteredAndSortedComments.length > 0 ? (
        filteredAndSortedComments.map((comment, index) => (
          <motion.div
            key={comment.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-bg-primary border border-text-primary/10 rounded-2xl p-4 flex flex-col gap-3 group hover:border-text-primary/20 transition-all"
          >
            <div className="flex gap-3">
              <Avatar 
                src={user.avatar} 
                size="md" 
                className="shrink-0" 
                sportEmoji={user.branch ? (SPORT_ROLES[user.branch as keyof typeof SPORT_ROLES]?.[0]?.emoji || '🏅') : undefined}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-bold text-sm text-text-primary shrink-0">{user.name}</span>
                    <span className="text-[10px] text-text-primary/40 truncate italic">{comment.postTitle}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-text-primary/40 shrink-0">
                    <Clock size={10} />
                    <span>{formatTimeAgo(comment.timestamp)}</span>
                  </div>
                </div>
                <p className="text-sm text-text-primary/80 leading-relaxed mb-3">
                  {isFilteringEnabled ? censorText(comment.text, blockedWords) : comment.text}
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
        ))
      ) : (
        <div className="flex flex-col items-center justify-center p-12 text-center text-text-primary/40 bg-white/5 rounded-3xl border border-dashed border-white/10">
          <Search size={48} className="mb-4 opacity-20" />
          <h3 className="text-sm font-black uppercase tracking-widest text-text-primary mb-1">Yorum Bulunamadı</h3>
          <p className="text-xs">Aramanızla eşleşen bir yorum görünmüyor.</p>
        </div>
      )}
    </div>
  );
};

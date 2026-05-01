import React, { useState, useMemo } from 'react';
import { Star, Trash2, Search, Filter, ArrowUpDown, Shield } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { censorText } from '@/lib/moderation';
import { useModerationStore } from '@/features/moderation/store/useModerationStore';

interface ProfileReviewsProps {
  user: any;
  isOwnProfile: boolean;
  accentColor: string;
  onShowReviewModal: () => void;
}

type SortOption = 'newest' | 'highest_rating' | 'lowest_rating';

export const ProfileReviews: React.FC<ProfileReviewsProps> = ({ user, isOwnProfile, accentColor, onShowReviewModal }) => {
  const { currentUser, deleteUserReview, users, t } = useAppContext();
  const { blockedWords, isFilteringEnabled } = useModerationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedReviews = useMemo(() => {
    let result = [...(user.reviews || [])];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(review => {
        const reviewer = users.find(u => u.id === review.reviewerId) || currentUser;
        return (
          review.comment?.toLowerCase().includes(query) ||
          reviewer.name.toLowerCase().includes(query) ||
          review.tags?.some((tag: string) => tag.toLowerCase().includes(query))
        );
      });
    }

    // Sort
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    } else if (sortBy === 'highest_rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'lowest_rating') {
      result.sort((a, b) => a.rating - b.rating);
    }

    return result;
  }, [user.reviews, searchQuery, sortBy, users, currentUser]);

  return (
    <div className="p-6 space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-black uppercase tracking-widest italic flex items-center gap-2">
          <Star size={20} style={{ color: accentColor }} />
          {t?.('reviews') || 'Değerlendirmeler'} ({formatNumber(user.reviews?.length || 0)})
        </h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all",
              showFilters ? "bg-white/20" : "bg-white/5 hover:bg-white/10"
            )}
          >
            <Filter size={16} />
          </button>
          {!isOwnProfile && (
            <Button 
              variant="primary" 
              size="sm" 
              className="h-8 px-4 cut-corner text-[10px] font-black uppercase tracking-widest"
              onClick={onShowReviewModal}
              style={{ backgroundColor: accentColor, color: 'black' }}
            >
              {t?.('rate') || 'DEĞERLENDİR'}
            </Button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 size-4" />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={t?.('search_reviews') || 'Değerlendirmelerde ara...'}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white outline-none focus:border-white/30 transition-all"
                />
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpDown size={14} className="text-white/40" />
                <div className="flex gap-1 overflow-x-auto no-scrollbar">
                  {(['newest', 'highest_rating', 'lowest_rating'] as const).map((option) => (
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
                      {option === 'newest' && (t?.('newest') || 'En Yeni')}
                      {option === 'highest_rating' && (t?.('highest_rating') || 'En Yüksek Puan')}
                      {option === 'lowest_rating' && (t?.('lowest_rating') || 'En Düşük Puan')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {filteredAndSortedReviews.length > 0 ? (
        <div className="space-y-4">
          {filteredAndSortedReviews.map((review: any) => {
            const reviewer = users.find(u => u.id === review.reviewerId) || currentUser;
            return (
              <div key={review.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 relative group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar src={reviewer.avatar} size="sm" />
                    <div>
                      <div className="text-xs font-black uppercase tracking-tight">{reviewer.name}</div>
                      <div className="text-[8px] text-white/40 font-bold uppercase">{new Date(review.timestamp).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        size={10} 
                        className={cn(i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-white/10")} 
                      />
                    ))}
                  </div>
                </div>
                
                {review.tags && review.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {review.tags.map((tag: string) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] font-black uppercase tracking-widest text-white/60">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {review.comment && (
                  <p className="text-xs text-white/80 leading-relaxed italic">
                    "{isFilteringEnabled ? censorText(review.comment, blockedWords) : review.comment}"
                  </p>
                )}

                {currentUser.id === review.reviewerId && review.comment && (
                  <button 
                    onClick={() => {
                      if (confirm('Yorumunuzu silmek istediğinize emin misiniz? (Puanınız kalacaktır)')) {
                        deleteUserReview(review.id);
                      }
                    }}
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-red-500/40 hover:text-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-12 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
          {searchQuery ? (
            <>
              <Search size={48} className="mx-auto mb-4 text-white/10" />
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Aramanızla eşleşen sonuç bulunamadı</p>
            </>
          ) : (
            <>
              <Star size={48} className="mx-auto mb-4 text-white/10" />
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Henüz değerlendirme yapılmamış</p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

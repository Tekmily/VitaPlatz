import React from 'react';
import { Star, Trash2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { DEMO_USERS } from '@/types';

interface ProfileReviewsProps {
  user: any;
  isOwnProfile: boolean;
  accentColor: string;
  onShowReviewModal: () => void;
}

export const ProfileReviews: React.FC<ProfileReviewsProps> = ({ user, isOwnProfile, accentColor, onShowReviewModal }) => {
  const { currentUser, deleteUserReview } = useAppContext();

  return (
    <div className="p-6 space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-black uppercase tracking-widest italic flex items-center gap-2">
          <Star size={20} style={{ color: accentColor }} />
          Değerlendirmeler ({formatNumber(user.reviews?.length || 0)})
        </h3>
        {!isOwnProfile && (
          <Button 
            variant="primary" 
            size="sm" 
            className="h-8 px-4 cut-corner text-[10px] font-black uppercase tracking-widest"
            onClick={onShowReviewModal}
            style={{ backgroundColor: accentColor, color: 'black' }}
          >
            DEĞERLENDİR
          </Button>
        )}
      </div>

      {user.reviews && user.reviews.length > 0 ? (
        <div className="space-y-4">
          {user.reviews.map((review: any) => {
            const reviewer = DEMO_USERS.find(u => u.id === review.reviewerId) || currentUser;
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
                    "{review.comment}"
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
          <Star size={48} className="mx-auto mb-4 text-white/10" />
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Henüz değerlendirme yapılmamış</p>
        </div>
      )}
    </div>
  );
};

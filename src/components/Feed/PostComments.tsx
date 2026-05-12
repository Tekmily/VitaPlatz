import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Send, CornerDownRight, MoreHorizontal, ShieldCheck, Trophy, Target } from 'lucide-react';
import { Post, Comment, User } from '@/types';
import { Avatar, Button } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { useAuth, useData, useSettings } from '@/context/AppContext';
import { SPORT_ROLES } from '@/constants/roles';

interface PostCommentsProps {
  post: Post;
  onCommentAdded?: () => void;
}

export const PostComments: React.FC<PostCommentsProps> = ({ post, onCommentAdded }) => {
  const { currentUser } = useAuth();
  const { userMap } = useData();
  const { t, accentColor } = useSettings();
  
  const [commentInput, setCommentInput] = useState('');
  const [replyTo, setReplyTo] = useState<{ id: string; name: string } | null>(null);
  
  // Mock comments state for this specific post
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 'c1',
      authorId: 'user_1',
      text: 'Hızı inanılmaz! Gelecek maçta başarılar.',
      timestamp: '2s önce',
      likes: 12,
      likedBy: [],
      replies: [
        {
          id: 'c1_r1',
          authorId: post.authorId,
          text: 'Teşekkürler! Daha çok çalışıyoruz.',
          timestamp: '1s önce',
          likes: 5,
          likedBy: [],
          replies: [],
          parentId: 'c1'
        }
      ]
    },
    {
      id: 'c2',
      authorId: 'user_2',
      text: 'Antrenman programını paylaşacak mısın?',
      timestamp: '3s önce',
      likes: 8,
      likedBy: [],
      replies: []
    }
  ]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim() || !currentUser) return;

    const newComment: Comment = {
      id: `c_${Date.now()}`,
      authorId: currentUser.id,
      text: replyTo ? `@${replyTo.name} ${commentInput}` : commentInput,
      timestamp: 'Şimdi',
      likes: 0,
      likedBy: [],
      replies: []
    };

    if (replyTo) {
      setComments(prev => prev.map(c => {
        if (c.id === replyTo.id) {
          return { ...c, replies: [...c.replies, { ...newComment, parentId: c.id }] };
        }
        // Also check if reply is to a nested reply
        const nestedReply = c.replies.find(r => r.id === replyTo.id);
        if (nestedReply) {
           return { ...c, replies: [...c.replies, { ...newComment, parentId: c.id }] };
        }
        return c;
      }));
    } else {
      setComments(prev => [...prev, newComment]);
    }

    if (onCommentAdded) {
      onCommentAdded();
    }

    setCommentInput('');
    setReplyTo(null);
  };

  const handleEditComment = (commentId: string, newText: string, parentId?: string) => {
    if (parentId) {
      setComments(prev => prev.map(c => {
        if (c.id === parentId) {
          return {
            ...c,
            replies: c.replies.map(r => r.id === commentId ? { 
              ...r, 
              text: newText, 
              isEdited: true, 
              editedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
            } : r)
          };
        }
        return c;
      }));
    } else {
      setComments(prev => prev.map(c => 
        c.id === commentId ? { 
          ...c, 
          text: newText, 
          isEdited: true, 
          editedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        } : c
      ));
    }
  };

  const CommentItem = ({ comment, isReply = false }: { comment: Comment, isReply?: boolean }) => {
    const author = userMap[comment.authorId];
    const [isLiked, setIsLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(comment.likes);
    const [isEditing, setIsEditing] = useState(false);
    const [editVal, setEditVal] = useState(comment.text);

    const handleLike = () => {
      setIsLiked(!isLiked);
      setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
    };

    const submitEdit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!editVal.trim()) return;
      handleEditComment(comment.id, editVal, comment.parentId);
      setIsEditing(false);
    };

    if (!author) return null;

    return (
      <div className={cn("group", isReply && "mt-3 ml-4 border-l-2 border-white/5 pl-4")}>
        <div className="flex gap-3">
          <Avatar 
            src={author.avatar} 
            size={isReply ? "xs" : "sm"} 
            className="shrink-0 cursor-pointer"
            onClick={() => {/* open profile */}}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-black text-text-primary uppercase tracking-wider">{author.name}</span>
              <span className="text-[10px] text-text-primary/30 font-bold uppercase">{comment.timestamp}</span>
            </div>
            
            <div className="relative">
              {isEditing ? (
                <form onSubmit={submitEdit} className="flex gap-2">
                  <input
                    type="text"
                    value={editVal}
                    onChange={e => setEditVal(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs text-text-primary outline-none focus:border-accent-primary"
                    autoFocus
                  />
                  <button type="submit" className="text-[9px] font-black uppercase text-accent-primary tracking-widest">{t('save') || 'Kaydet'}</button>
                  <button type="button" onClick={() => { setIsEditing(false); setEditVal(comment.text); }} className="text-[9px] font-black uppercase text-text-primary/40 tracking-widest hover:text-text-primary">İptal</button>
                </form>
              ) : (
                <p className="text-[11px] text-text-primary/70 leading-relaxed bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5 italic font-bold flex flex-col">
                  <span>{comment.text}</span>
                  {(comment as any).isEdited && (
                    <span className="text-[9px] text-text-primary/40 font-medium mt-1">
                      Düzenlendi {(comment as any).editedAt}
                    </span>
                  )}
                </p>
              )}
              
              <div className="flex items-center gap-4 mt-1.5 px-2">
                <button 
                  onClick={handleLike}
                  className={cn(
                    "flex items-center gap-1 text-[9px] font-black uppercase tracking-widest transition-all",
                    isLiked ? "text-accent-primary" : "text-text-primary/40 hover:text-text-primary"
                  )}
                  style={isLiked ? { color: accentColor } : {}}
                >
                  <Dumbbell size={12} fill={isLiked ? "currentColor" : "none"} />
                  {formatNumber(likesCount)}
                </button>
                {currentUser?.id !== comment.authorId ? (
                  <button 
                    onClick={() => {
                      setReplyTo({ id: comment.parentId || comment.id, name: author.name });
                      setCommentInput('');
                    }}
                    className="text-[9px] font-black uppercase tracking-widest text-text-primary/40 hover:text-text-primary flex items-center gap-1"
                  >
                    <CornerDownRight size={10} /> {t('reply')}
                  </button>
                ) : (
                  !isEditing && (
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="text-[9px] font-black uppercase tracking-widest text-text-primary/40 hover:text-accent-primary flex items-center gap-1"
                    >
                      Düzenle
                    </button>
                  )
                )}
              </div>
            </div>

            {comment.replies && comment.replies.length > 0 && (
              <div className="mt-2 space-y-2">
                {comment.replies.map(reply => (
                  <CommentItem key={reply.id} comment={reply} isReply />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar min-h-[300px]">
        {comments.map(c => (
          <CommentItem key={c.id} comment={c} />
        ))}
      </div>
      
      <div className="p-4 border-t border-white/5 bg-white/5">
        <form onSubmit={handleAddComment} className="relative">
          {replyTo && (
            <div className="absolute -top-8 left-0 flex items-center gap-2 bg-accent-primary/20 text-accent-primary px-3 py-1 rounded-t-lg border-x border-t border-white/10" style={{ color: accentColor }}>
              <span className="text-[9px] font-black uppercase tracking-widest">{t('replying_to') || 'Yanıtlanıyor'}: {replyTo.name}</span>
              <button 
                type="button" 
                onClick={() => setReplyTo(null)}
                className="hover:scale-110 transition-all font-black text-xs"
              >×</button>
            </div>
          )}
          <div className="flex items-center gap-3">
            <Avatar src={currentUser?.avatar} size="sm" className="hidden sm:block" />
            <div className="flex-1 relative group">
              <input 
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder={t('add_comment') || 'Yorum ekle...'}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-xs text-text-primary outline-none focus:border-accent-primary focus:bg-white/10 transition-all placeholder:text-text-primary/30 font-bold"
                style={{ focusBorderColor: accentColor } as any}
              />
              <button 
                type="submit"
                disabled={!commentInput.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center transition-all bg-accent-primary text-black disabled:opacity-30 disabled:grayscale"
                style={{ backgroundColor: accentColor }}
              >
                <Send size={14} className="ml-0.5" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

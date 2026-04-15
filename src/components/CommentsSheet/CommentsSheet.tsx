import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';

export const CommentsSheet: React.FC = () => {
  const { setActiveSheet, currentUser, t, accentColor } = useAppContext();
  const [input, setInput] = useState('');
  const [comments, setComments] = useState([
    { id: 1, user: 'ahmet_y', text: 'Harika vuruş!', time: '2m ago', likes: 12, replies: [{ id: 101, user: 'yusuftekmil', text: 'Teşekkürler!', time: '1m ago' }] },
    { id: 2, user: 'sude.k', text: '🔥🔥🔥', time: '5m ago', likes: 8, replies: [] },
    { id: 3, user: 'can_spor', text: 'Hangi saha burası?', time: '1h ago', likes: 3, replies: [] },
  ]);

  const [expandedComments, setExpandedComments] = useState<number[]>([]);
  const [likedComments, setLikedComments] = useState<number[]>([]);
  const [likedReplies, setLikedReplies] = useState<number[]>([]);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyInput, setReplyInput] = useState('');

  const toggleExpand = (id: number) => {
    setExpandedComments(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const handleLikeComment = (id: number) => {
    setLikedComments(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
    setComments(prev => prev.map(c => c.id === id ? { ...c, likes: likedComments.includes(id) ? c.likes - 1 : c.likes + 1 } : c));
  };

  const handleLikeReply = (replyId: number) => {
    setLikedReplies(prev => 
      prev.includes(replyId) ? prev.filter(rId => rId !== replyId) : [...prev, replyId]
    );
  };

  const handleReplySubmit = (e: React.FormEvent, commentId: number) => {
    e.preventDefault();
    if (!replyInput.trim()) return;
    setComments(prev => prev.map(c => c.id === commentId ? { 
      ...c, 
      replies: [...c.replies, { id: Date.now(), user: currentUser.username, text: replyInput, time: 'Just now' }] 
    } : c));
    setReplyInput('');
    setReplyingTo(null);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setComments([{ id: Date.now(), user: currentUser.username, text: input, time: 'Just now', likes: 0, replies: [] }, ...comments]);
    setInput('');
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
        className="modal-content max-w-md h-[70vh] sm:h-[80vh]"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-12 h-1.5 bg-text-primary/20 rounded-full" />
        </div>

        <div className="p-4 border-b border-text-primary/10 flex items-center justify-between">
          <h2 className="text-lg font-bold">{t('comments')} <span className="text-text-primary/40 text-sm font-normal">({comments.length})</span></h2>
          <button 
            onClick={() => setActiveSheet('none')}
            className="w-8 h-8 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
          {comments.map(comment => (
            <div key={comment.id} className="space-y-4">
              <div className="flex gap-3">
                <Avatar src={`https://i.pravatar.cc/150?u=${comment.user}`} size="sm" />
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-sm">{comment.user}</span>
                    <span className="text-[10px] text-text-primary/40">{comment.time}</span>
                  </div>
                  <p className="text-sm text-text-primary/80 mt-1">{comment.text}</p>
                  <div className="flex gap-4 mt-2 text-xs text-text-primary/40 font-bold">
                    <button onClick={() => setReplyingTo(comment.id)} className="hover:text-text-primary transition-colors">{t('reply')}</button>
                    <button onClick={() => handleLikeComment(comment.id)} className={cn("hover:text-red-500 transition-colors", likedComments.includes(comment.id) && "text-red-500")} title={comment.likes.toString()}>{formatNumber(comment.likes)} {t('likes')}</button>
                    {comment.replies.length > 0 && (
                      <button onClick={() => toggleExpand(comment.id)} className="hover:text-primary transition-colors flex items-center gap-1">
                        <div className="w-4 h-[1px] bg-text-primary/20" />
                        {expandedComments.includes(comment.id) ? t('hide_replies') : `${t('view')} ${comment.replies.length} ${t('replies')}`}
                      </button>
                    )}
                  </div>
                  {replyingTo === comment.id && (
                    <form onSubmit={(e) => handleReplySubmit(e, comment.id)} className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={replyInput}
                        onChange={e => setReplyInput(e.target.value)}
                        placeholder={`${t('reply_to')} ${comment.user}...`}
                        className="flex-1 bg-text-primary/5 border border-text-primary/10 rounded-full px-3 py-1 text-xs text-text-primary outline-none focus:border-primary"
                      />
                      <button type="submit" className="text-primary text-xs font-bold">{t('send')}</button>
                    </form>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {expandedComments.includes(comment.id) && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden ml-11 space-y-4 border-l border-text-primary/10 pl-4"
                  >
                    {comment.replies.map(reply => (
                      <div key={reply.id} className="flex gap-2">
                        <Avatar src={`https://i.pravatar.cc/150?u=${reply.user}`} size="sm" />
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="font-bold text-xs">{reply.user}</span>
                            <span className="text-[10px] text-text-primary/40">{reply.time}</span>
                          </div>
                          <p className="text-xs text-text-primary/80">{reply.text}</p>
                          <div className="flex gap-3 mt-1 text-[10px] text-text-primary/40 font-bold">
                            <button onClick={() => setReplyingTo(comment.id)} className="hover:text-text-primary">{t('reply')}</button>
                            <button onClick={() => handleLikeReply(reply.id)} className={cn("hover:text-red-500", likedReplies.includes(reply.id) && "text-red-500")}>{t('like')}</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-text-primary/10 bg-bg-primary pb-safe">
          <form onSubmit={handleSend} className="flex gap-2">
            <Avatar src={currentUser.avatar} size="sm" />
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t('add_comment')}
              className="flex-1 bg-text-primary/5 border border-text-primary/10 rounded-full px-4 py-2 text-sm text-text-primary placeholder:text-text-primary/40 outline-none focus:border-primary transition-colors"
            />
            <button 
              type="submit"
              disabled={!input.trim()}
              className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-black disabled:opacity-50 disabled:bg-text-primary/10 disabled:text-text-primary/40 transition-colors shrink-0"
            >
              <Send size={16} className="ml-1" />
            </button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

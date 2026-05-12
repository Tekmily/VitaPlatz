import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Search, Filter, ArrowUpDown, Shield, CornerDownRight, Dumbbell } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar } from '../ui/UI';
import { cn, formatNumber } from '@/lib/utils';
import { censorText } from '@/lib/moderation';
import { useModerationStore } from '@/features/moderation/store/useModerationStore';

import { useUIStore } from '@/store/useUIStore';

type SortOption = 'newest' | 'most_liked';

export const CommentsSheet: React.FC = () => {
  const { setActiveSheet, currentUser, t, accentColor } = useAppContext();
  const { openProfile } = useUIStore();
  const { blockedWords, isFilteringEnabled } = useModerationStore();
  const [input, setInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFilters, setShowFilters] = useState(false);

  const [comments, setComments] = useState([
    { id: 1, user: 'ahmet_y', text: 'Harika vuruş!', time: '2m ago', timestamp: Date.now() - 120000, likes: 12, replies: [{ id: 101, user: 'yusuftekmil', text: 'Teşekkürler!', time: '1m ago' }] },
    { id: 2, user: 'sude.k', text: '🔥🔥🔥', time: '5m ago', timestamp: Date.now() - 300000, likes: 8, replies: [] },
    { id: 3, user: 'can_spor', text: 'Hangi saha burası?', time: '1h ago', timestamp: Date.now() - 3600000, likes: 25, replies: [] },
    { id: 4, user: 'mehmet_spor', text: 'Takım çok iyi!', time: '2h ago', timestamp: Date.now() - 7200000, likes: 5, replies: [] },
    { id: 5, user: 'asli.v', text: 'Tekrar ne zaman maç?', time: '3h ago', timestamp: Date.now() - 10800000, likes: 18, replies: [] },
  ]);

  const [expandedComments, setExpandedComments] = useState<number[]>([]);
  const [likedComments, setLikedComments] = useState<number[]>([]);
  const [likedReplies, setLikedReplies] = useState<number[]>([]);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyInput, setReplyInput] = useState('');
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editInput, setEditInput] = useState('');

  const filteredAndSortedComments = useMemo(() => {
    let result = [...comments];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.text.toLowerCase().includes(query) || 
        c.user.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'newest') {
      result.sort((a, b) => b.timestamp - a.timestamp);
    } else if (sortBy === 'most_liked') {
      result.sort((a, b) => b.likes - a.likes);
    }

    return result;
  }, [comments, searchQuery, sortBy]);

  const toggleExpand = (id: number) => {
    setExpandedComments(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const handleLikeComment = (id: number) => {
    const isAlreadyLiked = likedComments.includes(id);
    setLikedComments(prev => 
      isAlreadyLiked ? prev.filter(cId => cId !== id) : [...prev, id]
    );
    setComments(prev => prev.map(c => c.id === id ? { ...c, likes: isAlreadyLiked ? c.likes - 1 : c.likes + 1 } : c));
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
      replies: [...c.replies, { id: Date.now(), user: currentUser?.username || 'user', text: replyInput, time: 'Şimdi' }] 
    } : c));
    setReplyInput('');
    setReplyingTo(null);
  };

  const startEdit = (id: number, text: string) => {
    setEditingCommentId(id);
    setEditInput(text);
  };

  const handleEditSubmit = (e: React.FormEvent, isReply: boolean = false, parentId?: number) => {
    e.preventDefault();
    if (!editInput.trim() || !editingCommentId) return;

    if (isReply && parentId) {
      setComments(prev => prev.map(c => c.id === parentId ? {
        ...c,
        replies: c.replies.map(r => r.id === editingCommentId ? { 
          ...r, 
          text: editInput, 
          isEdited: true, 
          editedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        } : r)
      } : c));
    } else {
      setComments(prev => prev.map(c => c.id === editingCommentId ? { 
        ...c, 
        text: editInput, 
        isEdited: true, 
        editedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      } : c));
    }
    setEditingCommentId(null);
    setEditInput('');
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setComments([{ 
      id: Date.now(), 
      user: currentUser?.username || 'user', 
      text: input, 
      time: 'Şimdi', 
      timestamp: Date.now(),
      likes: 0, 
      replies: [] 
    }, ...comments]);
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay z-[200]"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="modal-content max-w-lg h-[80vh] bg-bg-sidebar flex flex-col rounded-t-[32px] overflow-hidden border-x border-t border-white/10"
      >
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-4 pb-2 sm:hidden">
          <div className="w-12 h-1.5 bg-text-primary/20 rounded-full" />
        </div>

        <div className="p-5 border-b border-text-primary/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black uppercase tracking-tighter text-dynamic-dark">{t('comments') || 'Yorumlar'} <span className="text-dynamic-muted text-sm font-bold ml-2">({comments.length})</span></h2>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                  showFilters ? "bg-white text-black" : "bg-white/5 hover:bg-white/10 text-text-primary"
                )}
                style={showFilters ? { backgroundColor: accentColor } : {}}
              >
                <Filter size={18} />
              </button>
              <button 
                onClick={() => setActiveSheet('none')}
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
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
                <div className="space-y-4 pb-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-primary/40 size-4" />
                    <input 
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder={t('search_comments') || "Yorumlarda ara..."}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-accent-primary transition-all font-bold"
                      style={{ focusBorderColor: accentColor } as any}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUpDown size={14} className="text-text-primary/40" />
                    <div className="flex gap-1">
                      {(['newest', 'most_liked'] as const).map((option) => (
                        <button
                          key={option}
                          onClick={() => setSortBy(option)}
                          className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border",
                            sortBy === option 
                              ? "bg-primary border-primary text-black" 
                              : "bg-transparent border-text-primary/10 text-text-primary/60 hover:border-text-primary/30"
                          )}
                        >
                          {t(option)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
          {filteredAndSortedComments.length > 0 ? (
            filteredAndSortedComments.map(comment => (
              <div key={comment.id} className="space-y-4">
                <div className="flex gap-3">
                  <div className="cursor-pointer" onClick={(e) => { e.stopPropagation(); openProfile(comment.user); setActiveSheet('none'); }}>
                    <Avatar src={`https://i.pravatar.cc/150?u=${comment.user}`} size="sm" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-dynamic-dark text-sm cursor-pointer hover:underline" onClick={(e) => { e.stopPropagation(); openProfile(comment.user); setActiveSheet('none'); }}>{comment.user}</span>
                      <span className="text-[10px] text-dynamic-muted">{comment.time}</span>
                    </div>
                    <p className="text-sm text-dynamic-dark mt-1">
                      {editingCommentId === comment.id ? (
                        <form onSubmit={(e) => handleEditSubmit(e)} className="flex gap-2 min-w-full">
                          <input
                            type="text"
                            value={editInput}
                            onChange={e => setEditInput(e.target.value)}
                            className="flex-1 bg-text-primary/5 border border-text-primary/10 rounded-full px-3 py-1 text-xs text-text-primary outline-none focus:border-primary"
                            autoFocus
                          />
                          <button type="submit" className="text-primary text-xs font-bold">{t('save') || 'Kaydet'}</button>
                          <button type="button" onClick={() => setEditingCommentId(null)} className="text-text-primary/40 text-xs font-bold">İptal</button>
                        </form>
                      ) : (
                        <span className="flex flex-col">
                          <span>{isFilteringEnabled ? censorText(comment.text, blockedWords) : comment.text}</span>
                          {(comment as any).isEdited && (
                            <span className="text-[10px] text-text-primary/40 font-medium italic mt-0.5">Düzenlendi {(comment as any).editedAt}</span>
                          )}
                        </span>
                      )}
                    </p>
                    <div className="flex gap-4 mt-2 text-xs text-dynamic-muted font-bold">
                      {comment.user !== currentUser?.username ? (
                        <button onClick={() => setReplyingTo(comment.id)} className="hover:text-text-primary transition-colors flex items-center gap-1">
                          <CornerDownRight size={14} /> {t('reply')}
                        </button>
                      ) : (
                        editingCommentId !== comment.id && (
                          <button onClick={() => startEdit(comment.id, comment.text)} className="hover:text-primary transition-colors flex items-center gap-1">
                            Düzenle
                          </button>
                        )
                      )}
                      <button 
                        onClick={() => handleLikeComment(comment.id)} 
                        className={cn("hover:text-accent-primary transition-colors flex items-center gap-1", likedComments.includes(comment.id) && "text-accent-primary")}
                        style={likedComments.includes(comment.id) ? { color: accentColor } : {}}
                      >
                        <Dumbbell size={14} fill={likedComments.includes(comment.id) ? "currentColor" : "none"} />
                        {formatNumber(comment.likes)}
                      </button>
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
                          <div className="cursor-pointer" onClick={(e) => { e.stopPropagation(); openProfile(reply.user); setActiveSheet('none'); }}>
                            <Avatar src={`https://i.pravatar.cc/150?u=${reply.user}`} size="sm" />
                          </div>
                          <div>
                            <div className="flex items-baseline gap-2">
                              <span className="font-bold text-xs cursor-pointer hover:underline" onClick={(e) => { e.stopPropagation(); openProfile(reply.user); setActiveSheet('none'); }}>{reply.user}</span>
                              <span className="text-[10px] text-text-primary/40">{reply.time}</span>
                            </div>
                            <p className="text-xs text-text-primary/80">
                              {editingCommentId === reply.id ? (
                                <form onSubmit={(e) => handleEditSubmit(e, true, comment.id)} className="flex gap-2 min-w-full">
                                  <input
                                    type="text"
                                    value={editInput}
                                    onChange={e => setEditInput(e.target.value)}
                                    className="flex-1 bg-text-primary/5 border border-text-primary/10 rounded-full px-3 py-1 text-xs text-text-primary outline-none focus:border-primary"
                                    autoFocus
                                  />
                                  <button type="submit" className="text-primary text-xs font-bold">{t('save') || 'Kaydet'}</button>
                                  <button type="button" onClick={() => setEditingCommentId(null)} className="text-text-primary/40 text-xs font-bold">İptal</button>
                                </form>
                              ) : (
                                <span className="flex flex-col">
                                  <span>{isFilteringEnabled ? censorText(reply.text, blockedWords) : reply.text}</span>
                                  {(reply as any).isEdited && (
                                    <span className="text-[10px] text-text-primary/40 font-medium italic mt-0.5">Düzenlendi {(reply as any).editedAt}</span>
                                  )}
                                </span>
                              )}
                            </p>
                            <div className="flex gap-3 mt-1 text-[10px] text-text-primary/40 font-bold">
                              {reply.user !== currentUser?.username ? (
                                <button onClick={() => setReplyingTo(comment.id)} className="hover:text-text-primary flex items-center gap-1">
                                  <CornerDownRight size={12} /> {t('reply')}
                                </button>
                              ) : (
                                editingCommentId !== reply.id && (
                                  <button onClick={() => startEdit(reply.id, reply.text)} className="hover:text-primary transition-colors flex items-center gap-1">
                                    Düzenle
                                  </button>
                                )
                              )}
                              <button 
                                onClick={() => handleLikeReply(reply.id)} 
                                className={cn("hover:text-accent-primary flex items-center gap-1", likedReplies.includes(reply.id) && "text-accent-primary")}
                                style={likedReplies.includes(reply.id) ? { color: accentColor } : {}}
                              >
                                <Dumbbell size={12} fill={likedReplies.includes(reply.id) ? "currentColor" : "none"} />
                                {t('like')}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full opacity-40">
              <Search size={48} className="mb-4" />
              <p className="text-sm font-bold uppercase tracking-widest">{t('no_comments_found')}</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-text-primary/10 bg-bg-primary pb-safe">
          <form onSubmit={handleSend} className="flex gap-2">
            <Avatar src={currentUser?.avatar} size="sm" />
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

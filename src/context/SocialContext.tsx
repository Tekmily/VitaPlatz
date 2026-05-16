// © Yusuf Tekmil - All Rights Reserved
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import axios from 'axios';
import { useAuth } from './AuthContext';
import { useData } from './DataContext';
import { DataRepository } from '@/services/api/repository';
import { Booking, UserReview, MessageAction, Message, Chat, SportBranch, MateGroup } from '@/types';
import { MESSAGES as MOCK_MESSAGES, CHATS as MOCK_CHATS, NOTIFICATIONS as MOCK_NOTIFICATIONS } from '@/constants/appData';

interface SocialContextType {
  // Gamification
  addXp: (amount: number) => void;
  
  // Social Actions
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  savePost: (postId: string) => void;
  createMateGroup: (name: string, branch: SportBranch) => void;
  addMateToGroup: (groupId: string, userId: string) => void;
  repostPost: (postId: string) => void;
  likePost: (postId: string) => void;
  createPost: (postData: any) => Promise<void>;
  togglePinPost: (postId: string) => void;
  sharePostToStory: (postId: string) => Promise<void>;
  
  // Follow/Unfollow Entities
  followClub: (clubId: string) => void;
  unfollowClub: (clubId: string) => void;
  followTournament: (tournamentId: string) => void;
  unfollowTournament: (tournamentId: string) => void;
  followCourt: (courtId: string) => void;
  unfollowCourt: (courtId: string) => void;
  
  // Memberships & Matches
  requestClubMembership: (clubId: string) => void;
  leaveClubMembership: (clubId: string) => void;
  predictMatch: (matchId: string, scoreA: number, scoreB: number) => void;
  
  // Reviews
  addUserReview: (review: Omit<UserReview, 'id' | 'timestamp'>) => void;
  deleteUserReview: (reviewId: string) => void;
  
  // Payments & Bookings
  bookings: Booking[];
  bookCourt: (booking: Booking) => void;
  bookMultiplePositions: (bookings: Booking[]) => void;
  cancelBooking: (bookingId: string) => void;
  updateBooking: (bookingId: string, data: Partial<Booking>) => void;
  deductVtCoin: (amount: number, description: string, type: 'withdrawal' | 'booking') => Promise<boolean>;
  reportTransaction: (transaction: any) => void;
  
  // Health
  syncHealthData: () => Promise<void>;
  
  // Messages & Notifications Logic
  messages: Message[];
  chatList: Chat[];
  setChatList: React.Dispatch<React.SetStateAction<Chat[]>>;
  notifications: any[];
  setNotifications: React.Dispatch<React.SetStateAction<any[]>>;
  sendMessage: (text: string, sender?: string, receiverId?: string | number, action?: MessageAction, type?: Message['type'], audioFilter?: Message['audioFilter']) => void;
  markNotificationAsRead: (id: string | number) => void;
  markMessagesAsRead: (chatId: string) => void;
  clearAllNotifications: () => void;
  createAutomaticMatchGroup: (matchId: string, courtId: string, userIds: string[]) => void;
  sendChallenge: (receiverId: string, challengeType: '1v1' | 'performance') => void;
  updateMessageAction: (messageId: string, action: MessageAction) => void;
  
  // Toast Helper
  showToast: (msg: string) => void;
  toastMessage: string | null;
  showInsufficientBalancePrompt: boolean;
  setShowInsufficientBalancePrompt: (val: boolean) => void;
}

const SocialContext = createContext<SocialContextType | undefined>(undefined);

import { useFeedStore } from '@/features/feed/store/useFeedStore';

export const SocialProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, setCurrentUser, updateCurrentUser } = useAuth();
  const { posts, setPosts, courts, setMatches } = useData();

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const [showInsufficientBalancePrompt, setShowInsufficientBalancePrompt] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [chatList, setChatList] = useState<Chat[]>(MOCK_CHATS);
  const [notifications, setNotifications] = useState<any[]>(MOCK_NOTIFICATIONS);
  const [socket, setSocket] = useState<Socket | null>(null);

  // INITIALIZATION: Sync with backend
  useEffect(() => {
    if (currentUser?.id && currentUser.id !== '0') {
       DataRepository.getNotifications(currentUser.id).then((res: any) => setNotifications(res)).catch(console.error);
       DataRepository.getChats(currentUser.id).then((res: any) => setChatList(res)).catch(console.error);
       DataRepository.getAllBookings().then(setBookings).catch(console.error);
       
       // INITIALIZE SOCIAL STATE FROM DB
       DataRepository.getSocialState(currentUser.id).then(state => {
         setCurrentUser((prev: any) => ({
           ...prev,
           following: state.following,
           followedClubs: state.followedClubs,
           followedTournaments: state.followedTournaments,
           followedCourts: state.followedCourts,
           clubMemberships: state.clubMemberships
         }));
       }).catch(console.error);

       axios.get(`/api/v1/users/${currentUser.id}/sent-requests`).then((res) => {
           const targetIds = Array.isArray(res.data) ? res.data.map((req: any) => req.target?.id).filter(Boolean) : [];
           setCurrentUser((prev: any) => ({
               ...prev,
               pendingFollowing: targetIds
           }));
       }).catch(console.error);

       // Setup WebSocket connection
       const newSocket = io({
         path: '/socket.io',
       });
       
       newSocket.on('connect', () => {
         console.log('Connected to WebSocket server');
         newSocket.emit('join', currentUser.id);
       });

       newSocket.on('new_notification', (notification) => {
         setNotifications(prev => [notification, ...prev]);
         showToast(`Yeni Bildirim: ${notification.message || notification.text}`);
       });

       newSocket.on('new_message', ({ chatId, message }) => {
         setMessages(prev => [...prev, message]);
         showToast(`Yeni Mesaj`);
       });

       newSocket.on('messages_read', ({ chatId, readerId }) => {
         setMessages(prev => prev.map(m => m.sender !== readerId ? { ...m, isRead: true } : m));
       });

       setSocket(newSocket);

       return () => {
         newSocket.disconnect();
       };
    }
  }, [currentUser?.id, showToast]);

  // Veri güncelleme kaldırıldı (Performans optimizasyonu)
  useEffect(() => {
    // Bu alan artık sadece gerçek veri senkronizasyonu için kullanılacak
  }, []);

  const addXp = useCallback((amount: number) => {
    setCurrentUser((prev: any) => ({ ...prev, xp: (prev.xp || 0) + amount }));
  }, [setCurrentUser]);

  const followUser = useCallback(async (userId: string) => {
    if (userId === currentUser.id) return;
    try {
      const response = await axios.post(`/api/v1/users/${currentUser.id}/follow/${userId}`);
      if (response.data === "Follow request sent") {
         showToast('Takip isteği gönderildi');
         setCurrentUser((prev: any) => ({ ...prev, pendingFollowing: [...(prev.pendingFollowing || []), userId] }));
      } else if (response.data === "Request already exists") {
         showToast('Zaten takip isteği gönderildi');
      } else {
         setCurrentUser((prev: any) => ({ ...prev, following: [...prev.following, userId] }));
         showToast('Kullanıcı takip edildi');
      }
    } catch(e) {
      console.error(e);
      showToast('Takip işlemi başarısız oldu');
    }
  }, [currentUser.id, setCurrentUser, showToast]);

  const unfollowUser = useCallback(async (userId: string) => {
    try {
      await axios.post(`/api/v1/users/${currentUser.id}/unfollow/${userId}`);
      setCurrentUser((prev: any) => ({ 
          ...prev, 
          following: prev.following.filter((id: string) => id !== userId),
          pendingFollowing: (prev.pendingFollowing || []).filter((id: string) => id !== userId)
      }));
      showToast('Takip bırakıldı');
    } catch(e) {
      console.error(e);
      showToast('İşlem başarısız oldu');
    }
  }, [currentUser.id, setCurrentUser, showToast]);

  const savePost = useCallback(async (postId: string) => {
    if (!currentUser.id) return;
    try {
      const updatedPost = await DataRepository.savePost(postId, currentUser.id);
      if (updatedPost) {
        setPosts(prev => prev.map(p => p.id === postId ? updatedPost : p));
        
        // Update current user's saved list
        const isSaved = currentUser.savedPosts?.includes(postId);
        setCurrentUser((prev: any) => ({
          ...prev,
          savedPosts: isSaved 
            ? prev.savedPosts?.filter((id: string) => id !== postId)
            : [...(prev.savedPosts || []), postId]
        }));
        
        showToast(isSaved ? 'Gönderi kaydedilenlerden çıkarıldı' : 'Gönderi kaydedildi');
      }
    } catch (err) {
      console.error("Save failed", err);
    }
  }, [currentUser.id, currentUser.savedPosts, setPosts, setCurrentUser, showToast]);

  const likePost = useCallback(async (postId: string) => {
    if (!currentUser.id) return;
    try {
      const updatedPost = await DataRepository.likePost(postId, currentUser.id);
      if (updatedPost) {
        setPosts(prev => prev.map(p => p.id === postId ? updatedPost : p));
      }
    } catch (err) {
      console.error("Like failed", err);
    }
  }, [currentUser.id, setPosts]);

  const createPost = useCallback(async (postData: any) => {
    if (!currentUser.id) return;
    try {
      const newPost = await DataRepository.createPost({ ...postData, authorId: currentUser.id });
      if (newPost) {
        setPosts(prev => [newPost, ...prev]);
        useFeedStore.getState().addPost(newPost);
        showToast('Gönderi paylaşıldı! 🚀');
      }
    } catch (err) {
      console.error("Create post failed", err);
    }
  }, [currentUser.id, setPosts, showToast]);

  const repostPost = useCallback(async (postId: string) => {
    if (!currentUser.id) return;
    try {
      const updatedPost = await DataRepository.repostPost(postId, currentUser.id);
      if (updatedPost) {
        setPosts(prev => prev.map(post => post.id === postId ? updatedPost : post));
        const isReposted = updatedPost.repostedBy.includes(currentUser.id);
        showToast(isReposted ? 'Gönderi repost edildi' : 'Repost geri çekildi');
      }
    } catch (err) {
      console.error("Repost failed", err);
    }
  }, [currentUser.id, setPosts, showToast]);

  const togglePinPost = useCallback((postId: string) => {
    setPosts(prev => prev.map(post => post.id === postId ? { ...post, isPinned: !post.isPinned } : post));
    showToast('Gönderi durumu güncellendi');
  }, [setPosts, showToast]);

  const sharePostToStory = useCallback(async (postId: string) => {
    if (!currentUser.id) return;
    try {
      const updatedPost = await DataRepository.sharePostToStory(postId, currentUser.id);
      if (updatedPost) {
        setPosts(prev => prev.map(p => p.id === postId ? updatedPost : p));
        const isShared = updatedPost.storySharedBy?.includes(currentUser.id);
        showToast(isShared ? 'Hikayenizde paylaşıldı! 🚀' : 'Hikaye paylaşımı kaldırıldı');
      }
    } catch (err) {
      console.error("Share Story failed", err);
    }
  }, [currentUser.id, setPosts, showToast]);

  const createMateGroup = useCallback((name: string, branch: SportBranch) => {
    const newGroup: MateGroup = { id: Math.random().toString(36).substring(7), name, branch, userIds: [] };
    updateCurrentUser({ mateGroups: [...(currentUser.mateGroups || []), newGroup] });
    showToast('Grup oluşturuldu');
  }, [currentUser.mateGroups, updateCurrentUser, showToast]);

  const addMateToGroup = useCallback((groupId: string, userId: string) => {
    const updatedGroups = (currentUser.mateGroups || []).map(group => {
      if (group.id === groupId) return { ...group, userIds: [...group.userIds, userId] };
      return group;
    });
    updateCurrentUser({ mateGroups: updatedGroups });
    showToast('Arkadaş gruba eklendi');
  }, [currentUser.mateGroups, updateCurrentUser, showToast]);

  const followClub = useCallback(async (id: string) => {
    try {
      const response = await axios.post(`/api/v1/users/${currentUser.id}/follow/${id}`);
      if (response.data === "Follow request sent") {
         showToast('Kulüp takip isteği gönderildi');
         setCurrentUser((prev: any) => ({ ...prev, pendingFollowing: [...(prev.pendingFollowing || []), id] }));
      } else {
         setCurrentUser((prev: any) => ({ ...prev, followedClubs: [...(prev.followedClubs || []), id] }));
         showToast('Kulüp takip edildi');
      }
    } catch(e) { console.error(e); }
  }, [currentUser.id, setCurrentUser, showToast]);

  const unfollowClub = useCallback(async (id: string) => {
    try {
      await axios.post(`/api/v1/users/${currentUser.id}/unfollow/${id}`);
      setCurrentUser((prev: any) => ({ 
         ...prev, 
         followedClubs: (prev.followedClubs || []).filter((cid: string) => cid !== id),
         pendingFollowing: (prev.pendingFollowing || []).filter((cid: string) => cid !== id)
      }));
      showToast('Kulüp takibi bırakıldı');
    } catch(e) { console.error(e); }
  }, [currentUser.id, setCurrentUser, showToast]);

  const followTournament = useCallback(async (id: string) => {
    await DataRepository.socialAction('follow_tournament', { userId: currentUser.id, tournamentId: id });
    setCurrentUser((prev: any) => ({ ...prev, followedTournaments: [...(prev.followedTournaments || []), id] }));
    showToast('Turnuva takip edildi');
  }, [currentUser.id, setCurrentUser, showToast]);

  const unfollowTournament = useCallback(async (id: string) => {
    await DataRepository.socialAction('unfollow_tournament', { userId: currentUser.id, tournamentId: id });
    setCurrentUser((prev: any) => ({ ...prev, followedTournaments: (prev.followedTournaments || []).filter((tid: string) => tid !== id) }));
    showToast('Turnuva takibi bırakıldı');
  }, [currentUser.id, setCurrentUser, showToast]);

  const followCourt = useCallback(async (id: string) => {
    await DataRepository.socialAction('follow_court', { userId: currentUser.id, courtId: id });
    setCurrentUser((prev: any) => ({ ...prev, followedCourts: [...(prev.followedCourts || []), id] }));
    showToast('Saha takip edildi');
  }, [currentUser.id, setCurrentUser, showToast]);

  const unfollowCourt = useCallback(async (id: string) => {
    await DataRepository.socialAction('unfollow_court', { userId: currentUser.id, courtId: id });
    setCurrentUser((prev: any) => ({ ...prev, followedCourts: (prev.followedCourts || []).filter((cid: string) => cid !== id) }));
    showToast('Saha takibi bırakıldı');
  }, [currentUser.id, setCurrentUser, showToast]);

  const requestClubMembership = useCallback(async (id: string) => {
    try {
      const response = await axios.post(`/api/v1/clubs/${id}/memberships/${currentUser.id}`);
      if (response.data === "Membership request sent") {
        setCurrentUser((prev: any) => ({ ...prev, clubMemberships: [...(prev.clubMemberships || []), { clubId: id, status: 'pending' }] }));
        showToast('Üyelik isteği gönderildi');
      } else {
        setCurrentUser((prev: any) => ({ ...prev, clubMemberships: [...(prev.clubMemberships || []), { clubId: id, status: 'joined' }] }));
        showToast('Kulübe başarıyla katıldınız');
      }
    } catch(e) { console.error(e); showToast('İşlem başarısız'); }
  }, [currentUser.id, setCurrentUser, showToast]);

  const leaveClubMembership = useCallback(async (id: string) => {
    try {
      await axios.post(`/api/v1/clubs/${id}/memberships/${currentUser.id}/leave`);
      setCurrentUser((prev: any) => ({ ...prev, clubMemberships: (prev.clubMemberships || []).filter((m: any) => m.clubId !== id) }));
      showToast('Kulüp üyeliğinden veya istekten ayrıldınız');
    } catch(e) { console.error(e); }
  }, [currentUser.id, setCurrentUser, showToast]);

  const predictMatch = useCallback((id: string, sa: number, sb: number) => {
    setMatches(prev => prev.map(m => m.id === id ? { ...m, predictions: [...(m.predictions || []), { userId: currentUser.id, teamA: sa, teamB: sb }] } : m));
    showToast('Tahmin kaydedildi');
  }, [currentUser.id, setMatches, showToast]);

  const addUserReview = useCallback((review: Omit<UserReview, 'id' | 'timestamp'>) => {
    setCurrentUser((prev: any) => ({ ...prev, reviews: [...(prev.reviews || []), { ...review, id: Date.now().toString(), timestamp: new Date().toISOString() }] }));
    showToast('Yorum eklendi');
  }, [setCurrentUser, showToast]);

  const deleteUserReview = useCallback((id: string) => {
    setCurrentUser((prev: any) => ({ ...prev, reviews: (prev.reviews || []).filter((r: any) => r.id !== id) }));
    showToast('Yorum silindi');
  }, [setCurrentUser, showToast]);

  const deductVtCoin = useCallback(async (amount: number, description: string, type: 'withdrawal' | 'booking') => {
    if ((currentUser.VtCoinBalance || 0) < amount) {
      setShowInsufficientBalancePrompt(true);
      return false;
    }

    try {
      // It is a deduction, so we use negative but wait, on backend I should pass negative if the backend expects it.
      // Wait, backend logic: newBalance = currentBalance + request.getAmount(). So amount must be negative.
      await DataRepository.wallet.processTransaction(-amount, description, type);

      const newTransaction = { id: Math.random().toString(36).substr(2, 9), type, amount: -amount, description, timestamp: new Date().toISOString() };
      setCurrentUser((prev: any) => ({ ...prev, VtCoinBalance: (prev.VtCoinBalance || 0) - amount, transactions: [newTransaction, ...(prev.transactions || [])] }));
      return true;
    } catch (e: any) {
      showToast(e.message || "Bakiye düşülemedi");
      return false;
    }
  }, [currentUser.VtCoinBalance, setCurrentUser, showToast]);

  const reportTransaction = useCallback((tx: any) => {
    setCurrentUser((prev: any) => ({ ...prev, transactions: [tx, ...(prev.transactions || [])] }));
  }, [setCurrentUser]);

  const syncHealthData = useCallback(async () => {
    showToast('Sağlık verileri senkronize ediliyor...');
    await new Promise(r => setTimeout(r, 1500));
    setCurrentUser((prev: any) => ({ 
      ...prev, 
      healthData: { ...prev.healthData, lastSync: new Date().toISOString(), steps: (prev.healthData?.steps || 0) + 500 } 
    }));
    showToast('Veriler güncellendi! ✅');
  }, [setCurrentUser, showToast]);

  const sendMessage = useCallback(async (text: string, sender: string = 'System', receiverId?: string | number, action?: MessageAction, type: Message['type'] = 'text', audioFilter: Message['audioFilter'] = 'none') => {
    if (!receiverId) return;
    
    try {
      const response = await axios.post(`/api/v1/chats/${receiverId}/messages`, {
        senderId: currentUser.id,
        text,
        action,
        type,
        audioFilter
      });
      
      const newMessage = response.data;
      setMessages(prev => [newMessage, ...prev]);
      
      setChatList(prev => {
        const chatIndex = prev.findIndex(c => String(c.id) === String(receiverId));
        if (chatIndex > -1) {
          const newChatList = [...prev];
          newChatList[chatIndex] = { ...newChatList[chatIndex], lastMsg: text, time: 'Şimdi' };
          const chat = newChatList.splice(chatIndex, 1)[0];
          return [chat, ...newChatList];
        }
        return prev;
      });
    } catch (err) {
      console.error("SendMessage Error:", err);
    }
  }, [currentUser.id]);

  const createAutomaticMatchGroup = useCallback((matchId: string, courtId: string, userIds: string[]) => {
    const court = courts.find(c => c.id === courtId);
    const newChat: Chat = { id: `match-group-${matchId}`, name: `${court?.name || 'Maç'} Grubu`, type: 'match', lastMsg: 'Sistem: Maç grubu oluşturuldu.', time: 'Şimdi', unread: 1, avatar: '🏟️', isTemporary: true, matchId };
    setChatList(prev => [newChat, ...prev]);
    sendMessage('Maç grubu oluşturuldu. Hadi toplanalım!', 'Sistem', newChat.id);
  }, [courts, sendMessage]);

  const sendChallenge = useCallback((receiverId: string, challengeType: '1v1' | 'performance') => {
    sendMessage(`${currentUser.name} sana meydan okudu!`, currentUser.name, receiverId, { type: 'challenge', challengeType, branch: currentUser.branch, status: 'pending' });
    showToast('Meydan okuma gönderildi! ⚔️');
  }, [currentUser.name, currentUser.branch, sendMessage, showToast]);

  const updateMessageAction = useCallback((messageId: string, action: MessageAction) => {
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, action } : m));
  }, []);

  const markNotificationAsRead = useCallback(async (id: string | number) => {
    // Optimistic UI update
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true, read: true } : n));
    try {
      await DataRepository.markNotificationAsRead(String(id));
    } catch (e) {
      console.error(e);
    }
  }, []);

  const markMessagesAsRead = useCallback((chatId: string) => {
    if (!socket) return;
    // Mark locally
    setMessages(prev => prev.map(m => m.receiverId === chatId || m.sender === chatId ? { ...m, isRead: true } : m));
    // Emit to backend
    socket.emit('mark_messages_read', { chatId, readerId: currentUser.id });
  }, [socket, currentUser.id]);

  const clearAllNotifications = useCallback(() => setNotifications([]), []);

  const bookMultiplePositions = useCallback(async (newBookings: Booking[]) => {
    const totalPrice = newBookings.reduce((sum, b) => sum + b.price, 0);
    const success = await deductVtCoin(totalPrice, 'Rezervasyon', 'booking');
    if (success) {
      try {
        await Promise.all(newBookings.map(b => DataRepository.createBooking({ ...b, userId: currentUser.id })));
        setBookings(prev => [...prev, ...newBookings]);
        showToast('Rezervasyon başarılı');
      } catch (err) {
        showToast('Rezervasyon sırasında bir hata oluştu');
      }
    }
  }, [deductVtCoin, showToast, currentUser.id]);

  const bookCourt = useCallback((booking: Booking) => bookMultiplePositions([booking]), [bookMultiplePositions]);

  const cancelBooking = useCallback((bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
    setCurrentUser((prev: any) => ({ ...prev, VtCoinBalance: (prev.VtCoinBalance || 0) + booking.price }));
    showToast('Rezervasyon iptal edildi');
  }, [bookings, setCurrentUser, showToast]);

  const updateBooking = useCallback((id: string, data: Partial<Booking>) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
    showToast('Rezervasyon güncellendi');
  }, [showToast]);

  return (
    <SocialContext.Provider value={{
      addXp, followUser, unfollowUser, savePost, createMateGroup, addMateToGroup,
      repostPost, likePost, createPost, togglePinPost, sharePostToStory, followClub, unfollowClub,
      followTournament, unfollowTournament, followCourt, unfollowCourt,
      requestClubMembership, leaveClubMembership, predictMatch,
      addUserReview, deleteUserReview,
      bookings, bookCourt, bookMultiplePositions, cancelBooking, updateBooking, deductVtCoin, reportTransaction,
      syncHealthData,
      messages, chatList, setChatList, notifications, setNotifications,
      sendMessage, markNotificationAsRead, markMessagesAsRead, clearAllNotifications,
      createAutomaticMatchGroup, sendChallenge, updateMessageAction,
      showToast, toastMessage, showInsufficientBalancePrompt, setShowInsufficientBalancePrompt
    }}>
      {children}
    </SocialContext.Provider>
  );
};

export const useSocial = () => {
  const context = useContext(SocialContext);
  if (!context) throw new Error('useSocial must be used within SocialProvider');
  return context;
};

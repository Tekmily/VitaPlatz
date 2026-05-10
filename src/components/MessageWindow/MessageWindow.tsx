/**
 * PURPOSE:
 * Kullanıcıların birbirleriyle mesajlaşmasını, maç/etkinlik paylaşmasını, sesli/görüntülü arama yapmasını sağlayan sohbet penceresi.
 * 
 * WHY:
 * Platform içi iletişimi sağlayan ana bileşendir. Sosyal etkileşimi artırmak ve maç organizasyonlarını kolaylaştırmak için gereklidir.
 * 
 * HOW:
 * - `AppContext`'ten (global state) `isMessageWindowOpen` ve ilgili state'leri okuyarak görünürlüğünü ayarlar.
 * - `CallScreen` alt bileşeni ile sesli/görüntülü arama simülasyonunu çizer.
 * - Mesaj listesi (Inbox) ve aktif sohbet ekranı arasında geçiş yapar.
 * - Mesaj içerisinde buton (Aksiyon) barındıran zengin içerikli (`MessageAction`) mesajları render eder.
 * 
 * CONTEXT:
 * Uygulamanın herhangi bir yerinden (Navigasyon çubuğu, profil ekranı vs.) mesaj ikonuna tıklandığında ekranın sağ altında/tam ekran açılır.
 */
import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Send, Users, User, Search, MoreVertical, Phone, Video, Image as ImageIcon, Smile, Mic, MicOff, VideoOff, PhoneOff, Maximize2, Minimize2, Check, CheckCheck, Brain, Shield, Zap, Trophy, Layout, Share2, MapPin, Volume2 } from 'lucide-react';
import { Button, Avatar, Badge } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { motion, AnimatePresence } from 'motion/react';
import { Message, MessageAction } from '@/types';
import { TacticBoard } from './TacticBoard';
import { isUserManagement } from '@/utils/roleUtils';

const CallScreen: React.FC<{ chat: any; onEnd: () => void; isVideo?: boolean }> = ({ chat, onEnd, isVideo }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCallDuration(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="absolute inset-0 z-[110] bg-black flex flex-col items-center justify-between py-12 px-6 overflow-hidden"
    >
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src={chat.avatar} 
          className="w-full h-full object-cover blur-3xl scale-150" 
          alt="" 
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-6">
          <Avatar src={chat.avatar} size="xl" className="w-24 h-24 ring-4 ring-lime-primary/20" />
          {isVideo && !isVideoOff && (
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="" />
            </div>
          )}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -inset-4 bg-lime-primary/20 rounded-full -z-10"
          />
        </div>
        <h3 className="text-xl font-black italic uppercase tracking-tighter text-white mb-1">{chat.name}</h3>
        <p className="text-lime-primary text-xs font-black uppercase tracking-[0.2em]">{isVideo ? 'Görüntülü Arama' : 'Sesli Arama'}</p>
        <span className="text-white/40 text-[10px] font-bold mt-4 font-mono">{formatTime(callDuration)}</span>
      </div>

      {isVideo && !isVideoOff && (
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80" 
            className="w-full h-full object-cover opacity-60" 
            alt="Video Feed"
          />
        </div>
      )}

      <div className="relative z-10 flex items-center gap-4">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center transition-all",
            isMuted ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"
          )}
        >
          {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
        </button>

        <button 
          onClick={onEnd}
          className="w-16 h-16 rounded-full bg-red-500 text-white flex items-center justify-center shadow-2xl shadow-red-500/40 hover:scale-110 active:scale-95 transition-all"
        >
          <PhoneOff size={28} />
        </button>

        {isVideo ? (
          <button 
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center transition-all",
              isVideoOff ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"
            )}
          >
            {isVideoOff ? <VideoOff size={20} /> : <Video size={20} />}
          </button>
        ) : (
          <button className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-all">
            <Users size={20} />
          </button>
        )}
      </div>

      {/* Small Self View */}
      {isVideo && !isVideoOff && (
        <div className="absolute top-6 right-6 w-24 h-36 bg-bg-card rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
          <img 
            src="https://i.pravatar.cc/150?u=me" 
            className="w-full h-full object-cover" 
            alt="Self View"
          />
        </div>
      )}
    </motion.div>
  );
};


export const MessageWindow: React.FC = () => {
  const { showToast, t, chatList, setChatList } = useAppContext();
  const { activeOverlay, setActiveOverlay } = useUIStore();
  const [activeTab, setActiveTab] = useState<'all' | 'direct' | 'groups'>('all');
  const [selectedChat, setSelectedChat] = useState<any | null>(null);

  const filteredChats = activeTab === 'all' ? chatList : chatList.filter(c => c.type === (activeTab === 'direct' ? 'direct' : 'group'));

  const handleChatClick = (chat: any) => {
    setSelectedChat(chat);
    if (chat.unread > 0) {
      setChatList(prev => prev.map(c => c.id === chat.id ? { ...c, unread: 0 } : c));
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[100] pointer-events-none">
      <AnimatePresence>
        {activeOverlay === 'messaging' && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-80 h-96 bg-bg-card/60 backdrop-blur-3xl border border-border-card shadow-2xl flex flex-col overflow-hidden pointer-events-auto rounded-[2rem]"
          >
            {selectedChat ? (
              <ChatDetail chat={selectedChat} onBack={() => setSelectedChat(null)} />
            ) : (
              <>
                {/* Header */}
                <div className="p-4 border-b border-text-primary/5 flex justify-between items-center bg-text-primary/5">
                  <div>
                    <h3 className="text-xs font-black tracking-tighter flex items-center gap-2">
                      <MessageCircle size={14} className="text-lime-primary" />
                      MESAJLAR
                    </h3>
                  </div>
                  <button 
                    onClick={() => setActiveOverlay('none')}
                    className="w-8 h-8 flex items-center justify-center bg-text-primary/5 hover:bg-text-primary/10 rounded-full transition-all"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Tabs */}
                <div className="flex p-1 bg-text-primary/5 mx-4 mt-4 rounded-xl border border-text-primary/5">
                  {(['all', 'direct', 'groups'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        "flex-1 py-2 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all",
                        activeTab === tab ? "bg-lime-primary text-black" : "text-text-primary/40 hover:text-text-primary"
                      )}
                    >
                      {tab === 'all' ? 'HEPSİ' : tab === 'direct' ? 'KİŞİSEL' : 'GRUPLAR'}
                    </button>
                  ))}
                </div>

                {/* Chat List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-1 no-scrollbar">
                  {filteredChats.map(chat => (
                    <button 
                      key={chat.id}
                      onClick={() => handleChatClick(chat)}
                      className="w-full p-3 hover:bg-text-primary/5 rounded-2xl flex items-center gap-3 transition-all group border border-transparent"
                    >
                      <div className="relative">
                        {chat.type === 'group' ? (
                          <div className="w-10 h-10 rounded-xl bg-lime-primary/10 flex items-center justify-center text-lg border border-lime-primary/20">
                            {chat.avatar}
                          </div>
                        ) : (
                          <Avatar src={chat.avatar} size="md" className="transition-all" />
                        )}
                        {chat.unread > 0 && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-lime-primary text-black text-[9px] font-black rounded-full flex items-center justify-center border-2 border-bg-primary">
                            {chat.unread}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold truncate group-hover:text-lime-primary transition-colors">{chat.name}</span>
                          <span className="text-[9px] text-text-primary/20 font-bold">{chat.time}</span>
                        </div>
                        <div className="text-[10px] text-text-primary/40 truncate w-full italic">"{chat.lastMsg}"</div>
                      </div>
                      {chat.trustScore && (
                        <div className={cn(
                          "shrink-0 w-6 h-6 rounded-full flex items-center justify-center border",
                          chat.trustScore > 80 ? "border-lime-primary/20 text-lime-primary" : "border-red-500/20 text-red-500"
                        )}>
                          <Shield size={12} fill={chat.trustScore > 80 ? "currentColor" : "none"} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ChatDetail: React.FC<{ chat: any; onBack: () => void }> = ({ chat, onBack }) => {
  const { showToast, messages, currentUser, setActiveCourtId, setCourtModalMode, setActiveBookingId, sendMessage, updateMessageAction, createAutomaticMatchGroup, sendChallenge, markMessagesAsRead } = useAppContext();
  const { activeOverlay, setActiveOverlay } = useUIStore();
  const [msg, setMsg] = useState('');
  const [activeCall, setActiveCall] = useState<'voice' | 'video' | null>(null);
  const [showTacticalBoard, setShowTacticalBoard] = useState(false);
  const [audioFilter, setAudioFilter] = useState<Message['audioFilter']>('none');
  const [isRecording, setIsRecording] = useState(false);

  // Filter messages for this chat
  const chatMessages = messages.filter(m => 
    (m.sender === chat.name && m.receiverId === currentUser.id) || 
    (m.sender === currentUser.name && m.receiverId === chat.id) ||
    (chat.type === 'group' && m.receiverId === chat.id)
  ).reverse();

  useEffect(() => {
    markMessagesAsRead(chat.id);
  }, [chat.id, markMessagesAsRead]);

  const handleSendMessage = () => {
    if (!msg.trim()) return;
    sendMessage(msg, currentUser.name, chat.id);
    setMsg('');
  };

  const handleVoiceMessage = () => {
    if (isRecording) {
      sendMessage('Sesli mesaj gönderildi (Filtre: ' + audioFilter + ')', currentUser.name, chat.id, undefined, 'voice', audioFilter);
      setIsRecording(false);
    } else {
      setIsRecording(true);
      showToast('Ses kaydediliyor...');
    }
  };

  return (
    <div className="flex flex-col h-full bg-bg-primary relative overflow-hidden">
      <AnimatePresence>
        {activeCall && (
          <CallScreen 
            chat={chat} 
            isVideo={activeCall === 'video'} 
            onEnd={() => {
              setActiveCall(null);
              showToast('Arama sonlandırıldı');
            }} 
          />
        )}
      </AnimatePresence>

      <div className="p-3 border-b border-text-primary/5 flex items-center gap-3 bg-text-primary/5 backdrop-blur-3xl relative z-10">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center bg-text-primary/5 hover:bg-text-primary/10 rounded-full transition-all">
          <X size={16} className="rotate-90" />
        </button>
        <div className="flex-1 flex items-center gap-2">
          {chat.type === 'group' || chat.type === 'match' ? (
            <div className="w-8 h-8 rounded-lg bg-lime-primary/10 flex items-center justify-center text-sm border border-lime-primary/20">
              {chat.avatar}
            </div>
          ) : (
            <Avatar src={chat.avatar} size="sm" />
          )}
          <div>
            <div className="text-xs font-bold flex items-center gap-1">
              {chat.name}
              {chat.trustScore && (
                <Shield size={10} className={chat.trustScore > 80 ? "text-lime-primary" : "text-red-500"} fill="currentColor" />
              )}
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-lime-primary rounded-full animate-pulse" />
              <span className="text-[9px] text-lime-primary font-bold uppercase tracking-widest">Çevrimiçi</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          <button 
            onClick={() => setActiveCall('voice')}
            className="w-8 h-8 flex items-center justify-center hover:bg-text-primary/5 rounded-full transition-colors text-text-primary/40 hover:text-text-primary"
          >
            <Phone size={14} />
          </button>
          <button 
            onClick={() => setActiveCall('video')}
            className="w-8 h-8 flex items-center justify-center hover:bg-text-primary/5 rounded-full transition-colors text-text-primary/40 hover:text-text-primary"
          >
            <Video size={14} />
          </button>
          <div className="relative group ml-1">
            <button className="w-8 h-8 flex items-center justify-center hover:bg-text-primary/5 rounded-full transition-colors text-text-primary/40 hover:text-text-primary">
              <MoreVertical size={14} />
            </button>
            <div className="absolute right-0 top-full mt-2 hidden group-hover:flex flex-col bg-bg-card border border-border-card rounded-xl p-1 shadow-2xl z-50 min-w-[120px]">
              <button 
                onClick={async () => {
                  await fetch(`http://localhost:3000/api/v1/chats/${chat.id}/archive`, { method: 'PATCH' });
                  showToast('Sohbet arşivlendi');
                  onBack();
                }}
                className="w-full text-left px-3 py-2 text-[10px] font-black uppercase tracking-widest text-text-primary/60 hover:bg-text-primary/10 rounded-lg transition-all"
              >Arşive Taşı</button>
              <button 
                onClick={async () => {
                  if (confirm('Bu sohbeti tamamen silmek istediğinize emin misiniz?')) {
                    await fetch(`http://localhost:3000/api/v1/chats/${chat.id}`, { method: 'DELETE' });
                    showToast('Sohbet silindi');
                    onBack();
                  }
                }}
                className="w-full text-left px-3 py-2 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/10 rounded-lg transition-all mt-1"
              >Sohbeti Sil</button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar bg-gradient-to-b from-transparent to-text-primary/5 relative z-0">
        <AnimatePresence>
          {showTacticalBoard && (
            <TacticBoard 
              onClose={() => setShowTacticalBoard(false)} 
              onShare={(imageData) => {
                sendMessage('Taktik Tahtası paylaşıldı', currentUser.name, chat.id, {
                  type: 'tactical-board',
                  imageData
                });
                showToast('Taktik paylaşıldı!');
              }}
            />
          )}
        </AnimatePresence>

        <div className="flex flex-col items-center py-2">
          <Badge variant="outline" className="text-[9px] uppercase tracking-[0.2em] font-black border-text-primary/10 bg-text-primary/5">
            {chat.type === 'match' ? 'MAÇ GRUBU' : 'MESAJLAR'}
          </Badge>
          {chat.trustScore && chat.trustScore < 50 && (
            <div className="mt-2 p-2 bg-red-500/10 border border-red-500/20 rounded-lg text-[8px] text-red-500 font-bold text-center">
              ⚠️ DİKKAT: Bu kullanıcı son maçlarına katılmadı.
            </div>
          )}
        </div>
        
        {chatMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-text-primary/20 space-y-2 opacity-50">
            <MessageCircle size={32} />
            <span className="text-[10px] font-black uppercase tracking-widest">Henüz mesaj yok</span>
          </div>
        ) : (
          chatMessages.map((m, i) => {
            const isMe = m.sender === currentUser.name;
            const showAvatar = chat.type === 'group' && !isMe;
            
            return (
              <div key={m.id} className={cn("flex gap-2", isMe ? "justify-end" : "justify-start")}>
                {showAvatar && (
                  <Avatar 
                    src={`https://i.pravatar.cc/150?u=${m.sender}`} 
                    size="xs" 
                    className="mt-auto mb-1" 
                  />
                )}
                <div className={cn(
                  "p-3 rounded-2xl max-w-[80%] text-xs shadow-sm flex flex-col gap-1 relative overflow-hidden",
                  isMe ? "bg-lime-primary text-black rounded-tr-none font-bold" : "bg-text-primary/5 backdrop-blur-xl border border-text-primary/10 rounded-tl-none leading-relaxed",
                  m.type === 'scout' && "border-lime-primary/40 bg-lime-primary/5 text-white"
                )}>
                  {m.type === 'scout' && (
                    <div className="absolute top-0 right-0 p-1 opacity-20">
                      <Brain size={24} className="text-lime-primary" />
                    </div>
                  )}

                  {showAvatar && (
                    <span className="text-[8px] font-black uppercase tracking-widest text-lime-primary mb-1">{m.sender}</span>
                  )}
                  
                  {m.type === 'voice' && (
                    <div className="flex items-center gap-2 py-1">
                      <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center">
                        <Volume2 size={14} />
                      </div>
                      <div className="flex-1 h-1 bg-black/10 rounded-full overflow-hidden">
                        <motion.div 
                          animate={{ width: ['0%', '100%'] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="h-full bg-black/40" 
                        />
                      </div>
                      {m.audioFilter !== 'none' && (
                        <Badge className="text-[7px] bg-black/20 text-black border-none">{m.audioFilter.toUpperCase()}</Badge>
                      )}
                    </div>
                  )}

                  {m.action?.type === 'tactical-board' && (m.action as any).imageData && (
                    <div className="mt-2 rounded-xl overflow-hidden border border-black/10 bg-black/5">
                      <img 
                        src={(m.action as any).imageData} 
                        alt="Tactical Board" 
                        className="w-full h-auto cursor-pointer hover:scale-105 transition-transform"
                        onClick={() => showToast('Görsel büyütüldü (Demo)')}
                      />
                      <div className="p-2 flex items-center gap-2 bg-black/10">
                        <Layout size={10} className="text-lime-primary" />
                        <span className="text-[8px] font-black uppercase tracking-widest">Oyun Planı</span>
                      </div>
                    </div>
                  )}

                  <span>{m.text}</span>

                  {m.action?.type === 'challenge' && (
                    <div className="mt-2 p-3 bg-black/10 rounded-xl border border-black/5 space-y-2">
                      <div className="flex items-center gap-2">
                        <Zap size={14} className="text-yellow-500" />
                        <span className="text-[10px] font-black uppercase tracking-widest">MEYDAN OKUMA</span>
                      </div>
                      <div className="text-[9px] opacity-60">Tür: {(m.action as any).challengeType === '1v1' ? '1v1 Maç' : 'Yetenek Yarışması'}</div>
                      {(m.action as any).status === 'pending' && !isMe && (
                        <div className="flex gap-1">
                          <Button 
                            className="flex-1 h-7 text-[8px] bg-white text-black font-black"
                            onClick={() => updateMessageAction(m.id, { ...m.action as any, status: 'accepted' })}
                          >KABUL ET</Button>
                          <Button 
                            variant="ghost" 
                            className="flex-1 h-7 text-[8px] text-black font-black"
                            onClick={() => updateMessageAction(m.id, { ...m.action as any, status: 'declined' })}
                          >REDDET</Button>
                        </div>
                      )}
                      {(m.action as any).status !== 'pending' && (
                        <Badge className={cn("text-[8px] w-full justify-center", (m.action as any).status === 'accepted' ? "bg-green-500" : "bg-red-500")}>
                          {(m.action as any).status === 'accepted' ? 'KABUL EDİLDİ' : 'REDDEDİLDİ'}
                        </Badge>
                      )}
                    </div>
                  )}

                  {m.action?.type === 'match-invite' && (
                    <div className="mt-2 p-3 bg-black/10 rounded-xl border border-black/5 space-y-2">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-lime-primary" />
                        <span className="text-[10px] font-black uppercase tracking-widest">MAÇ DAVETİ</span>
                      </div>
                      <div className="text-[9px] opacity-60">Saat: {(m.action as any).time}</div>
                      <Button 
                        className="w-full h-7 text-[8px] bg-white text-black font-black"
                        onClick={() => {
                          setActiveCourtId((m.action as any).courtId || null);
                          setCourtModalMode('booking');
                          setActiveOverlay('none');
                        }}
                      >KATIL</Button>
                    </div>
                  )}

                  {m.action?.type === 'poll' && (
                    <div className="mt-2 p-3 bg-black/10 rounded-xl border border-black/5 space-y-2">
                      <div className="flex items-center gap-2">
                        <Trophy size={14} className="text-yellow-500" />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          {(m.action as any).pollType === 'mvp' ? 'MVP OYLAMASI' : 'FAIR-PLAY OYLAMASI'}
                        </span>
                      </div>
                      <div className="space-y-1">
                        {(m.action as any).options.map((opt: any) => (
                          <button 
                            key={opt.userId}
                            className="w-full p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left flex justify-between items-center group transition-all"
                            onClick={() => {
                              const newOptions = (m.action as any).options.map((o: any) => o.userId === opt.userId ? { ...o, votes: o.votes + 1 } : o);
                              updateMessageAction(m.id, { ...m.action as any, options: newOptions });
                            }}
                          >
                            <span className="text-[9px] font-bold">{opt.name}</span>
                            <span className="text-[8px] opacity-40">{opt.votes} Oy</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {m.action?.type === 'change-position' && (
                    <Button 
                      className="w-full bg-white text-black hover:bg-white/90 text-[9px] h-8 font-black tracking-widest mt-1"
                      onClick={() => {
                        setActiveCourtId((m.action as any).courtId);
                        setActiveBookingId((m.action as any).bookingId);
                        setCourtModalMode('booking');
                        setActiveOverlay('none');
                      }}
                    >
                      POZİSYONU DEĞİŞTİR
                    </Button>
                  )}
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className={cn("text-[8px] opacity-40", isMe ? "text-black" : "text-text-primary")}>
                      {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {isMe && (
                      <div className="text-black/40">
                        {m.isRead ? <CheckCheck size={10} /> : <Check size={10} />}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="p-3 border-t border-text-primary/5 bg-text-primary/5 backdrop-blur-3xl">
        {!isUserManagement(currentUser) && (
          <div className="flex gap-2 mb-2 overflow-x-auto no-scrollbar pb-1">
            <button 
              onClick={() => setShowTacticalBoard(true)}
              className="shrink-0 px-3 py-1.5 bg-text-primary/5 hover:bg-text-primary/10 rounded-lg text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all"
            >
              <Layout size={12} /> Taktik
            </button>
            <button 
              onClick={() => sendChallenge(chat.id, '1v1')}
              className="shrink-0 px-3 py-1.5 bg-text-primary/5 hover:bg-text-primary/10 rounded-lg text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all"
            >
              <Zap size={12} /> Challenge
            </button>
            <button 
              onClick={() => sendMessage('Maç Daveti: Bugün saat 20:00, Arena 1', currentUser.name, chat.id, { type: 'match-invite', matchId: 'm1', courtId: 'c1', time: '20:00' })}
              className="shrink-0 px-3 py-1.5 bg-text-primary/5 hover:bg-text-primary/10 rounded-lg text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all"
            >
              <MapPin size={12} /> Davet
            </button>
            <button 
              onClick={() => sendMessage('MVP Oylaması Başladı!', 'Sistem', chat.id, { 
                type: 'poll', 
                pollType: 'mvp', 
                status: 'active',
                options: [
                  { userId: '1', name: 'Yusuf', votes: 0 },
                  { userId: '2', name: 'Ali', votes: 0 },
                  { userId: '3', name: 'Sude', votes: 0 }
                ] 
              })}
              className="shrink-0 px-3 py-1.5 bg-text-primary/5 hover:bg-text-primary/10 rounded-lg text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all"
            >
              <Trophy size={12} /> MVP
            </button>
          </div>
        )}

        <div className="flex items-center gap-2 bg-text-primary/5 border border-text-primary/10 rounded-xl p-1 pl-4 focus-within:border-lime-primary/50 transition-all">
          <input 
            value={msg}
            onChange={e => setMsg(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-xs py-1 placeholder:text-text-primary/20" 
            placeholder="Mesajınızı yazın veya @scout..." 
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
          />
          <div className="flex items-center gap-0.5">
            <div className="relative group">
              <button 
                onClick={handleVoiceMessage}
                className={cn(
                  "w-8 h-8 flex items-center justify-center transition-all rounded-full",
                  isRecording ? "bg-red-500 text-white animate-pulse" : "text-text-primary/20 hover:text-text-primary"
                )}
              >
                <Mic size={16} />
              </button>
              {/* Audio Filter Selector */}
              <div className="absolute bottom-full right-0 mb-2 hidden group-hover:flex flex-col bg-bg-card border border-border-card rounded-xl p-1 shadow-2xl z-20">
                {(['none', 'stadium', 'fans', 'referee'] as const).map(f => (
                  <button 
                    key={f}
                    onClick={() => setAudioFilter(f)}
                    className={cn(
                      "px-3 py-1.5 text-[8px] font-black uppercase tracking-widest rounded-lg transition-all text-left",
                      audioFilter === f ? "bg-lime-primary text-black" : "hover:bg-white/5 text-white/40"
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <button className="w-8 h-8 flex items-center justify-center text-text-primary/20 hover:text-text-primary transition-colors">
              <ImageIcon size={16} />
            </button>
            <Button 
              size="icon" 
              className="w-8 h-8 rounded-full shrink-0 bg-lime-primary text-black hover:scale-105 active:scale-95 transition-all shadow-lg shadow-lime-primary/20"
              disabled={!msg.trim() && !isRecording}
              onClick={handleSendMessage}
            >
              <Send size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

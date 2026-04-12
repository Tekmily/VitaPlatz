import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Send, Users, User, Search, MoreVertical, Phone, Video, Image as ImageIcon, Smile, Mic, MicOff, VideoOff, PhoneOff, Maximize2, Minimize2, Check, CheckCheck } from 'lucide-react';
import { Button, Avatar, Badge } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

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
  const { isMessageWindowOpen, setIsMessageWindowOpen, showToast, t, chatList, setChatList } = useAppContext();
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
        {isMessageWindowOpen && (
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
                    onClick={() => setIsMessageWindowOpen(false)}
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
  const { showToast, messages, currentUser, setActiveCourtId, setCourtModalMode, setActiveBookingId, setIsMessageWindowOpen } = useAppContext();
  const [msg, setMsg] = useState('');
  const [activeCall, setActiveCall] = useState<'voice' | 'video' | null>(null);

  // Filter messages for this chat
  const chatMessages = messages.filter(m => 
    (m.sender === chat.name && m.receiverId === currentUser.id) || 
    (m.sender === currentUser.name && m.receiverId === chat.id) ||
    (chat.type === 'group' && m.receiverId === chat.id)
  ).reverse();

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
          {chat.type === 'group' ? (
            <div className="w-8 h-8 rounded-lg bg-lime-primary/10 flex items-center justify-center text-sm border border-lime-primary/20">
              {chat.avatar}
            </div>
          ) : (
            <Avatar src={chat.avatar} size="sm" />
          )}
          <div>
            <div className="text-xs font-bold">{chat.name}</div>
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
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar bg-gradient-to-b from-transparent to-text-primary/5 relative z-0">
        <div className="flex flex-col items-center py-2">
          <Badge variant="outline" className="text-[9px] uppercase tracking-[0.2em] font-black border-text-primary/10 bg-text-primary/5">MESAJLAR</Badge>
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
                  "p-3 rounded-2xl max-w-[80%] text-xs shadow-sm flex flex-col gap-1",
                  isMe ? "bg-lime-primary text-black rounded-tr-none font-bold" : "bg-text-primary/5 backdrop-blur-xl border border-text-primary/10 rounded-tl-none leading-relaxed"
                )}>
                  {showAvatar && (
                    <span className="text-[8px] font-black uppercase tracking-widest text-lime-primary mb-1">{m.sender}</span>
                  )}
                  <span>{m.text}</span>
                  {m.action?.type === 'change-position' && (
                    <Button 
                      className="w-full bg-white text-black hover:bg-white/90 text-[9px] h-8 font-black tracking-widest mt-1"
                      onClick={() => {
                        setActiveCourtId(m.action.courtId);
                        setActiveBookingId(m.action.bookingId);
                        setCourtModalMode('booking');
                        setIsMessageWindowOpen(false);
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
        <div className="flex items-center gap-2 bg-text-primary/5 border border-text-primary/10 rounded-xl p-1 pl-4 focus-within:border-lime-primary/50 transition-all">
          <input 
            value={msg}
            onChange={e => setMsg(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-xs py-1 placeholder:text-text-primary/20" 
            placeholder="Mesajınızı yazın..." 
            onKeyPress={(e) => {
              if (e.key === 'Enter' && msg.trim()) {
                showToast('Mesaj gönderildi');
                setMsg('');
              }
            }}
          />
          <div className="flex items-center gap-0.5">
            <button className="w-8 h-8 flex items-center justify-center text-text-primary/20 hover:text-text-primary transition-colors">
              <Smile size={16} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center text-text-primary/20 hover:text-text-primary transition-colors">
              <ImageIcon size={16} />
            </button>
            <Button 
              size="icon" 
              className="w-8 h-8 rounded-full shrink-0 bg-lime-primary text-black hover:scale-105 active:scale-95 transition-all shadow-lg shadow-lime-primary/20"
              disabled={!msg.trim()}
              onClick={() => {
                showToast('Mesaj gönderildi');
                setMsg('');
              }}
            >
              <Send size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

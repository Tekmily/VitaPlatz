import React, { useState } from 'react';
import { MessageCircle, X, Send, Users, User, Search, MoreVertical } from 'lucide-react';
import { Button, Avatar, Badge } from './UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

export const MessageWindow: React.FC = () => {
  const { isMessageWindowOpen, setIsMessageWindowOpen, showToast, t } = useAppContext();
  const [activeTab, setActiveTab] = useState<'all' | 'direct' | 'groups'>('all');
  const [selectedChat, setSelectedChat] = useState<any | null>(null);

  const chats = [
    { id: 1, name: 'Futbol Grubu', type: 'group', lastMsg: 'Ali: Maç ne zaman?', time: '2m', unread: 3, avatar: '⚽' },
    { id: 2, name: 'Ali Öztürk', type: 'direct', lastMsg: 'Tamamdır, görüşürüz.', time: '15m', unread: 0, avatar: 'https://i.pravatar.cc/150?u=ali' },
    { id: 3, name: 'Tenis Kulübü', type: 'group', lastMsg: 'Hoca: Yarın ders var.', time: '1h', unread: 1, avatar: '🎾' },
    { id: 4, name: 'Sude Kaya', type: 'direct', lastMsg: 'Saha kiralandı mı?', time: '2h', unread: 0, avatar: 'https://i.pravatar.cc/150?u=sude' },
  ];

  const filteredChats = activeTab === 'all' ? chats : chats.filter(c => c.type === (activeTab === 'direct' ? 'direct' : 'group'));

  if (!isMessageWindowOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col items-end gap-4 pointer-events-none">
      <AnimatePresence>
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="w-80 sm:w-96 h-[500px] bg-bg-primary border border-text-primary/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden pointer-events-auto"
        >
          {selectedChat ? (
            <ChatDetail chat={selectedChat} onBack={() => setSelectedChat(null)} />
          ) : (
            <>
              {/* Header */}
              <div className="p-4 border-b border-text-primary/10 flex justify-between items-center bg-text-primary/5 backdrop-blur-md">
                <h3 className="font-bold flex items-center gap-2">
                  <MessageCircle size={18} className="text-lime-primary" />
                  {t('messages')}
                </h3>
                <button 
                  onClick={() => setIsMessageWindowOpen(false)}
                  className="w-8 h-8 flex items-center justify-center hover:bg-text-primary/10 rounded-full transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex p-1 bg-text-primary/5 mx-4 mt-4 rounded-xl">
                {(['all', 'direct', 'groups'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all",
                      activeTab === tab ? "bg-lime-primary text-black" : "text-text-primary/40 hover:text-text-primary"
                    )}
                  >
                    {tab === 'all' ? t('all') : tab === 'direct' ? t('direct') : t('groups')}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="px-4 mt-4">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-primary/20" />
                  <input 
                    className="w-full bg-text-primary/5 border border-text-primary/5 rounded-xl py-2 pl-9 pr-4 text-xs outline-none focus:border-lime-primary/50 transition-colors"
                    placeholder={t('search_messages')}
                  />
                </div>
              </div>

              {/* Chat List */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1 no-scrollbar">
                {filteredChats.map(chat => (
                  <button 
                    key={chat.id}
                    onClick={() => setSelectedChat(chat)}
                    className="w-full p-3 hover:bg-text-primary/5 rounded-2xl flex items-center gap-3 transition-colors group"
                  >
                    <div className="relative">
                      {chat.type === 'group' ? (
                        <div className="w-12 h-12 rounded-2xl bg-lime-primary/10 flex items-center justify-center text-xl">
                          {chat.avatar}
                        </div>
                      ) : (
                        <Avatar src={chat.avatar} size="md" />
                      )}
                      {chat.unread > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-lime-primary text-black text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-bg-primary">
                          {chat.unread}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex justify-between items-center mb-0.5">
                        <span className="text-sm font-bold group-hover:text-lime-primary transition-colors">{chat.name}</span>
                        <span className="text-[10px] text-text-primary/20">{chat.time}</span>
                      </div>
                      <div className="text-xs text-text-primary/40 truncate w-48">{chat.lastMsg}</div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const ChatDetail: React.FC<{ chat: any; onBack: () => void }> = ({ chat, onBack }) => {
  const { showToast, t } = useAppContext();
  const [msg, setMsg] = useState('');

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-text-primary/10 flex items-center gap-3 bg-text-primary/5">
        <button onClick={onBack} className="p-1 hover:bg-text-primary/10 rounded-full transition-colors">
          <X size={18} className="rotate-90" />
        </button>
        <div className="flex-1 flex items-center gap-3">
          {chat.type === 'group' ? (
            <div className="w-10 h-10 rounded-xl bg-lime-primary/10 flex items-center justify-center text-lg">
              {chat.avatar}
            </div>
          ) : (
            <Avatar src={chat.avatar} size="sm" />
          )}
          <div>
            <div className="text-sm font-bold">{chat.name}</div>
            <div className="text-[10px] text-lime-primary">Online</div>
          </div>
        </div>
        <button className="p-2 hover:bg-text-primary/10 rounded-full transition-colors text-text-primary/40">
          <MoreVertical size={18} />
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar">
        <div className="flex flex-col items-center py-8 opacity-20">
          <Badge variant="outline">Today</Badge>
        </div>
        <div className="flex justify-start">
          <div className="bg-text-primary/5 p-3 rounded-2xl rounded-tl-none max-w-[80%] text-sm">
            {chat.lastMsg}
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-lime-primary text-black p-3 rounded-2xl rounded-tr-none max-w-[80%] text-sm font-medium">
            Harika, orada görüşürüz!
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-text-primary/10 bg-text-primary/5">
        <div className="flex gap-2">
          <input 
            value={msg}
            onChange={e => setMsg(e.target.value)}
            className="flex-1 bg-text-primary/5 border border-text-primary/5 rounded-2xl px-4 py-2 text-sm outline-none focus:border-lime-primary/50 transition-colors" 
            placeholder={t('write_message')} 
          />
          <Button 
            size="icon" 
            className="rounded-xl shrink-0"
            disabled={!msg.trim()}
            onClick={() => {
              showToast(t('message_sent'));
              setMsg('');
            }}
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
};

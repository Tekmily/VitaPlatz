import React, { useState, useEffect } from 'react';
import { useUIStore } from '@/store/useUIStore';
import { useAuth } from '@/context/AuthContext';
import { Send, X } from 'lucide-react';
import axios from 'axios';

export const ClubChatOverlay = ({ clubId }: { clubId: string }) => {
  const { setActiveOverlay } = useUIStore();
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    fetchMessages();
  }, [clubId]);

  const fetchMessages = async () => {
    try {
      const res = await axios.get(`/api/v1/clubs/${clubId}/messages`);
      setMessages(res.data);
    } catch (e) {
      console.error('Mesajlar yüklenemedi', e);
    }
  };

  const sendMessage = async () => {
    if (!text.trim() || !currentUser) return;
    try {
      await axios.post(`/api/v1/clubs/${clubId}/messages`, {
        userId: currentUser.id,
        content: text
      });
      setText('');
      fetchMessages();
    } catch (e) {
      console.error('Mesaj gönderilemedi', e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg h-[600px] flex flex-col p-4 shadow-xl">
        <div className="flex justify-between items-center mb-4 text-stone-900">
          <h2 className="text-lg font-bold uppercase tracking-tighter">Kulüp Sohbeti</h2>
          <button onClick={() => setActiveOverlay('none')} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 mb-4 px-1">
          {messages.map(m => (
            <div key={m.id} className={`max-w-[80%] p-3 rounded-2xl ${m.user_id === currentUser?.id ? 'bg-lime-500 text-black ml-auto rounded-tr-none' : 'bg-stone-100 text-stone-900 rounded-tl-none'}`}>
              <p className="font-bold text-[10px] uppercase opacity-70 mb-1">{m.user_id}</p>
              <p className="text-sm">{m.text || m.content}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={text} onChange={(e) => setText(e.target.value)} className="flex-1 border rounded-xl p-2" placeholder="Mesaj yaz..." />
          <button onClick={sendMessage} className="bg-lime-500 p-2 rounded-xl text-black"><Send size={20} /></button>
        </div>
      </div>
    </div>
  );
};

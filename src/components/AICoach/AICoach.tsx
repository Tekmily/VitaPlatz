import React, { useState } from 'react';
import { Card, Button, Input } from '../ui/UI';
import { Bot, Sparkles, Send, Zap } from 'lucide-react';
import { useAuth, useAppContext } from '@/context/AppContext';
import { DataRepository } from '@/services/api/repository';

export const AICoach: React.FC = () => {
  const { currentUser } = useAuth();
  const { showToast } = useAppContext();
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    {
      role: 'assistant',
      content: `Merhaba ${currentUser?.name || 'Sporcu'}! Ben Gemini destekli Yapay Zekâ Antrenörün. İstatistiklerini analiz ettim: Bu ay şutlarda zayıfsın, şut antrenmanlarına ağırlık vermelisin. Sana nasıl yardımcı olabilirim?`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setLoading(true);
    
    // Simulate Gemini API call for AI Coach
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Bunu not aldım. Şut yüzdeni artırmak için her gün 50 serbest atış ve 50 üçlük pratiği yapmanı öneriyorum. Başka bir hedefin var mı?' 
      }]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-[var(--accent-color)]/20 flex items-center justify-center">
          <Bot size={24} className="text-[var(--accent-color)]" />
        </div>
        <div>
          <h1 className="text-2xl font-black flex items-center gap-2">
            AI Antrenör <Sparkles size={18} className="text-yellow-500" />
          </h1>
          <p className="text-sm text-text-primary/60">Powered by Gemini - Sana özel antrenman tavsiyeleri</p>
        </div>
      </div>

      <Card className="flex-1 overflow-hidden flex flex-col bg-bg-secondary border-text-primary/10">
        <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-bg-primary' : 'bg-[var(--accent-color)]/20 text-[var(--accent-color)]'}`}>
                {msg.role === 'user' ? <Zap size={14} /> : <Bot size={14} />}
              </div>
              <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${msg.role === 'user' ? 'bg-bg-primary text-text-primary rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[var(--accent-color)]/20 flex items-center justify-center shrink-0">
                <Bot size={14} className="text-[var(--accent-color)]" />
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-text-primary/50 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-text-primary/50 rounded-full animate-bounce [animation-delay:-.3s]" />
                <span className="w-1.5 h-1.5 bg-text-primary/50 rounded-full animate-bounce [animation-delay:-.5s]" />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-bg-primary/5 border-t border-text-primary/10 flex gap-2">
          <Input 
            placeholder="Bir soru sor..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={loading}
            className="w-full bg-bg-primary border-none"
          />
          <Button 
            className="shrink-0 aspect-square p-0" 
            style={{ backgroundColor: 'var(--accent-color)', color: '#000' }}
            onClick={handleSend}
            disabled={loading || !input.trim()}
          >
            <Send size={18} />
          </Button>
        </div>
      </Card>
    </div>
  );
};

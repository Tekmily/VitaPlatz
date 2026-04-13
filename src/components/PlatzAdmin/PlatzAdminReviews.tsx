import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, User, Calendar, Filter, Download, X, Search, CheckCircle2, AlertCircle, TrendingUp, Smile } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Button, Badge, Avatar } from '../ui/UI';

export const PlatzAdminReviews: React.FC = () => {
  const { showToast, accentColor } = useAppContext();
  const [filter, setFilter] = React.useState('all');

  const reviews = [
    { id: 'rev1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, rating: 5, comment: 'Saha kalitesi mükemmel, ışıklandırma çok iyi.', date: '2024-03-20', status: 'published' },
    { id: 'rev2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, rating: 4, comment: 'Rezervasyon sistemi çok hızlı çalışıyor.', date: '2024-03-19', status: 'published' },
    { id: 'rev3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, rating: 2, comment: 'Kort 3 zemininde bazı deformasyonlar var.', date: '2024-03-18', status: 'flagged' },
  ];

  return (
    <div className="h-full w-full flex flex-col">
      <div className="p-6 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${accentColor}33` }}>
            <Smile size={20} style={{ color: accentColor }} />
          </div>
          <div>
            <h2 className="text-xl font-bold">Memnuniyet Raporları</h2>
            <p className="text-xs text-text-primary/40 uppercase tracking-widest font-bold">Kullanıcı Geri Bildirimleri</p>
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 overflow-y-auto no-scrollbar max-w-7xl mx-auto w-full">
        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 xl:grid-cols-4 gap-4 mb-8">
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
            <div className="text-2xl font-black" style={{ color: accentColor }}>4.8</div>
            <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Genel Puan</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
            <div className="text-2xl font-black">1,245</div>
            <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Toplam Yorum</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
            <div className="text-2xl font-black text-blue-400">92%</div>
            <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Yanıt Oranı</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
            <div className="text-2xl font-black" style={{ color: accentColor }}>82</div>
            <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">NPS Skoru</div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold flex items-center gap-2 text-lg">
              <MessageSquare style={{ color: accentColor }} size={18} /> 
              Son Değerlendirmeler
            </h3>
            <div className="flex gap-2">
              {['all', 'published', 'flagged'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold border transition-all uppercase tracking-widest",
                    filter === f ? "text-black" : "bg-text-primary/5 border-text-primary/10 text-text-primary/40 hover:bg-text-primary/10"
                  )}
                  style={filter === f ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                >
                  {f === 'all' ? 'Tümü' : f === 'published' ? 'Yayında' : 'Raporlanan'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {reviews.filter(r => filter === 'all' || r.status === filter).map(rev => (
              <div key={rev.id} className="central-card !p-5 bg-text-primary/5 border-text-primary/5 hover:bg-text-primary/10 transition-all group rounded-3xl flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar src={rev.user.avatar} size="md" />
                    <div>
                      <div className="font-bold text-sm">{rev.user.name}</div>
                      <div className="text-[10px] text-text-primary/40 uppercase font-bold tracking-widest flex items-center gap-1">
                        <Calendar size={10} /> {rev.date}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill={i < rev.rating ? accentColor : 'none'} style={{ color: i < rev.rating ? accentColor : 'var(--text-primary-10)' }} className={cn(i < rev.rating ? '' : 'text-text-primary/10')} />
                    ))}
                  </div>
                </div>

                <div className="flex-1 mb-6">
                  <div className="text-sm text-text-primary/80 leading-relaxed italic text-justify">
                    "{rev.comment}"
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-text-primary/5 mt-auto">
                  <Button variant="primary" size="sm" className="flex-1 gap-2 h-9 text-xs" onClick={() => showToast('Yanıt gönderildi')}>
                    <MessageSquare size={14} /> Yanıtla
                  </Button>
                  {rev.status === 'flagged' && (
                    <Button variant="outline" size="sm" className="flex-1 gap-2 h-9 text-xs text-red-500 border-red-500/20" onClick={() => showToast('İnceleme kaldırıldı')}>
                      <AlertCircle size={14} /> Kaldır
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="central-card !p-6 bg-text-primary/5 border-text-primary/5 rounded-3xl">
              <h3 className="font-bold mb-6 flex items-center gap-2 text-lg">
                <TrendingUp style={{ color: accentColor }} size={18} /> 
                Puan Dağılımı
              </h3>
              <div className="space-y-4">
                {[5, 4, 3, 2, 1].map(star => (
                  <div key={star} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-8">
                      <span className="text-xs font-bold">{star}</span>
                      <Star size={10} fill={accentColor} style={{ color: accentColor }} />
                    </div>
                    <div className="flex-1 h-1.5 bg-text-primary/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full" 
                        style={{ width: `${star === 5 ? 85 : star === 4 ? 12 : 1}%`, backgroundColor: accentColor }} 
                      />
                    </div>
                    <span className="text-[10px] text-text-primary/40 w-8 text-right">
                      {star === 5 ? '850' : star === 4 ? '120' : '5'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="central-card !p-6 bg-text-primary/5 border-text-primary/5 rounded-3xl text-center">
              <div className="text-xs text-text-primary/40 mb-2 uppercase font-bold tracking-widest">Müşteri Memnuniyeti</div>
              <div className="text-4xl font-black" style={{ color: accentColor }}>%96</div>
              <div className="text-[10px] mt-1 font-bold uppercase tracking-widest" style={{ color: accentColor }}>Mükemmel Seviye</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

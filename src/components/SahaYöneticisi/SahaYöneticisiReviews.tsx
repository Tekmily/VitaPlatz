import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, User, Calendar, Filter, Download, X, Search, CheckCircle2, AlertCircle, TrendingUp, Smile } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Button, Badge, Avatar } from '../ui/UI';

export const SahaYöneticisiReviews: React.FC = () => {
  const { setActiveOverlay, showToast } = useAppContext();
  const [filter, setFilter] = React.useState('all');

  const reviews = [
    { id: 'rev1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, rating: 5, comment: 'Saha kalitesi mükemmel, ışıklandırma çok iyi.', date: '2024-03-20', status: 'published' },
    { id: 'rev2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, rating: 4, comment: 'Rezervasyon sistemi çok hızlı çalışıyor.', date: '2024-03-19', status: 'published' },
    { id: 'rev3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, rating: 2, comment: 'Kort 3 zemininde bazı deformasyonlar var.', date: '2024-03-18', status: 'flagged' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-modal border border-white/10 rounded-[2.5rem] w-full max-w-4xl overflow-hidden flex flex-col max-h-[85vh] shadow-2xl"
      >
        <div className="p-6 border-b border-text-primary/5 flex items-center justify-between bg-text-primary/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-lime-primary/20 rounded-xl flex items-center justify-center">
              <Smile size={20} className="text-lime-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Memnuniyet Raporları</h2>
              <p className="text-xs text-text-primary/40 uppercase tracking-widest font-bold">Kullanıcı Geri Bildirimleri</p>
            </div>
          </div>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-10 h-10 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto no-scrollbar">
          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
              <div className="text-2xl font-black text-lime-primary">4.8</div>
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
              <div className="text-2xl font-black text-lime-primary">82</div>
              <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">NPS Skoru</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold flex items-center gap-2 text-lg">
                  <MessageSquare className="text-lime-primary" size={18} /> 
                  Son Değerlendirmeler
                </h3>
                <div className="flex gap-2">
                  {['all', 'published', 'flagged'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold border transition-all uppercase tracking-widest",
                        filter === f ? "bg-lime-primary border-lime-primary text-black" : "bg-text-primary/5 border-text-primary/10 text-text-primary/40 hover:bg-text-primary/10"
                      )}
                    >
                      {f === 'all' ? 'Tümü' : f === 'published' ? 'Yayında' : 'Raporlanan'}
                    </button>
                  ))}
                </div>
              </div>

              {reviews.filter(r => filter === 'all' || r.status === filter).map(rev => (
                <div key={rev.id} className="central-card !p-5 bg-text-primary/5 border-text-primary/5 hover:bg-text-primary/10 transition-all group rounded-3xl">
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
                        <Star key={i} size={12} fill={i < rev.rating ? '#D4FF00' : 'none'} className={i < rev.rating ? 'text-lime-primary' : 'text-text-primary/10'} />
                      ))}
                    </div>
                  </div>

                  <div className="text-sm text-text-primary/80 leading-relaxed mb-6 italic">
                    "{rev.comment}"
                  </div>

                  <div className="flex gap-2">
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
                  <TrendingUp className="text-lime-primary" size={18} /> 
                  Puan Dağılımı
                </h3>
                <div className="space-y-4">
                  {[5, 4, 3, 2, 1].map(star => (
                    <div key={star} className="flex items-center gap-3">
                      <div className="flex items-center gap-1 w-8">
                        <span className="text-xs font-bold">{star}</span>
                        <Star size={10} fill="#D4FF00" className="text-lime-primary" />
                      </div>
                      <div className="flex-1 h-1.5 bg-text-primary/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-lime-primary rounded-full" 
                          style={{ width: `${star === 5 ? 85 : star === 4 ? 12 : 1}%` }} 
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
                <div className="text-4xl font-black text-lime-primary">%96</div>
                <div className="text-[10px] text-lime-primary mt-1 font-bold uppercase tracking-widest">Mükemmel Seviye</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-text-primary/5 bg-text-primary/5 flex gap-3">
          <Button variant="outline" className="flex-1 gap-2" onClick={() => showToast('Rapor indiriliyor...')}>
            <Download size={18} /> Excel İndir
          </Button>
          <Button className="flex-1" onClick={() => setActiveOverlay('none')}>Kapat</Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

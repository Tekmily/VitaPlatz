import React from 'react';
import { Smile, Star, MessageSquare, TrendingUp, Users, CheckCircle2, XCircle, AlertCircle, Search, Filter, Plus, Play } from 'lucide-react';
import { Card, Button, Badge, Avatar } from '../UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';

export const AdminReviews: React.FC = () => {
  const { setActiveTab, showToast } = useAppContext();

  const reviews = [
    { id: 'rev1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, rating: 5, comment: 'Saha kalitesi mükemmel, ışıklandırma çok iyi.', date: '2024-03-20', status: 'published' },
    { id: 'rev2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, rating: 4, comment: 'Rezervasyon sistemi çok hızlı çalışıyor.', date: '2024-03-19', status: 'published' },
    { id: 'rev3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, rating: 2, comment: 'Kort 3 zemininde bazı deformasyonlar var.', date: '2024-03-18', status: 'flagged' },
  ];

  return (
    <div className="h-full w-full flex flex-col">
      <div className="p-6 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveTab(0)} className="p-2 hover:bg-text-primary/10 rounded-full transition-colors">
            <XCircle size={24} />
          </button>
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Smile className="text-lime-primary" />
              Memnuniyet Raporu
            </h2>
            <p className="text-xs text-text-primary/40">Kullanıcı geri bildirimlerini ve değerlendirmelerini inceleyin</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter size={16} /> Filtrele
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Genel Puan</div>
            <div className="text-3xl font-display text-lime-primary">4.8</div>
          </Card>
          <Card className="p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Toplam Değerlendirme</div>
            <div className="text-3xl font-display text-cyan-400">1,245</div>
          </Card>
          <Card className="p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Yanıt Oranı</div>
            <div className="text-3xl font-display text-yellow-500">%92</div>
          </Card>
          <Card className="p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Memnuniyet Skoru</div>
            <div className="text-3xl font-display text-lime-primary">%96</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-bold flex items-center gap-2 text-lg">
              <MessageSquare className="text-lime-primary" /> 
              Son Değerlendirmeler
            </h3>
            {reviews.map(rev => (
              <Card key={rev.id} className="p-6 bg-text-primary/5 border-text-primary/10 hover:bg-text-primary/10 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar src={rev.user.avatar} size="md" />
                    <div>
                      <div className="font-bold">{rev.user.name}</div>
                      <div className="text-[10px] text-text-primary/40 uppercase font-bold tracking-widest">{rev.date}</div>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < rev.rating ? '#D4FF00' : 'none'} className={i < rev.rating ? 'text-lime-primary' : 'text-text-primary/20'} />
                    ))}
                  </div>
                </div>

                <div className="text-sm text-text-primary/80 leading-relaxed mb-6 italic">
                  "{rev.comment}"
                </div>

                <div className="flex gap-2">
                  <Button variant="primary" size="sm" className="flex-1 gap-2" onClick={() => showToast('Yanıt gönderildi')}>
                    <MessageSquare size={16} /> Yanıtla
                  </Button>
                  {rev.status === 'flagged' && (
                    <Button variant="outline" size="sm" className="flex-1 gap-2 text-red-500 border-red-500/20" onClick={() => showToast('İnceleme kaldırıldı')}>
                      <XCircle size={16} /> Kaldır
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-6 bg-text-primary/5 border-text-primary/10 h-fit">
            <h3 className="font-bold mb-6 flex items-center gap-2 text-lg">
              <TrendingUp className="text-lime-primary" /> 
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

            <div className="pt-8 mt-8 border-t border-text-primary/5">
              <div className="text-center">
                <div className="text-xs text-text-primary/40 mb-2 uppercase font-bold tracking-widest">Net Promoter Score</div>
                <div className="text-4xl font-display text-lime-primary">82</div>
                <div className="text-[10px] text-lime-primary mt-1 font-bold uppercase tracking-widest">Mükemmel</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

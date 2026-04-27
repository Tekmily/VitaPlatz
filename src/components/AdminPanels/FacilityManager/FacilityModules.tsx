import React from 'react';
import { motion } from 'motion/react';
import { RefreshCcw, CheckCircle2, XCircle, AlertCircle, Search, Filter, X, CreditCard, Calendar, Calculator, PieChart, Plus, Star, MessageSquare, User, DollarSign } from 'lucide-react';
import { Button, Badge, Avatar } from '../../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

// --- Inline Refunds ---
export const InlineRefunds: React.FC = () => {
  const { showToast } = useAppContext();
  const refunds = [
    { id: 'ref1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, amount: 450, reason: 'Saha ışıklandırma sorunu', status: 'pending', date: '2024-03-20' },
    { id: 'ref2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, amount: 1200, reason: 'Hatalı rezervasyon', status: 'pending', date: '2024-03-19' },
    { id: 'ref3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, amount: 300, reason: 'Ekipman eksikliği', status: 'approved', date: '2024-03-18' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="logo-style-card !p-4 bg-lime-primary/10 border-lime-primary/20 text-center">
          <div className="text-2xl font-black text-lime-primary">12</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Bekleyen Talep</div>
        </div>
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
          <div className="text-2xl font-black">45</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Onaylanan</div>
        </div>
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
          <div className="text-2xl font-black text-lime-primary">14,250</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Toplam İade (VtC)</div>
        </div>
      </div>

      <div className="space-y-4">
        {refunds.map(refund => (
          <div key={refund.id} className="logo-style-card !p-5 bg-text-primary/5 border-text-primary/5 hover:bg-text-primary/10 transition-all group">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <Avatar src={refund.user.avatar} size="lg" />
                <div>
                  <div className="font-bold text-sm">{refund.user.name}</div>
                  <div className="text-[10px] text-text-primary/40 flex items-center gap-1 uppercase font-bold tracking-widest">
                    <Calendar size={10} /> {refund.date} • ID: {refund.id}
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="text-[10px] text-text-primary/40 uppercase font-bold mb-1 tracking-widest">İade Nedeni</div>
                <div className="text-sm text-text-primary/80 italic">"{refund.reason}"</div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-xl font-black text-lime-primary mb-1">{refund.amount} VtC</div>
                  <Badge variant={refund.status === 'approved' ? 'primary' : 'secondary'} className="uppercase tracking-widest text-[8px]">
                    {refund.status === 'approved' ? 'Onaylandı' : 'Bekliyor'}
                  </Badge>
                </div>

                <div className="flex gap-2">
                  {refund.status === 'pending' && (
                    <>
                      <Button variant="primary" size="sm" className="h-10 px-4 gap-2 text-xs" onClick={() => showToast('İade onaylandı')}>
                        <CheckCircle2 size={16} /> Onayla
                      </Button>
                      <Button variant="outline" size="sm" className="h-10 px-4 gap-2 text-xs text-red-500 hover:bg-red-500/10 border-red-500/20" onClick={() => showToast('İade reddedildi')}>
                        <XCircle size={16} /> Reddet
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Inline Expenses ---
export const InlineExpenses: React.FC = () => {
  const { showToast } = useAppContext();
  const expenses = [
    { id: 'exp1', category: 'Bakım Onarım', amount: 4500, description: 'Kort 2 zemin yenileme', date: '2024-03-20', status: 'paid' },
    { id: 'exp2', category: 'Enerji', amount: 1200, description: 'Elektrik faturası', date: '2024-03-19', status: 'pending' },
    { id: 'exp3', category: 'Pazarlama', amount: 800, description: 'Instagram reklamları', date: '2024-03-18', status: 'paid' },
    { id: 'exp4', category: 'Personel', amount: 3500, description: 'Maaş ödemeleri', date: '2024-03-17', status: 'paid' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10">
          <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Aylık Toplam Gider</div>
          <div className="text-3xl font-display text-red-500">12,800 VtC</div>
        </div>
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10">
          <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Ödenen</div>
          <div className="text-3xl font-display text-lime-primary">11,600 VtC</div>
        </div>
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10">
          <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Bekleyen</div>
          <div className="text-3xl font-display text-yellow-500">1,200 VtC</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="logo-style-card !p-6 bg-text-primary/5 border-text-primary/10">
          <h3 className="font-bold mb-6 flex items-center gap-2 text-lg">
            <PieChart className="text-lime-primary" /> 
            Kategori Dağılımı
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Personel', value: 45, color: 'bg-lime-primary' },
              { label: 'Bakım Onarım', value: 25, color: 'bg-cyan-400' },
              { label: 'Enerji', value: 15, color: 'bg-yellow-400' },
              { label: 'Pazarlama', value: 10, color: 'bg-red-500' },
              { label: 'Diğer', value: 5, color: 'bg-text-primary/20' },
            ].map(cat => (
              <div key={cat.label} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-text-primary/60 uppercase tracking-wider">{cat.label}</span>
                  <span>%{cat.value}</span>
                </div>
                <div className="h-1.5 bg-text-primary/5 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", cat.color)} style={{ width: `${cat.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="logo-style-card !p-0 bg-text-primary/5 border-text-primary/10 overflow-hidden">
          <div className="p-4 border-b border-text-primary/10 flex items-center justify-between">
            <h3 className="font-bold">Gider Listesi</h3>
            <Button variant="ghost" size="sm">Hepsini Gör</Button>
          </div>
          <div className="divide-y divide-white/5">
            {expenses.map(exp => (
              <div key={exp.id} className="p-4 flex items-center justify-between hover:bg-text-primary/5 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    exp.status === 'paid' ? "bg-lime-primary/20 text-lime-primary" : "bg-yellow-500/20 text-yellow-500"
                  )}>
                    {exp.status === 'paid' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{exp.description}</div>
                    <div className="text-[10px] text-text-primary/40">{exp.category} • {exp.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-display text-red-500">-{exp.amount} VtC</div>
                  <div className={cn(
                    "text-[10px] uppercase font-bold",
                    exp.status === 'paid' ? "text-lime-primary" : "text-yellow-500"
                  )}>
                    {exp.status === 'paid' ? 'Ödendi' : 'Bekliyor'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Inline Reviews ---
export const InlineReviews: React.FC = () => {
  const reviews = [
    { id: 'rev1', user: { name: 'Caner Yıldız', avatar: 'https://i.pravatar.cc/150?u=caner' }, rating: 5, comment: 'Saha zemini mükemmel, ışıklandırma çok iyi.', date: '2024-03-20' },
    { id: 'rev2', user: { name: 'Selin Ak', avatar: 'https://i.pravatar.cc/150?u=selin' }, rating: 4, comment: 'Soyunma odaları biraz daha temiz olabilir.', date: '2024-03-19' },
    { id: 'rev3', user: { name: 'Burak Can', avatar: 'https://i.pravatar.cc/150?u=burak' }, rating: 5, comment: 'Personel çok ilgili, teşekkürler.', date: '2024-03-18' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
          <div className="text-3xl font-black text-lime-primary">4.8</div>
          <div className="flex justify-center gap-0.5 my-1">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} className="fill-lime-primary text-lime-primary" />)}
          </div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Genel Puan</div>
        </div>
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
          <div className="text-3xl font-black">124</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Toplam Yorum</div>
        </div>
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
          <div className="text-3xl font-black text-lime-primary">%98</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Memnuniyet</div>
        </div>
        <div className="logo-style-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
          <div className="text-3xl font-black text-cyan-400">12</div>
          <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Yeni Yorum</div>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review.id} className="logo-style-card !p-5 bg-text-primary/5 border-text-primary/5 hover:bg-text-primary/10 transition-all group">
            <div className="flex items-start gap-4">
              <Avatar src={review.user.avatar} size="lg" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-bold text-sm">{review.user.name}</div>
                    <div className="text-[10px] text-text-primary/40 uppercase font-bold tracking-widest">{review.date}</div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={`${review.id}-${i}`} size={12} className={cn(i < review.rating ? "fill-lime-primary text-lime-primary" : "text-text-primary/10")} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-text-primary/80 italic leading-relaxed">"{review.comment}"</p>
                <div className="mt-4 flex gap-2">
                  <Button variant="ghost" size="sm" className="text-[10px] h-8">Yanıtla</Button>
                  <Button variant="ghost" size="sm" className="text-[10px] h-8">Öne Çıkar</Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Facility Dashboard ---
export const FacilityDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="logo-style-card !p-6 bg-lime-primary text-black">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center">
              <DollarSign size={20} />
            </div>
            <Badge variant="secondary" className="bg-black/10 border-none text-black">Bugün</Badge>
          </div>
          <div className="text-3xl font-black">4,250 VtC</div>
          <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-60">Günlük Ciro</div>
        </div>
        <div className="logo-style-card !p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-text-primary/5 rounded-xl flex items-center justify-center">
              <Calendar size={20} />
            </div>
            <Badge variant="secondary" className="bg-text-primary/5 border-none">Haftalık</Badge>
          </div>
          <div className="text-3xl font-black">28</div>
          <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-40">Yeni Rezervasyon</div>
        </div>
        <div className="logo-style-card !p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-text-primary/5 rounded-xl flex items-center justify-center">
              <User size={20} />
            </div>
            <Badge variant="secondary" className="bg-text-primary/5 border-none">Toplam</Badge>
          </div>
          <div className="text-3xl font-black">842</div>
          <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-40">Aktif Müşteri</div>
        </div>
        <div className="logo-style-card !p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-text-primary/5 rounded-xl flex items-center justify-center">
              <Star size={20} />
            </div>
            <Badge variant="secondary" className="bg-text-primary/5 border-none">Skor</Badge>
          </div>
          <div className="text-3xl font-black">4.9</div>
          <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-40">Ortalama Puan</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Refunds Summary */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <RefreshCcw size={20} className="text-lime-primary" />
              Son İade Talepleri
            </h3>
            <Button variant="ghost" size="sm">Tümünü Gör</Button>
          </div>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="logo-style-card !p-4 flex items-center justify-between bg-text-primary/5 border-transparent">
                <div className="flex items-center gap-3">
                  <Avatar src={`https://i.pravatar.cc/150?u=refund${i}`} size="sm" />
                  <div>
                    <div className="text-sm font-bold">Kullanıcı {i}</div>
                    <div className="text-[10px] text-text-primary/40">Saha Sorunu • 2s önce</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black text-red-500">450 VtC</div>
                  <div className="text-[8px] font-bold uppercase text-yellow-500">Bekliyor</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reviews Summary */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <MessageSquare size={20} className="text-lime-primary" />
              Son Memnuniyet Raporları
            </h3>
            <Button variant="ghost" size="sm">Tümünü Gör</Button>
          </div>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="logo-style-card !p-4 bg-text-primary/5 border-transparent">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar src={`https://i.pravatar.cc/150?u=review${i}`} size="xs" />
                    <span className="text-xs font-bold">Müşteri {i}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => <Star key={`${i}-${j}`} size={8} className="fill-lime-primary text-lime-primary" />)}
                  </div>
                </div>
                <p className="text-[10px] text-text-primary/60 italic">"Harika bir deneyimdi, her şey çok düzenliydi."</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expenses Summary */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Calculator size={20} className="text-lime-primary" />
            Gider Özeti
          </h3>
          <Button variant="ghost" size="sm">Gider Yönetimi</Button>
        </div>
        <div className="logo-style-card !p-6 bg-text-primary/5 border-transparent">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xs font-bold text-text-primary/40 uppercase tracking-widest mb-1">Bu Ayki Toplam Gider</div>
              <div className="text-4xl font-black text-red-500">12,800 VtC</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-text-primary/40 uppercase tracking-widest mb-1">Gider/Gelir Oranı</div>
              <div className="text-2xl font-black text-yellow-500">%32</div>
            </div>
          </div>
          <div className="h-2 bg-text-primary/10 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 rounded-full" style={{ width: '32%' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

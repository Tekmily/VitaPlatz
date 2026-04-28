import React from 'react';
import { motion } from 'motion/react';
import { RefreshCcw, CheckCircle2, XCircle, AlertCircle, Search, Filter, X, CreditCard, Calendar, Calculator, PieChart, Plus, Star, MessageSquare, User, DollarSign } from 'lucide-react';
import { Button, Badge, Avatar, Input } from '../../ui/UI';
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="logo-style-card !p-6 bg-lime-primary text-black shadow-xl shadow-lime-primary/20 hover:scale-[1.02] transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center">
              <DollarSign size={20} />
            </div>
            <Badge variant="secondary" className="bg-black/10 border-none text-black">Bugün</Badge>
          </div>
          <div className="text-3xl font-black italic tracking-tighter">4,250 VtC</div>
          <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-60">Günlük Ciro</div>
        </div>
        <div className="logo-style-card !p-6 hover:border-lime-primary/30 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-text-primary/5 rounded-xl flex items-center justify-center">
              <Calendar size={20} />
            </div>
            <Badge variant="secondary" className="bg-text-primary/5 border-none">Haftalık</Badge>
          </div>
          <div className="text-3xl font-black italic tracking-tighter">28</div>
          <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-40">Yeni Rezervasyon</div>
        </div>
        <div className="logo-style-card !p-6 hover:border-lime-primary/30 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-text-primary/5 rounded-xl flex items-center justify-center">
              <User size={20} />
            </div>
            <Badge variant="secondary" className="bg-text-primary/5 border-none">Toplam</Badge>
          </div>
          <div className="text-3xl font-black italic tracking-tighter">842</div>
          <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-40">Aktif Müşteri</div>
        </div>
        <div className="logo-style-card !p-6 hover:border-lime-primary/30 transition-colors bg-gradient-to-br from-cyan-400/10 to-transparent">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-cyan-400/20 rounded-xl flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
              <Zap size={20} />
            </div>
            <Badge variant="secondary" className="bg-cyan-400/10 border-none text-cyan-400 animate-pulse">AI Predicted</Badge>
          </div>
          <div className="text-3xl font-black italic tracking-tighter text-cyan-400">+%42</div>
          <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-60">Haftalık Talep Artışı</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Refunds Summary */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black italic uppercase tracking-tighter flex items-center gap-2">
              <RefreshCcw size={20} className="text-lime-primary" />
              Son İade Talepleri
            </h3>
            <Button variant="ghost" size="sm">Tümünü Gör</Button>
          </div>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="logo-style-card !p-4 flex items-center justify-between bg-text-primary/5 border-transparent hover:border-text-primary/10 hover:bg-text-primary/10 transition-all">
                <div className="flex items-center gap-3">
                  <Avatar src={`https://i.pravatar.cc/150?u=refund${i}`} size="sm" />
                  <div>
                    <div className="text-sm font-bold uppercase tracking-wider">Kullanıcı {i}</div>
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
            <h3 className="text-lg font-black italic uppercase tracking-tighter flex items-center gap-2">
              <MessageSquare size={20} className="text-lime-primary" />
              Son Memnuniyet Raporları
            </h3>
            <Button variant="ghost" size="sm">Tümünü Gör</Button>
          </div>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="logo-style-card !p-4 bg-text-primary/5 border-transparent hover:border-text-primary/10 transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar src={`https://i.pravatar.cc/150?u=review${i}`} size="xs" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Müşteri {i}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => <Star key={`${i}-${j}`} size={8} className="fill-lime-primary text-lime-primary" />)}
                  </div>
                </div>
                <p className="text-[10px] text-text-primary/60 italic leading-relaxed">"Harika bir deneyimdi, her şey çok düzenliydi ve zemin beklediğimden çok daha iyi durumdaydı."</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Access to Venue Control */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="logo-style-card !p-6 border-dashed border-lime-primary/30 flex flex-col items-center text-center justify-center space-y-3 bg-lime-primary/5 group cursor-pointer hover:bg-lime-primary/10 transition-all">
          <div className="w-12 h-12 rounded-full bg-lime-primary/20 flex items-center justify-center text-lime-primary group-hover:scale-110 transition-transform">
             <Plus size={24} />
          </div>
          <div>
            <h4 className="font-black italic uppercase text-sm tracking-widest">Yeni Saha Ekle</h4>
            <p className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Sahanızı sisteme entegre edin</p>
          </div>
        </div>
        
        <div className="logo-style-card !p-6 bg-text-primary/5 flex flex-col items-center text-center justify-center space-y-3 border-transparent hover:border-lime-primary/20 group cursor-pointer transition-all">
          <div className="w-12 h-12 rounded-full bg-text-primary/10 flex items-center justify-center text-text-primary/40 group-hover:text-lime-primary group-hover:scale-110 transition-transform">
             <Calculator size={24} />
          </div>
          <div>
            <h4 className="font-black italic uppercase text-sm tracking-widest">Gider Analizi</h4>
            <p className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Aylık harcama projeksiyonu</p>
          </div>
        </div>

        <div className="logo-style-card !p-6 bg-text-primary/5 flex flex-col items-center text-center justify-center space-y-3 border-transparent hover:border-lime-primary/20 group cursor-pointer transition-all">
          <div className="w-12 h-12 rounded-full bg-text-primary/10 flex items-center justify-center text-text-primary/40 group-hover:text-lime-primary group-hover:scale-110 transition-transform">
             <MessageSquare size={24} />
          </div>
          <div>
            <h4 className="font-black italic uppercase text-sm tracking-widest">Geri Bildirimler</h4>
            <p className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Müşteri taleplerini incele</p>
          </div>
        </div>
      </div>
    </div>
  );
};

import { Clock, Users as UsersIcon, MapPin, Shield, Zap, Info, Waves, Terminal, LayoutGrid, Target, Settings as SettingsIcon } from 'lucide-react';

// --- Facility Court Manager ---
export const FacilityCourtManager: React.FC = () => {
  const { showToast } = useAppContext();
  const courts = [
    { id: 'ct1', name: 'Ana Halı Saha (A Koridoru)', type: 'Football', capacity: '14', price: 150, status: 'active', features: ['Night Lighting', 'HD Recording', 'Scoreboard'], image: 'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=800&q=80' },
    { id: 'ct2', name: 'Basketbol Arena 1', type: 'Basketball', capacity: '10', price: 120, status: 'active', features: ['Professional Floor', 'Water Dispenser'], image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80' },
    { id: 'ct3', name: 'Padel Kortu - Gold', type: 'Padel', capacity: '4', price: 200, status: 'maintenance', features: ['Glass Perimeter', 'Premium Rackets'], image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-black italic uppercase tracking-tighter">Saha Yönetim Merkezi</h2>
          <p className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Tesisinizdeki tüm oyun alanlarını buradan optimize edin</p>
        </div>
        <Button variant="primary" className="bg-lime-primary text-black font-black uppercase tracking-widest text-xs h-10 px-6 gap-2">
          <Plus size={16} /> Yeni Saha Tanımla
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {courts.map((court, i) => (
          <div key={court.id} className="logo-style-card p-0 flex flex-col group hover:border-lime-primary/40 transition-all">
            <div className="relative h-40 overflow-hidden">
               <img src={court.image} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" alt={court.name} />
               <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
               <div className="absolute top-3 right-3">
                  <Badge variant={court.status === 'active' ? 'primary' : 'secondary'} className={cn("uppercase tracking-widest text-[8px]", court.status === 'maintenance' && "bg-orange-500/20 text-orange-500 border-orange-500/30")}>
                    {court.status === 'active' ? 'Aktif' : 'Bakımda'}
                  </Badge>
               </div>
               <div className="absolute bottom-3 left-3">
                 <div className="text-[10px] font-black uppercase text-lime-primary tracking-[0.2em]">{court.type}</div>
                 <h4 className="text-sm font-black italic uppercase text-white truncate">{court.name}</h4>
               </div>
            </div>
            
            <div className="p-5 space-y-4 flex-1 flex flex-col">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-text-primary/5 border border-text-primary/5">
                   <div className="flex items-center gap-1.5 text-[8px] font-black text-text-primary/40 uppercase tracking-widest mb-1">
                     <UsersIcon size={10} /> Kapasite
                   </div>
                   <div className="text-sm font-black whitespace-nowrap">{court.capacity} Kişi Max</div>
                </div>
                <div className="p-3 rounded-xl bg-text-primary/5 border border-text-primary/5">
                   <div className="flex items-center gap-1.5 text-[8px] font-black text-text-primary/40 uppercase tracking-widest mb-1">
                     <DollarSign size={10} /> Kişi Başı
                   </div>
                   <div className="text-sm font-black text-lime-primary">{court.price} VtC</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-text-primary/5 border border-text-primary/5">
                 <div className="flex items-center gap-1.5 text-[8px] font-black text-text-primary/40 uppercase tracking-widest mb-1">
                   <Clock size={10} /> Hizmet Saatleri
                 </div>
                 <div className="text-[10px] font-bold text-white flex justify-between">
                    <span>08:00 - 02:00</span>
                    <span className="text-lime-primary opacity-60">Aktif</span>
                 </div>
              </div>

              <div className="space-y-2">
                <div className="text-[8px] font-black text-text-primary/40 uppercase tracking-widest">Özellikler & Donanım</div>
                <div className="flex flex-wrap gap-1.5">
                  {court.features.map(feat => (
                    <span key={feat} className="text-[9px] font-bold px-2 py-0.5 bg-text-primary/5 rounded border border-text-primary/10 text-text-primary/60">{feat}</span>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-4 flex gap-2">
                <Button variant="outline" className="flex-1 h-10 text-[10px] font-black uppercase tracking-widest border-text-primary/10">Düzenle</Button>
                <Button variant="ghost" className="h-10 w-10 p-0 text-text-primary/40 hover:text-white"><SettingsIcon size={16} /></Button>
              </div>
            </div>
          </div>
        ))}

        {/* Empty Slot */}
        <div className="logo-style-card border-dashed border-text-primary/20 flex flex-col items-center justify-center p-8 text-center space-y-4 bg-text-primary/5 hover:bg-text-primary/10 transition-all group cursor-pointer">
           <div className="w-16 h-16 rounded-full bg-text-primary/5 flex items-center justify-center text-text-primary/20 group-hover:scale-110 transition-transform">
             <LayoutGrid size={32} />
           </div>
           <div>
              <h4 className="text-sm font-black uppercase tracking-widest text-text-primary/40 italic">Slot Boş</h4>
              <p className="text-[9px] font-bold text-text-primary/20 uppercase tracking-widest mt-1">Genişlemek için yeni bir saha tanımlayın</p>
           </div>
        </div>
      </div>

      {/* Creative Manager Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <div className="logo-style-card p-6 bg-gradient-to-br from-lime-primary/10 to-transparent border-lime-primary/20">
           <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-lime-primary/20 flex items-center justify-center text-lime-primary shadow-lg shadow-lime-primary/10">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black italic uppercase tracking-tighter">Akıllı Enerji & Aydınlatma</h3>
                  <p className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Saha doluluğuna göre otomatik senkronizasyon</p>
                </div>
             </div>
             <div className="flex items-center gap-2">
                <div className="h-2 w-12 bg-lime-primary rounded-full animate-pulse" />
                <span className="text-[10px] font-black text-lime-primary uppercase">Active</span>
             </div>
           </div>

           <div className="space-y-6">
              <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-4">
                 <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-white/60 tracking-wider">Gün Batımı Senkronu</span>
                    <Badge variant="primary" className="text-[8px]">OTO [20:14]</Badge>
                 </div>
                 <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-lime-primary w-3/4" />
                 </div>
                 <p className="text-[10px] text-text-primary/40 italic">"Işıklar güneş battıktan 5 dakika önce %20 kapasiteyle ön-ısıtmaya başlar."</p>
              </div>
              <Button size="sm" variant="glass" className="w-full h-11 font-black uppercase tracking-widest text-[10px]">Aydınlatma Senaryolarını Yönet</Button>
           </div>
        </div>

        <div className="logo-style-card p-6 border-cyan-400/20 bg-cyan-400/5">
           <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/20 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-400/10">
                  <Waves size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black italic uppercase tracking-tighter">Hava Durumu Dinamiği</h3>
                  <p className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Koşullara göre fiyatlandırma ve teşvik</p>
                </div>
             </div>
             <div className="text-right">
                <div className="text-sm font-black text-cyan-400">18°C</div>
                <div className="text-[8px] font-bold text-text-primary/40 uppercase">Açık Hava</div>
             </div>
           </div>

           <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-3 bg-cyan-400/10 rounded-xl border border-cyan-400/20 text-center">
                    <div className="text-[8px] font-black text-cyan-400 uppercase tracking-widest mb-1">Yağmur İndirimi</div>
                    <div className="text-lg font-black">%25</div>
                 </div>
                 <div className="p-3 bg-cyan-400/10 rounded-xl border border-cyan-400/20 text-center">
                    <div className="text-[8px] font-black text-cyan-400 uppercase tracking-widest mb-1">İç Saha Geçişi</div>
                    <div className="text-lg font-black">Aktif</div>
                 </div>
              </div>
              <p className="text-[10px] text-text-primary/40 italic leading-relaxed text-center">"Sistem yağmur başladığında otomatik olarak dış sahadaki takımları boş iç sahalara yönlendirir veya VtC iadesi tanımlar."</p>
              <Button size="sm" variant="glass" className="w-full h-11 font-black uppercase tracking-widest text-[10px] text-cyan-400 border-cyan-400/20">Teşvik Kurallarını Düzenle</Button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- Facility Profile / Settings ---
export const FacilitySettings: React.FC = () => {
  const { showToast } = useAppContext();
  const [data, setData] = React.useState({
    name: 'Arena Sports Center - Kadıköy',
    address: 'Osmanağa, Söğütlü Çeşme Cd. No:45, 34714 Kadıköy/İstanbul',
    phone: '0216 123 45 67',
    openingTime: '08:00',
    closingTime: '01:00',
    days: ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'],
    socials: { ig: '@arenasports', fb: 'arena_sports_center' }
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="logo-style-card p-8 bg-text-primary/5 border-transparent">
             <div className="flex items-center gap-3 mb-8">
               <div className="w-12 h-12 bg-lime-primary/20 rounded-2xl flex items-center justify-center text-lime-primary">
                  <MapPin size={24} />
               </div>
               <div>
                  <h3 className="text-xl font-black italic uppercase tracking-tighter">Temel Tesis Bilgileri</h3>
                  <p className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest">Platform sayfanızda görüntülenecek veriler</p>
               </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-4">
                 <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 block mb-2 px-1">Tesis Adı</label>
                    <Input value={data.name} readOnly className="h-12 bg-text-primary/5 border-white/5 rounded-xl font-bold italic uppercase tracking-tight text-sm px-4 focus:border-lime-primary/50" />
                 </div>
                 <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 block mb-2 px-1">Adres/Lokasyon</label>
                    <textarea value={data.address} className="w-full min-h-[100px] p-4 bg-text-primary/5 border border-white/5 rounded-xl text-sm font-bold text-text-primary/60 focus:outline-none focus:border-lime-primary/50 transition-all"></textarea>
                 </div>
               </div>
               <div className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 block mb-2 px-1">Açılış</label>
                      <Input value={data.openingTime} readOnly className="h-12 bg-text-primary/5 border-white/5 rounded-xl font-bold uppercase text-center" />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 block mb-2 px-1">Kapanış</label>
                      <Input value={data.closingTime} readOnly className="h-12 bg-text-primary/5 border-white/5 rounded-xl font-bold uppercase text-center" />
                    </div>
                 </div>
                 <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40 block mb-2 px-1">Çalışma Günleri</label>
                    <div className="flex flex-wrap gap-2">
                       {data.days.map(day => (
                          <span key={day} className="px-3 py-1 bg-lime-primary/10 border border-lime-primary/20 rounded-full text-[10px] font-black text-lime-primary uppercase tracking-widest">{day}</span>
                       ))}
                       <button className="w-8 h-8 rounded-full border border-dashed border-text-primary/20 flex items-center justify-center text-text-primary/40 hover:border-lime-primary hover:text-lime-primary transition-all"><Plus size={14} /></button>
                    </div>
                 </div>
               </div>
             </div>

             <div className="mt-10 pt-8 border-t border-white/5 flex justify-end gap-3">
               <Button variant="ghost" className="font-black uppercase tracking-widest text-[10px]">Değişiklikleri Geri Al</Button>
               <Button variant="primary" className="bg-lime-primary text-black font-black uppercase tracking-widest text-[10px] px-8 h-12 shadow-xl shadow-lime-primary/10" onClick={() => showToast('Tesis bilgileri güncellendi!')}>Kaydet ve Yayınla</Button>
             </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="logo-style-card p-6 bg-text-primary/5 border-transparent">
              <div className="flex items-center gap-3 mb-6">
                 <Shield size={18} className="text-red-500" />
                 <h4 className="text-sm font-black italic uppercase tracking-widest">Güvenlik & Erişim</h4>
              </div>
              <div className="space-y-4">
                 <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Sirkülasyon Kontrolü</span>
                    <div className="w-10 h-5 bg-lime-primary/20 rounded-full relative p-1 cursor-pointer">
                       <div className="w-3 h-3 bg-lime-primary rounded-full" />
                    </div>
                 </div>
                 <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Giriş QR Kodu Zorunlu</span>
                    <div className="w-10 h-5 bg-text-primary/10 rounded-full relative p-1 cursor-pointer">
                       <div className="w-3 h-3 bg-white/40 rounded-full absolute right-1" />
                    </div>
                 </div>
              </div>
           </div>

           <div className="logo-style-card p-6 bg-lime-primary/5 border-lime-primary/20 group hover:bg-lime-primary/10 transition-all cursor-pointer">
              <div className="flex flex-col items-center text-center space-y-3">
                 <div className="w-12 h-12 rounded-2xl bg-lime-primary/20 flex items-center justify-center text-lime-primary group-hover:rotate-12 transition-transform">
                    <Target size={24} />
                 </div>
                 <div>
                    <h5 className="font-black italic uppercase text-sm tracking-widest">Tesis Görünürlüğü</h5>
                    <p className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">SEO ve Platform Algoritması</p>
                 </div>
                 <div className="w-full p-2 bg-black/40 rounded-lg text-lg font-black italic tracking-tighter text-lime-primary">%88</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};


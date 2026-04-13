import React from 'react';
import { motion } from 'motion/react';
import { RefreshCcw, CheckCircle2, XCircle, AlertCircle, Search, Filter, X, CreditCard, Calendar } from 'lucide-react';
import { Button, Badge, Avatar } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export const PlatzAdminRefunds: React.FC = () => {
  const { showToast, accentColor } = useAppContext();

  const refunds = [
    { id: 'ref1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, amount: 450, reason: 'Saha ışıklandırma sorunu', status: 'pending', date: '2024-03-20' },
    { id: 'ref2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, amount: 1200, reason: 'Hatalı rezervasyon', status: 'pending', date: '2024-03-19' },
    { id: 'ref3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, amount: 300, reason: 'Ekipman eksikliği', status: 'approved', date: '2024-03-18' },
  ];

  return (
    <div className="h-full w-full flex flex-col">
      <div className="p-6 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${accentColor}33` }}>
            <RefreshCcw size={20} style={{ color: accentColor }} />
          </div>
          <div>
            <h2 className="text-xl font-bold">Para İade İnceleme</h2>
            <p className="text-xs text-text-primary/40 uppercase tracking-widest font-bold">İade Taleplerini Yönetin</p>
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 overflow-y-auto no-scrollbar max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          <div className="central-card !p-4 text-center" style={{ backgroundColor: `${accentColor}1a`, borderColor: `${accentColor}33` }}>
            <div className="text-2xl font-black" style={{ color: accentColor }}>12</div>
            <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Bekleyen Talep</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
            <div className="text-2xl font-black">45</div>
            <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Onaylanan</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
            <div className="text-2xl font-black" style={{ color: accentColor }}>14,250</div>
            <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Toplam İade (VtC)</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {refunds.map(refund => (
            <div key={refund.id} className="central-card !p-5 bg-text-primary/5 border-text-primary/5 hover:bg-text-primary/10 transition-all group rounded-3xl flex flex-col h-full">
              <div className="flex items-center gap-4 mb-4">
                <Avatar src={refund.user.avatar} size="lg" />
                <div>
                  <div className="font-bold text-sm">{refund.user.name}</div>
                  <div className="text-[10px] text-text-primary/40 flex items-center gap-1 uppercase font-bold tracking-widest">
                    <Calendar size={10} /> {refund.date} • ID: {refund.id}
                  </div>
                </div>
              </div>
              
              <div className="flex-1 mb-4">
                <div className="text-[10px] text-text-primary/40 uppercase font-bold mb-1 tracking-widest">İade Nedeni</div>
                <div className="text-sm text-text-primary/80 italic text-justify leading-relaxed">"{refund.reason}"</div>
              </div>

              <div className="space-y-4 pt-4 border-t border-text-primary/5 mt-auto">
                <div className="flex items-center justify-between">
                  <Badge variant={refund.status === 'approved' ? 'primary' : 'secondary'} className="uppercase tracking-widest text-[8px]">
                    {refund.status === 'approved' ? 'Onaylandı' : 'Bekliyor'}
                  </Badge>
                  <div className="text-xl font-black" style={{ color: accentColor }}>{refund.amount} VtC</div>
                </div>

                <div className="flex gap-2">
                  {refund.status === 'pending' && (
                    <>
                      <Button variant="primary" size="sm" className="flex-1 h-10 gap-2 text-xs" onClick={() => showToast('İade onaylandı')}>
                        <CheckCircle2 size={16} /> Onayla
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 h-10 gap-2 text-xs text-red-500 hover:bg-red-500/10 border-red-500/20" onClick={() => showToast('İade reddedildi')}>
                        <XCircle size={16} /> Reddet
                      </Button>
                    </>
                  )}
                  {refund.status === 'approved' && (
                    <Button variant="ghost" size="sm" className="w-full h-10 text-xs">Detaylar</Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

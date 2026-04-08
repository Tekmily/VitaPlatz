import React from 'react';
import { motion } from 'motion/react';
import { RefreshCcw, CheckCircle2, XCircle, AlertCircle, Search, Filter, X, CreditCard, Calendar } from 'lucide-react';
import { Button, Badge, Avatar } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export const SahaYöneticisiRefunds: React.FC = () => {
  const { setActiveOverlay, showToast } = useAppContext();

  const refunds = [
    { id: 'ref1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, amount: 450, reason: 'Saha ışıklandırma sorunu', status: 'pending', date: '2024-03-20' },
    { id: 'ref2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, amount: 1200, reason: 'Hatalı rezervasyon', status: 'pending', date: '2024-03-19' },
    { id: 'ref3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, amount: 300, reason: 'Ekipman eksikliği', status: 'approved', date: '2024-03-18' },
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
              <RefreshCcw size={20} className="text-lime-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Para İade İnceleme</h2>
              <p className="text-xs text-text-primary/40 uppercase tracking-widest font-bold">İade Taleplerini Yönetin</p>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="central-card !p-4 bg-lime-primary/10 border-lime-primary/20 text-center">
              <div className="text-2xl font-black text-lime-primary">12</div>
              <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Bekleyen Talep</div>
            </div>
            <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
              <div className="text-2xl font-black">45</div>
              <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Onaylanan</div>
            </div>
            <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 text-center">
              <div className="text-2xl font-black text-lime-primary">14,250</div>
              <div className="text-[10px] font-bold text-text-primary/40 uppercase tracking-widest mt-1">Toplam İade (VtC)</div>
            </div>
          </div>

          <div className="space-y-4">
            {refunds.map(refund => (
              <div key={refund.id} className="central-card !p-5 bg-text-primary/5 border-text-primary/5 hover:bg-text-primary/10 transition-all group rounded-3xl">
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
                      <Button variant="ghost" size="sm" className="h-10 px-4 text-xs">Detaylar</Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-text-primary/5 bg-text-primary/5">
          <Button className="w-full py-4 text-lg font-black uppercase tracking-widest" onClick={() => setActiveOverlay('none')}>Kapat</Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

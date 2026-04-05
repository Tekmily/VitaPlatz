import React from 'react';
import { RefreshCcw, CheckCircle2, XCircle, AlertCircle, Search, Filter } from 'lucide-react';
import { Card, Button, Badge, Avatar } from '../UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';

export const AdminRefunds: React.FC = () => {
  const { setActiveOverlay, showToast } = useAppContext();

  const refunds = [
    { id: 'ref1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, amount: 450, reason: 'Saha ışıklandırma sorunu', status: 'pending', date: '2024-03-20' },
    { id: 'ref2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, amount: 1200, reason: 'Hatalı rezervasyon', status: 'pending', date: '2024-03-19' },
    { id: 'ref3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, amount: 300, reason: 'Ekipman eksikliği', status: 'approved', date: '2024-03-18' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="fixed inset-0 z-[100] glass-dark backdrop-blur-xl flex flex-col"
    >
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveOverlay('none')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <XCircle size={24} />
          </button>
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <RefreshCcw className="text-lime-primary" />
              Para İade İnceleme
            </h2>
            <p className="text-xs text-white/40">Bekleyen ve geçmiş iade taleplerini yönetin</p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="hidden md:flex items-center bg-white/5 rounded-full px-4 py-2 border border-white/10">
            <Search size={16} className="text-white/40 mr-2" />
            <input type="text" placeholder="Talep ara..." className="bg-transparent border-none outline-none text-sm w-48" />
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Filter size={16} /> Filtrele
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4 bg-lime-primary/10 border-lime-primary/20">
            <div className="text-xs font-bold text-lime-primary uppercase mb-1">Toplam Bekleyen</div>
            <div className="text-3xl font-display">12</div>
          </Card>
          <Card className="p-4 bg-white/5 border-white/10">
            <div className="text-xs font-bold text-white/40 uppercase mb-1">Bu Ay Onaylanan</div>
            <div className="text-3xl font-display">45</div>
          </Card>
          <Card className="p-4 bg-white/5 border-white/10">
            <div className="text-xs font-bold text-white/40 uppercase mb-1">Toplam İade Tutarı</div>
            <div className="text-3xl font-display text-lime-primary">14,250 VtC</div>
          </Card>
        </div>

        <div className="space-y-3">
          {refunds.map(refund => (
            <Card key={refund.id} className="p-4 bg-white/5 hover:bg-white/10 transition-colors border-white/5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar src={refund.user.avatar} size="lg" />
                  <div>
                    <div className="font-bold">{refund.user.name}</div>
                    <div className="text-xs text-white/40">{refund.date} • ID: {refund.id}</div>
                  </div>
                </div>
                
                <div className="flex-1 px-4">
                  <div className="text-xs text-white/40 uppercase font-bold mb-1">İade Nedeni</div>
                  <div className="text-sm">{refund.reason}</div>
                </div>

                <div className="text-right">
                  <div className="text-xl font-display text-lime-primary mb-1">{refund.amount} VtC</div>
                  <Badge variant={refund.status === 'approved' ? 'primary' : 'secondary'}>
                    {refund.status === 'approved' ? 'Onaylandı' : 'Bekliyor'}
                  </Badge>
                </div>

                <div className="flex gap-2">
                  {refund.status === 'pending' && (
                    <>
                      <Button variant="primary" size="sm" className="gap-2" onClick={() => showToast('İade onaylandı')}>
                        <CheckCircle2 size={16} /> Onayla
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2 text-red-500 hover:bg-red-500/10 border-red-500/20" onClick={() => showToast('İade reddedildi')}>
                        <XCircle size={16} /> Reddet
                      </Button>
                    </>
                  )}
                  <Button variant="ghost" size="sm">Detaylar</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

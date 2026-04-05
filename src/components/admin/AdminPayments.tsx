import React from 'react';
import { CreditCard, DollarSign, TrendingUp, TrendingDown, Calendar, Search, Filter, Download } from 'lucide-react';
import { Card, Button, Badge } from '../UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';

export const AdminPayments: React.FC = () => {
  const { setActiveOverlay, showToast } = useAppContext();

  const transactions = [
    { id: 'tx1', type: 'income', amount: 4500, description: 'Saha Rezervasyonu - Kort 1', date: '2024-03-20 14:30', status: 'completed' },
    { id: 'tx2', type: 'expense', amount: 1200, description: 'Elektrik Faturası - Mart', date: '2024-03-20 10:15', status: 'completed' },
    { id: 'tx3', type: 'income', amount: 800, description: 'Ekipman Kiralama - Raket', date: '2024-03-19 18:45', status: 'completed' },
    { id: 'tx4', type: 'expense', amount: 3500, description: 'Personel Maaşları', date: '2024-03-19 09:00', status: 'completed' },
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
            <TrendingDown size={24} className="rotate-180" />
          </button>
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <CreditCard className="text-lime-primary" />
              Ödemeler Ekranı
            </h2>
            <p className="text-xs text-white/40">Gelir ve gider hareketlerini takip edin</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download size={16} /> Rapor İndir
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-white/5 border-white/10">
            <div className="text-xs font-bold text-white/40 uppercase mb-1">Toplam Bakiye</div>
            <div className="text-3xl font-display text-lime-primary">124,500 VtC</div>
          </Card>
          <Card className="p-4 bg-lime-primary/10 border-lime-primary/20">
            <div className="text-xs font-bold text-lime-primary uppercase mb-1">Aylık Gelir</div>
            <div className="text-3xl font-display">+45,200 VtC</div>
          </Card>
          <Card className="p-4 bg-red-500/10 border-red-500/20">
            <div className="text-xs font-bold text-red-500 uppercase mb-1">Aylık Gider</div>
            <div className="text-3xl font-display">-12,800 VtC</div>
          </Card>
          <Card className="p-4 bg-white/5 border-white/10">
            <div className="text-xs font-bold text-white/40 uppercase mb-1">Net Kar</div>
            <div className="text-3xl font-display text-cyan-400">32,400 VtC</div>
          </Card>
        </div>

        <Card className="bg-white/5 border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-bold">Son İşlemler</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">Hepsi</Button>
              <Button variant="ghost" size="sm">Gelir</Button>
              <Button variant="ghost" size="sm">Gider</Button>
            </div>
          </div>
          <div className="divide-y divide-white/5">
            {transactions.map(tx => (
              <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    tx.type === 'income' ? "bg-lime-primary/20 text-lime-primary" : "bg-red-500/20 text-red-500"
                  )}>
                    {tx.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{tx.description}</div>
                    <div className="text-[10px] text-white/40">{tx.date} • ID: {tx.id}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={cn(
                    "text-lg font-display",
                    tx.type === 'income' ? "text-lime-primary" : "text-red-500"
                  )}>
                    {tx.type === 'income' ? '+' : '-'}{tx.amount} VtC
                  </div>
                  <div className="text-[10px] text-white/20 uppercase font-bold">Tamamlandı</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

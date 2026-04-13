import React from 'react';
import { CreditCard, DollarSign, TrendingUp, TrendingDown, Calendar, Search, Filter, Download } from 'lucide-react';
import { Button, Badge } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export const PlatzAdminPayments: React.FC = () => {
  const { setActiveTab, showToast, accentColor } = useAppContext();

  const transactions = [
    { id: 'tx1', type: 'income', amount: 4500, description: 'Saha Rezervasyonu - Kort 1', date: '2024-03-20 14:30', status: 'completed' },
    { id: 'tx2', type: 'expense', amount: 1200, description: 'Elektrik Faturası - Mart', date: '2024-03-20 10:15', status: 'completed' },
    { id: 'tx3', type: 'income', amount: 800, description: 'Ekipman Kiralama - Raket', date: '2024-03-19 18:45', status: 'completed' },
    { id: 'tx4', type: 'expense', amount: 3500, description: 'Personel Maaşları', date: '2024-03-19 09:00', status: 'completed' },
  ];

  return (
    <div className="h-full w-full flex flex-col">
      <div className="p-6 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveTab(0)} className="p-2 hover:bg-text-primary/10 rounded-full transition-colors">
            <TrendingDown size={24} className="rotate-180" />
          </button>
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <CreditCard style={{ color: accentColor }} />
              Ödemeler Ekranı
            </h2>
            <p className="text-xs text-text-primary/40">Gelir ve gider hareketlerini takip edin</p>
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
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Toplam Bakiye</div>
            <div className="text-3xl font-display" style={{ color: accentColor }}>124,500 VtC</div>
          </div>
          <div className="central-card !p-4" style={{ backgroundColor: `${accentColor}1a`, borderColor: `${accentColor}33` }}>
            <div className="text-xs font-bold uppercase mb-1" style={{ color: accentColor }}>Aylık Gelir</div>
            <div className="text-3xl font-display" style={{ color: accentColor }}>+45,200 VtC</div>
          </div>
          <div className="central-card !p-4 bg-red-500/10 border-red-500/20">
            <div className="text-xs font-bold text-red-500 uppercase mb-1">Aylık Gider</div>
            <div className="text-3xl font-display">-12,800 VtC</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Net Kar</div>
            <div className="text-3xl font-display text-cyan-400">32,400 VtC</div>
          </div>
        </div>

        <div className="central-card !p-0 bg-text-primary/5 border-text-primary/10 overflow-hidden">
          <div className="p-4 border-b border-text-primary/10 flex items-center justify-between">
            <h3 className="font-bold">Son İşlemler</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">Hepsi</Button>
              <Button variant="ghost" size="sm">Gelir</Button>
              <Button variant="ghost" size="sm">Gider</Button>
            </div>
          </div>
          <div className="divide-y divide-white/5">
            {transactions.map(tx => (
              <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-text-primary/5 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    tx.type === 'income' ? "text-black" : "bg-red-500/20 text-red-500"
                  )}
                  style={tx.type === 'income' ? { backgroundColor: accentColor } : {}}
                  >
                    {tx.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{tx.description}</div>
                    <div className="text-[10px] text-text-primary/40">{tx.date} • ID: {tx.id}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={cn(
                    "text-lg font-display",
                    tx.type === 'income' ? "" : "text-red-500"
                  )}
                  style={tx.type === 'income' ? { color: accentColor } : {}}
                  >
                    {tx.type === 'income' ? '+' : '-'}{tx.amount} VtC
                  </div>
                  <div className="text-[10px] text-text-primary/20 uppercase font-bold">Tamamlandı</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

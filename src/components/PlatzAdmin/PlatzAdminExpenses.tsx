import React from 'react';
import { Calculator, DollarSign, TrendingDown, PieChart, CheckCircle2, XCircle, AlertCircle, Search, Filter, Plus } from 'lucide-react';
import { Button, Badge } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export const PlatzAdminExpenses: React.FC = () => {
  const { setActiveTab, showToast, accentColor } = useAppContext();

  const expenses = [
    { id: 'exp1', category: 'Bakım Onarım', amount: 4500, description: 'Kort 2 zemin yenileme', date: '2024-03-20', status: 'paid' },
    { id: 'exp2', category: 'Enerji', amount: 1200, description: 'Elektrik faturası', date: '2024-03-19', status: 'pending' },
    { id: 'exp3', category: 'Pazarlama', amount: 800, description: 'Instagram reklamları', date: '2024-03-18', status: 'paid' },
    { id: 'exp4', category: 'Personel', amount: 3500, description: 'Maaş ödemeleri', date: '2024-03-17', status: 'paid' },
  ];

  return (
    <div className="h-full w-full flex flex-col">
      <div className="p-6 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Calculator style={{ color: accentColor }} />
              Gider Hesaplama
            </h2>
            <p className="text-xs text-text-primary/40">İşletme giderlerini ve maliyetleri yönetin</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="primary" size="sm" className="gap-2" onClick={() => showToast('Yeni gider eklendi')}>
            <Plus size={16} /> Gider Ekle
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Aylık Toplam Gider</div>
            <div className="text-3xl font-display text-red-500">12,800 VtC</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Ödenen</div>
            <div className="text-3xl font-display" style={{ color: accentColor }}>11,600 VtC</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Bekleyen</div>
            <div className="text-3xl font-display text-yellow-500">1,200 VtC</div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-bold flex items-center gap-2 text-lg">
            <Calculator style={{ color: accentColor }} /> 
            Gider Listesi
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {expenses.map(exp => (
              <div key={exp.id} className="central-card !p-5 bg-text-primary/5 border-text-primary/5 hover:bg-text-primary/10 transition-all group rounded-3xl flex flex-col h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                    exp.status === 'paid' ? "text-black" : "bg-yellow-500/20 text-yellow-500"
                  )}
                  style={exp.status === 'paid' ? { backgroundColor: accentColor } : {}}
                  >
                    {exp.status === 'paid' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{exp.category}</div>
                    <div className="text-[10px] text-text-primary/40 font-bold uppercase tracking-widest">{exp.date} • ID: {exp.id}</div>
                  </div>
                </div>
                
                <div className="flex-1 mb-4">
                  <div className="text-[10px] text-text-primary/40 uppercase font-bold mb-1 tracking-widest">Açıklama</div>
                  <div className="text-sm text-text-primary/80 italic text-justify leading-relaxed">"{exp.description}"</div>
                </div>

                <div className="space-y-4 pt-4 border-t border-text-primary/5 mt-auto">
                  <div className="flex items-center justify-between">
                    <div className={cn(
                      "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full",
                      exp.status === 'paid' ? "text-black" : "bg-yellow-500/10 text-yellow-500"
                    )}
                    style={exp.status === 'paid' ? { backgroundColor: accentColor } : {}}
                    >
                      {exp.status === 'paid' ? 'Ödendi' : 'Bekliyor'}
                    </div>
                    <div className="text-xl font-black text-red-500">-{exp.amount} VtC</div>
                  </div>

                  <div className="flex gap-2">
                    {exp.status === 'pending' && (
                      <Button variant="primary" size="sm" className="w-full h-10 gap-2 text-xs" onClick={() => showToast('Gider ödendi olarak işaretlendi')}>
                        <CheckCircle2 size={16} /> Öde
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" className="w-full h-10 text-xs">Detaylar</Button>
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

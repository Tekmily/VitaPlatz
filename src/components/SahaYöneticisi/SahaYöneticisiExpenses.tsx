import React from 'react';
import { Calculator, DollarSign, TrendingDown, PieChart, CheckCircle2, XCircle, AlertCircle, Search, Filter, Plus } from 'lucide-react';
import { Button, Badge } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';

export const SahaYöneticisiExpenses: React.FC = () => {
  const { setActiveTab, showToast } = useAppContext();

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
          <button onClick={() => setActiveTab(0)} className="p-2 hover:bg-text-primary/10 rounded-full transition-colors">
            <XCircle size={24} />
          </button>
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Calculator className="text-lime-primary" />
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

      <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Aylık Toplam Gider</div>
            <div className="text-3xl font-display text-red-500">12,800 VtC</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Ödenen</div>
            <div className="text-3xl font-display text-lime-primary">11,600 VtC</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Bekleyen</div>
            <div className="text-3xl font-display text-yellow-500">1,200 VtC</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="central-card !p-6 bg-text-primary/5 border-text-primary/10">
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

          <div className="central-card !p-0 bg-text-primary/5 border-text-primary/10 overflow-hidden">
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
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

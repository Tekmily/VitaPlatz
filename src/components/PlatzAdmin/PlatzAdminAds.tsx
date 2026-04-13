import React from 'react';
import { Megaphone, PieChart, TrendingUp, Users, Target, CheckCircle2, XCircle, AlertCircle, Search, Filter, Plus, Play } from 'lucide-react';
import { Button, Badge } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export const PlatzAdminAds: React.FC = () => {
  const { setActiveTab, showToast, accentColor } = useAppContext();

  const campaigns = [
    { id: 'ad1', name: 'Bahar Turnuvası', status: 'active', reach: 12450, clicks: 850, budget: 5000, spent: 2450, ctr: '6.8%' },
    { id: 'ad2', name: 'Yeni Kort Tanıtımı', status: 'active', reach: 8200, clicks: 420, budget: 3000, spent: 1200, ctr: '5.1%' },
    { id: 'ad3', name: 'Haftalık Kampanya', status: 'paused', reach: 4500, clicks: 120, budget: 1500, spent: 1500, ctr: '2.6%' },
  ];

  return (
    <div className="h-full w-full flex flex-col">
      <div className="p-6 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Megaphone style={{ color: accentColor }} />
              Reklam Yönetimi
            </h2>
            <p className="text-xs text-text-primary/40">Platform içi reklam ve kampanyaları yönetin</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="primary" size="sm" className="gap-2" onClick={() => showToast('Yeni kampanya oluşturuldu')}>
            <Plus size={16} /> Reklam Ver
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 xl:grid-cols-4 gap-4">
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Toplam Erişim</div>
            <div className="text-3xl font-display" style={{ color: accentColor }}>45.2K</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Ort. CTR</div>
            <div className="text-3xl font-display text-cyan-400">4.8%</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Aktif Kampanya</div>
            <div className="text-3xl font-display text-yellow-500">2</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Harcanan Bütçe</div>
            <div className="text-3xl font-display" style={{ color: accentColor }}>3,650 VtC</div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-bold flex items-center gap-2 text-lg">
            <Target style={{ color: accentColor }} /> 
            Aktif Kampanyalar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {campaigns.map(ad => (
              <div key={ad.id} className="central-card !p-6 bg-text-primary/5 border-text-primary/10 hover:bg-text-primary/10 transition-all group rounded-3xl flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      ad.status === 'active' ? "text-black" : "bg-text-primary/10 text-text-primary/40"
                    )}
                    style={ad.status === 'active' ? { backgroundColor: accentColor } : {}}
                    >
                      <Megaphone size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{ad.name}</div>
                      <div className="text-[10px] text-text-primary/40 uppercase font-bold tracking-widest">ID: {ad.id}</div>
                    </div>
                  </div>
                  <Badge variant={ad.status === 'active' ? 'primary' : 'secondary'} className="text-[8px] uppercase tracking-widest">
                    {ad.status === 'active' ? 'AKTİF' : 'DURDURULDU'}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 flex-1">
                  <div className="bg-black/20 p-2 rounded-lg">
                    <div className="text-[8px] text-text-primary/40 uppercase font-bold mb-1">Erişim</div>
                    <div className="text-sm font-display">{ad.reach.toLocaleString()}</div>
                  </div>
                  <div className="bg-black/20 p-2 rounded-lg">
                    <div className="text-[8px] text-text-primary/40 uppercase font-bold mb-1">Tıklama</div>
                    <div className="text-sm font-display">{ad.clicks.toLocaleString()}</div>
                  </div>
                  <div className="bg-black/20 p-2 rounded-lg">
                    <div className="text-[8px] text-text-primary/40 uppercase font-bold mb-1">CTR</div>
                    <div className="text-sm font-display text-cyan-400">{ad.ctr}</div>
                  </div>
                  <div className="bg-black/20 p-2 rounded-lg">
                    <div className="text-[8px] text-text-primary/40 uppercase font-bold mb-1">Harcanan</div>
                    <div className="text-sm font-display" style={{ color: accentColor }}>{ad.spent} VtC</div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-text-primary/5 mt-auto">
                  <Button variant="outline" size="sm" className="flex-1 h-9 gap-2 text-[10px] uppercase tracking-widest">
                    <PieChart size={14} /> Analiz
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 h-9 gap-2 text-[10px] uppercase tracking-widest" onClick={() => showToast('Kampanya durumu güncellendi')}>
                    {ad.status === 'active' ? <XCircle size={14} /> : <Play size={14} />}
                    {ad.status === 'active' ? 'Durdur' : 'Başlat'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="central-card !p-6 bg-text-primary/5 border-text-primary/10 h-fit">
          <h3 className="font-bold mb-6 flex items-center gap-2 text-lg">
            <TrendingUp style={{ color: accentColor }} /> 
            Reklam Analizi
          </h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-text-primary/60 uppercase tracking-wider">Hedef Kitle Erişimi</span>
                <span>%85</span>
              </div>
              <div className="h-1.5 bg-text-primary/5 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: '85%', backgroundColor: accentColor }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-text-primary/60 uppercase tracking-wider">Dönüşüm Oranı</span>
                <span>%12.4</span>
              </div>
              <div className="h-1.5 bg-text-primary/5 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-400 rounded-full" style={{ width: '65%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-text-primary/60 uppercase tracking-wider">Bütçe Verimliliği</span>
                <span>%92</span>
              </div>
              <div className="h-1.5 bg-text-primary/5 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>

            <div className="pt-6 border-t border-text-primary/5">
              <div className="text-xs text-text-primary/40 mb-4 italic">
                "Bu ayki reklam performansınız geçen aya göre %15 daha verimli."
              </div>
              <Button variant="glass" size="sm" className="w-full text-[10px] uppercase tracking-widest">
                Detaylı Raporu Gör
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

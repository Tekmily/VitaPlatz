import React from 'react';
import { ArrowRightLeft, CreditCard, Building2, CheckCircle2, XCircle, AlertCircle, Search, Filter } from 'lucide-react';
import { Button, Badge, Avatar } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';

export const SahaYöneticisiTransfer: React.FC = () => {
  const { setActiveTab, showToast } = useAppContext();

  const transfers = [
    { id: 'tr1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, amount: 1500, status: 'pending', date: '2024-03-20', bank: 'Ziraat Bankası', iban: 'TR12 0001 0001 2345 6789 0123 45' },
    { id: 'tr2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, amount: 4200, status: 'pending', date: '2024-03-19', bank: 'Garanti BBVA', iban: 'TR34 0006 2000 1234 5678 9012 34' },
    { id: 'tr3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, amount: 800, status: 'completed', date: '2024-03-18', bank: 'İş Bankası', iban: 'TR56 0004 4000 9876 5432 1098 76' },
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
              <ArrowRightLeft className="text-lime-primary" />
              Bankaya Transfer
            </h2>
            <p className="text-xs text-text-primary/40">Kullanıcıların VtCoin çekim taleplerini yönetin</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter size={16} /> Filtrele
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="central-card !p-4 bg-lime-primary/10 border-lime-primary/20">
            <div className="text-xs font-bold text-lime-primary uppercase mb-1">Bekleyen Transferler</div>
            <div className="text-3xl font-display">8</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Bu Ay Tamamlanan</div>
            <div className="text-3xl font-display">124</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Toplam Transfer Tutarı</div>
            <div className="text-3xl font-display text-lime-primary">45,250 VtC</div>
          </div>
        </div>

        <div className="space-y-3">
          {transfers.map(transfer => (
            <div key={transfer.id} className="central-card !p-4 bg-text-primary/5 hover:bg-text-primary/10 transition-colors border-text-primary/5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar src={transfer.user.avatar} size="lg" />
                  <div>
                    <div className="font-bold">{transfer.user.name}</div>
                    <div className="text-xs text-text-primary/40">{transfer.date} • ID: {transfer.id}</div>
                  </div>
                </div>
                
                <div className="flex-1 px-4">
                  <div className="text-xs text-text-primary/40 uppercase font-bold mb-1">Banka Bilgileri</div>
                  <div className="text-sm flex items-center gap-2">
                    <Building2 size={14} className="text-lime-primary" />
                    {transfer.bank}
                  </div>
                  <div className="text-[10px] font-mono text-text-primary/40 mt-1">{transfer.iban}</div>
                </div>

                <div className="text-right">
                  <div className="text-xl font-display text-lime-primary mb-1">{transfer.amount} VtC</div>
                  <Badge variant={transfer.status === 'completed' ? 'primary' : 'secondary'}>
                    {transfer.status === 'completed' ? 'Tamamlandı' : 'Bekliyor'}
                  </Badge>
                </div>

                <div className="flex gap-2">
                  {transfer.status === 'pending' && (
                    <>
                      <Button variant="primary" size="sm" className="gap-2" onClick={() => showToast('Transfer onaylandı')}>
                        <CheckCircle2 size={16} /> Onayla
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2 text-red-500 hover:bg-red-500/10 border-red-500/20" onClick={() => showToast('Transfer reddedildi')}>
                        <XCircle size={16} /> Reddet
                      </Button>
                    </>
                  )}
                  <Button variant="ghost" size="sm">Detaylar</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

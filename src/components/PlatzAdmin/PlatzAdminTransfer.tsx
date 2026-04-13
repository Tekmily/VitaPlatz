import React from 'react';
import { ArrowRightLeft, CreditCard, Building2, CheckCircle2, XCircle, AlertCircle, Search, Filter } from 'lucide-react';
import { Button, Badge, Avatar } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'motion/react';

export const PlatzAdminTransfer: React.FC = () => {
  const { setActiveTab, showToast, accentColor } = useAppContext();

  const transfers = [
    { id: 'tr1', user: { name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }, amount: 1500, status: 'pending', date: '2024-03-20', bank: 'Ziraat Bankası', iban: 'TR12 0001 0001 2345 6789 0123 45' },
    { id: 'tr2', user: { name: 'Mehmet Demir', avatar: 'https://i.pravatar.cc/150?u=mehmet' }, amount: 4200, status: 'pending', date: '2024-03-19', bank: 'Garanti BBVA', iban: 'TR34 0006 2000 1234 5678 9012 34' },
    { id: 'tr3', user: { name: 'Ayşe Kaya', avatar: 'https://i.pravatar.cc/150?u=ayse' }, amount: 800, status: 'completed', date: '2024-03-18', bank: 'İş Bankası', iban: 'TR56 0004 4000 9876 5432 1098 76' },
  ];

  return (
    <div className="h-full w-full flex flex-col">
      <div className="p-6 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ArrowRightLeft style={{ color: accentColor }} />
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

      <div className="flex-1 overflow-y-auto p-6 space-y-4 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          <div className="central-card !p-4" style={{ backgroundColor: `${accentColor}1a`, borderColor: `${accentColor}33` }}>
            <div className="text-xs font-bold uppercase mb-1" style={{ color: accentColor }}>Bekleyen Transferler</div>
            <div className="text-3xl font-display">8</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Bu Ay Tamamlanan</div>
            <div className="text-3xl font-display">124</div>
          </div>
          <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10">
            <div className="text-xs font-bold text-text-primary/40 uppercase mb-1">Toplam Transfer Tutarı</div>
            <div className="text-3xl font-display" style={{ color: accentColor }}>45,250 VtC</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {transfers.map(transfer => (
            <div key={transfer.id} className="central-card !p-5 bg-text-primary/5 hover:bg-text-primary/10 transition-all border-text-primary/5 flex flex-col h-full rounded-3xl">
              <div className="flex items-center gap-4 mb-4">
                <Avatar src={transfer.user.avatar} size="lg" />
                <div>
                  <div className="font-bold text-sm">{transfer.user.name}</div>
                  <div className="text-[10px] text-text-primary/40 font-bold uppercase tracking-widest">{transfer.date} • ID: {transfer.id}</div>
                </div>
              </div>
              
              <div className="flex-1 mb-4">
                <div className="text-[10px] text-text-primary/40 uppercase font-bold mb-2 tracking-widest">Banka Bilgileri</div>
                <div className="bg-black/20 p-3 rounded-xl space-y-2">
                  <div className="text-xs flex items-center gap-2 font-bold">
                    <Building2 size={14} style={{ color: accentColor }} />
                    {transfer.bank}
                  </div>
                  <div className="text-[10px] font-mono text-text-primary/60 break-all leading-relaxed text-justify">{transfer.iban}</div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-text-primary/5 mt-auto">
                <div className="flex items-center justify-between">
                  <Badge variant={transfer.status === 'completed' ? 'primary' : 'secondary'} className="uppercase tracking-widest text-[8px]">
                    {transfer.status === 'completed' ? 'Tamamlandı' : 'Bekliyor'}
                  </Badge>
                  <div className="text-xl font-black" style={{ color: accentColor }}>{transfer.amount} VtC</div>
                </div>

                <div className="flex gap-2">
                  {transfer.status === 'pending' && (
                    <>
                      <Button variant="primary" size="sm" className="flex-1 h-10 gap-2 text-xs" onClick={() => showToast('Transfer onaylandı')}>
                        <CheckCircle2 size={16} /> Onayla
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 h-10 gap-2 text-xs text-red-500 hover:bg-red-500/10 border-red-500/20" onClick={() => showToast('Transfer reddedildi')}>
                        <XCircle size={16} /> Reddet
                      </Button>
                    </>
                  )}
                  {transfer.status === 'completed' && (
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

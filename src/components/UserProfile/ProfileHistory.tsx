import React from 'react';
import { History, CreditCard } from 'lucide-react';
import { Transaction } from '@/types';
import { cn } from '@/lib/utils';

interface ProfileHistoryProps {
  transactions: Transaction[];
  accentColor: string;
}

export const ProfileHistory: React.FC<ProfileHistoryProps> = ({ transactions, accentColor }) => {
  return (
    <div className="space-y-4 pb-20">
      <h3 className="text-lg font-bold flex items-center gap-2">
        <History size={20} style={{ color: accentColor }} />
        İşlem Geçmişi
      </h3>
      <div className="space-y-2">
        {transactions?.map((tx) => (
          <div key={tx.id} className="logo-style-card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center",
                tx.type === 'deposit' ? "" : "bg-red-500/10 text-red-500"
              )}
              style={tx.type === 'deposit' ? { backgroundColor: `${accentColor}1a`, color: accentColor } : {}}>
                {tx.type === 'deposit' ? <CreditCard size={18} /> : <History size={18} />}
              </div>
              <div>
                <div className="font-bold text-sm">{tx.description}</div>
                <div className="text-[10px] text-text-primary/40">{new Date(tx.timestamp).toLocaleDateString()}</div>
              </div>
            </div>
            <div className={cn("font-bold", tx.amount > 0 ? "" : "text-red-500")} style={tx.amount > 0 ? { color: accentColor } : {}}>
              {tx.amount > 0 ? '+' : ''}{tx.amount} VtC
            </div>
          </div>
        ))}
        {(!transactions || transactions.length === 0) && (
          <div className="text-center py-12 text-text-primary/20 italic">Henüz işlem bulunmuyor.</div>
        )}
      </div>
    </div>
  );
};

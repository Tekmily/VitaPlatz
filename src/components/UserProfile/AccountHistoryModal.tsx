import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, ArrowDownRight, ArrowUpRight, Calendar } from 'lucide-react';
import { Transaction } from '@/types';
import { useAppContext } from '@/context/AppContext';

interface AccountHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: Transaction[];
}

export const AccountHistoryModal: React.FC<AccountHistoryModalProps> = ({ isOpen, onClose, transactions }) => {
  const { accentColor } = useAppContext();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-transparent border border-white/10 rounded-3xl p-6 w-full max-w-md shadow-2xl backdrop-blur-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black uppercase tracking-widest flex items-center gap-2">
                <CreditCard size={20} style={{ color: accentColor }} />
                Hesap Geçmişi
              </h2>
              <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar">
              {transactions.length === 0 ? (
                <div className="text-center text-text-primary/40 py-8">Henüz işlem geçmişi bulunmuyor.</div>
              ) : (
                transactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map((tx) => (
                  <div key={tx.id} className="flex items-center gap-4 p-3 bg-text-primary/5 rounded-xl">
                    <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", 
                      tx.type === 'deposit' ? "bg-green-500/20 text-green-500" : 
                      tx.type === 'withdrawal' ? "bg-red-500/20 text-red-500" : "bg-blue-500/20 text-blue-500"
                    )}>
                      {tx.type === 'deposit' ? <ArrowDownRight size={18} /> : 
                       tx.type === 'withdrawal' ? <ArrowUpRight size={18} /> : <Calendar size={18} />}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm">{tx.description}</div>
                      <div className="text-[10px] text-text-primary/40">{new Date(tx.timestamp).toLocaleDateString()}</div>
                    </div>
                    <div className={cn("font-black", tx.type === 'deposit' ? "text-green-500" : "text-red-500")}>
                      {tx.type === 'deposit' ? '+' : '-'}{tx.amount} VtC
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Helper for class names
function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

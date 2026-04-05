import React from 'react';
import { motion } from 'motion/react';
import { Wallet, CreditCard, ArrowUpRight, ArrowDownLeft, Zap, Trophy, Diamond, History, Clock } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Card, Button } from './UI';
import { formatCurrency, cn } from '@/lib/utils';

export const Payment: React.FC = () => {
  const { currentUser, showToast } = useAppContext();

  return (
    <div className="max-w-4xl mx-auto py-4 px-4 space-y-8">
      {/* Wallet Header */}
      <Card className="p-6 bg-gradient-to-br from-lime-primary/20 to-cyan-500/10 border-lime-primary/30">
        <div className="flex justify-between items-start mb-8">
          <div>
            <span className="text-xs text-text-primary/40 uppercase tracking-widest font-bold">Total Balance</span>
            <h2 className="text-4xl font-display mt-1">{currentUser.VtCoinBalance} VtC</h2>
          </div>
        </div>

        <div className="flex gap-3">
          <Button className="flex-1 gap-2" onClick={() => showToast('Para yatırma ekranı yakında!')}>
            <ArrowUpRight size={18} /> Deposit
          </Button>
          <Button variant="secondary" className="flex-1 gap-2" onClick={() => showToast('Para çekme ekranı yakında!')}>
            <ArrowDownLeft size={18} /> Withdraw
          </Button>
        </div>
      </Card>

      {/* Subscription Plans */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl tracking-wider">MEMBERSHIP PLANS</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <PlanCard 
            icon={Zap} 
            name="Starter" 
            price="500" 
            features={['No Ads', 'Basic Stats', 'Community Access']} 
          />
          <PlanCard 
            icon={Trophy} 
            name="Pro Athlete" 
            price="1000" 
            active 
            features={['AI Scout', '20% Court Discount', 'Advanced Stats']} 
          />
          <PlanCard 
            icon={Diamond} 
            name="Elite Club" 
            price="2000" 
            features={['All Pro Features', 'NFT Certificate', 'VIP Support']} 
          />
        </div>
      </div>

      {/* Transaction History */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl tracking-wider">RECENT TRANSACTIONS</h3>
          <Button variant="ghost" size="sm" className="text-text-primary/40" onClick={() => showToast('Tüm işlemler')}><History size={16} className="mr-2" /> View All</Button>
        </div>
        <div className="space-y-2">
          {currentUser.transactions.map(t => (
            <TransactionItem 
              key={t.id} 
              id={t.id}
              type={t.type}
              timestamp={t.timestamp}
              icon={t.type === 'booking' ? '⚽' : '💰'} 
              name={t.description} 
              date={new Date(t.timestamp).toLocaleDateString()} 
              amount={t.amount} 
              currency="VtC" 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const PlanCard: React.FC<{ icon: any; name: string; price: string; features: string[]; active?: boolean }> = ({
  icon: Icon, name, price, features, active
}) => {
  const { showToast } = useAppContext();
  return (
    <Card className={cn('p-6 flex flex-col h-full', active && 'border-lime-primary bg-lime-primary/5')}>
      <div className={cn('w-12 h-12 cut-corner flex items-center justify-center mb-4', active ? 'bg-lime-primary text-black' : 'bg-text-primary/5 text-text-primary/60')}>
        <Icon size={24} />
      </div>
      <h4 className="text-xl font-bold mb-1">{name}</h4>
      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-2xl font-display">€{price}</span>
        <span className="text-[10px] text-text-primary/40 uppercase tracking-widest">/ month</span>
      </div>
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((f, i) => (
          <li key={i} className="text-xs text-text-primary/60 flex items-center gap-2">
            <div className="w-1 h-1 bg-lime-primary rounded-full" />
            {f}
          </li>
        ))}
      </ul>
      <Button variant={active ? 'primary' : 'secondary'} className="w-full" onClick={() => showToast(`${name} planına geçildi!`)}>
        {active ? 'Current Plan' : 'Upgrade'}
      </Button>
    </Card>
  );
};

const CountdownTimer: React.FC<{ targetDate: string }> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = React.useState<string>('');

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime() + (24 * 60 * 60 * 1000); // Mock: booking is 24h from now
      const distance = target - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft('BAŞLADI');
        return;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}s ${minutes}d ${seconds}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-1.5 px-2 py-1 bg-red-500/10 border border-red-500/20 rounded text-[10px] font-mono font-bold text-red-500">
      <Clock size={10} className="animate-pulse" />
      {timeLeft}
    </div>
  );
};

const TransactionItem: React.FC<{ icon: string; name: string; date: string; amount: number; currency: string; id?: string; type?: string; timestamp?: string }> = ({
  icon, name, date, amount, currency, id, type, timestamp
}) => {
  const { reportTransaction, t } = useAppContext();
  return (
    <div className="flex items-center justify-between p-4 glass rounded-xl cursor-pointer hover:bg-text-primary/5 transition-colors group">
      <div className="flex items-center gap-4" onClick={() => reportTransaction(id || 'unknown')}>
        <div className="w-10 h-10 glass rounded-lg flex items-center justify-center text-xl">
          {icon}
        </div>
        <div>
          <div className="text-sm font-bold flex items-center gap-2">
            {name}
            {type === 'booking' && timestamp && <CountdownTimer targetDate={timestamp} />}
          </div>
          <div className="text-[10px] text-text-primary/40 uppercase tracking-widest">{date}</div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className={cn('font-mono font-bold', amount > 0 ? 'text-lime-primary' : 'text-text-primary')}>
          {amount > 0 ? '+' : ''}{amount} {currency}
        </div>
        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 text-red-500" onClick={() => reportTransaction(id || 'unknown')}>
          {t('report_incorrect_transaction')}
        </Button>
      </div>
    </div>
  );
};

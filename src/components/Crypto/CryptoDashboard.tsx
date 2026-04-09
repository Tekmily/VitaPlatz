import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, ArrowUpRight, ArrowDownLeft, RefreshCcw, 
  TrendingUp, TrendingDown, Shield, Zap, 
  Search, Filter, ExternalLink, Copy, Check,
  ArrowRightLeft, History, PieChart, Info
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Badge } from '../ui/UI';
import { cn } from '@/lib/utils';
import { CRYPTO_ASSETS, generateWalletAddress } from '@/services/cryptoService';

export const CryptoDashboard: React.FC = () => {
  const { currentUser, showToast, accentColor } = useAppContext();
  const [activeAsset, setActiveAsset] = useState(CRYPTO_ASSETS[0]);
  const [showSwap, setShowSwap] = useState(false);
  const [copied, setCopied] = useState(false);
  const walletAddress = currentUser.cryptoWallet?.address || generateWalletAddress();

  const userAssets = CRYPTO_ASSETS.map(asset => {
    const userAsset = currentUser.cryptoWallet?.assets.find(a => a.symbol === asset.symbol);
    return {
      ...asset,
      balance: asset.symbol === 'VTC' ? currentUser.VtCoinBalance : (userAsset?.balance || 0)
    };
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    showToast('Cüzdan adresi kopyalandı!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full py-8 px-4 md:px-8 space-y-8 pb-24">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-lime-primary rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-text-primary/40 uppercase tracking-[0.3em]">Kripto Cüzdanım</span>
          </div>
          <h2 className="text-4xl font-black tracking-tighter uppercase italic">
            Dijital <span className="text-lime-primary">Varlıklar</span>
          </h2>
        </div>

        <div className="flex gap-3">
          <Button variant="glass" className="gap-2 text-[10px] font-black uppercase tracking-widest" onClick={() => setShowSwap(true)}>
            <ArrowRightLeft size={16} /> Takas Et
          </Button>
          <Button className="gap-2 text-[10px] font-black uppercase tracking-widest" onClick={() => showToast('Cüzdan Bağla')}>
            <Wallet size={16} /> Cüzdan Bağla
          </Button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wallet Balance Card */}
        <div className="lg:col-span-2 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-lime-primary/20 to-cyan-500/20 blur-2xl rounded-[2.5rem] opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="relative logo-style-card !p-8 bg-black/40 backdrop-blur-3xl border-white/10 overflow-hidden h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Toplam Varlık Değeri</span>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-5xl font-black tracking-tighter text-white">
                    $12,450.<span className="text-2xl text-white/40">85</span>
                  </h3>
                  <Badge className="bg-lime-primary/10 text-lime-primary border-lime-primary/20">
                    <TrendingUp size={12} className="mr-1" /> +12.5%
                  </Badge>
                </div>
              </div>
              <div className="w-12 h-12 bg-lime-primary/10 rounded-2xl flex items-center justify-center text-lime-primary border border-lime-primary/20">
                <PieChart size={24} />
              </div>
            </div>

            <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white/40">
                  <Shield size={16} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Cüzdan Adresi</span>
                  <span className="text-[10px] font-mono text-white/60 truncate max-w-[150px] md:max-w-xs">{walletAddress}</span>
                </div>
              </div>
              <button onClick={handleCopy} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-lime-primary">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions / Info */}
        <div className="logo-style-card !p-6 space-y-6 bg-white/5 border-white/10">
          <h4 className="text-xs font-black uppercase tracking-widest text-white/40">Hızlı İşlemler</h4>
          <div className="grid grid-cols-2 gap-3">
            <ActionButton icon={<ArrowUpRight />} label="Gönder" color="text-cyan-400" />
            <ActionButton icon={<ArrowDownLeft />} label="Al" color="text-lime-primary" />
            <ActionButton icon={<RefreshCcw />} label="Yenile" color="text-pink-500" />
            <ActionButton icon={<History />} label="Geçmiş" color="text-yellow-500" />
          </div>
          <div className="p-4 bg-lime-primary/5 rounded-2xl border border-lime-primary/10 flex gap-3">
            <Info size={16} className="text-lime-primary shrink-0" />
            <p className="text-[9px] text-lime-primary/60 leading-relaxed font-medium">
              VtCoin varlıklarınız 256-bit AES şifreleme ile korunmaktadır. Tüm işlemler blokzinciri üzerinde doğrulanır.
            </p>
          </div>
        </div>
      </div>

      {/* Asset List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black uppercase tracking-tighter italic">Varlık <span className="text-lime-primary">Listesi</span></h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
              <input type="text" placeholder="Ara..." className="bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-[10px] font-bold outline-none focus:border-lime-primary transition-all w-32 md:w-48" />
            </div>
            <Button variant="glass" size="sm" className="p-2"><Filter size={14} /></Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {userAssets.map((asset) => (
            <motion.div
              key={asset.id}
              whileHover={{ y: -5 }}
              onClick={() => setActiveAsset(asset)}
              className={cn(
                "logo-style-card !p-5 cursor-pointer transition-all border-white/5",
                activeAsset.id === asset.id ? "bg-white/10 border-lime-primary/30 shadow-lg shadow-lime-primary/5" : "bg-white/5 hover:bg-white/10"
              )}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl border border-white/10">
                  {asset.icon}
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-[10px] font-black",
                  asset.change24h > 0 ? "text-lime-primary" : "text-red-500"
                )}>
                  {asset.change24h > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {Math.abs(asset.change24h)}%
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white">{asset.name}</span>
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{asset.symbol}</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-black tracking-tighter">${asset.price.toLocaleString()}</span>
                  <span className="text-[10px] font-bold text-white/20">{asset.balance} {asset.symbol}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Swap Modal */}
      <AnimatePresence>
        {showSwap && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSwap(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md logo-style-card !p-8 bg-bg-card border-white/10 space-y-8"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black uppercase tracking-tighter italic">Hızlı <span className="text-lime-primary">Takas</span></h3>
                <button onClick={() => setShowSwap(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><RefreshCcw size={20} /></button>
              </div>

              <div className="space-y-4">
                <SwapInput label="Gönderilen" asset={userAssets[0]} amount="1000" />
                <div className="flex justify-center -my-4 relative z-10">
                  <button className="w-10 h-10 bg-lime-primary rounded-xl flex items-center justify-center text-black shadow-lg hover:rotate-180 transition-transform duration-500">
                    <ArrowDownLeft size={20} className="-rotate-45" />
                  </button>
                </div>
                <SwapInput label="Alınan" asset={userAssets[1]} amount="0.015" />
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-white/40 uppercase tracking-widest">Kur Oranı</span>
                  <span className="text-white">1 VTC = 0.000015 BTC</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-white/40 uppercase tracking-widest">İşlem Ücreti</span>
                  <span className="text-lime-primary">0.00 VTC (Ücretsiz)</span>
                </div>
              </div>

              <Button className="w-full py-6 text-xl font-black uppercase italic tracking-tighter rounded-2xl shadow-[0_20px_40px_rgba(163,230,53,0.2)]">
                TAKASI ONAYLA
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ActionButton: React.FC<{ icon: React.ReactNode; label: string; color: string }> = ({ icon, label, color }) => (
  <button className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", "bg-white/5", color)}>
      {icon}
    </div>
    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">{label}</span>
  </button>
);

const SwapInput: React.FC<{ label: string; asset: any; amount: string }> = ({ label, asset, amount }) => (
  <div className="p-5 bg-white/5 rounded-[2rem] border border-white/10 space-y-3">
    <div className="flex justify-between items-center">
      <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">{label}</span>
      <span className="text-[10px] font-bold text-white/40">Bakiye: {asset.balance} {asset.symbol}</span>
    </div>
    <div className="flex items-center justify-between gap-4">
      <input 
        type="text" 
        value={amount} 
        readOnly
        className="bg-transparent text-3xl font-black tracking-tighter text-white outline-none w-1/2" 
      />
      <div className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-xl border border-white/10">
        <span className="text-lg">{asset.icon}</span>
        <span className="text-xs font-black">{asset.symbol}</span>
      </div>
    </div>
  </div>
);

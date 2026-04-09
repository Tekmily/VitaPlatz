import { User, Transaction } from '../types';

export interface CryptoAsset {
  id: string;
  name: string;
  symbol: string;
  balance: number;
  price: number;
  change24h: number;
  icon: string;
}

export const CRYPTO_ASSETS: CryptoAsset[] = [
  { id: 'vtc', name: 'VtCoin', symbol: 'VTC', balance: 0, price: 1.25, change24h: 5.4, icon: '💎' },
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', balance: 0.045, price: 65000, change24h: -1.2, icon: '₿' },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', balance: 1.2, price: 3500, change24h: 2.8, icon: 'Ξ' },
  { id: 'sol', name: 'Solana', symbol: 'SOL', balance: 15.5, price: 145, change24h: 12.5, icon: '◎' },
];

export const getCryptoBalance = (user: User): number => {
  return user.VtCoinBalance;
};

export const simulateExchange = (from: string, to: string, amount: number) => {
  // Mock exchange logic
  return amount * 0.98; // 2% fee
};

export const generateWalletAddress = () => {
  return '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
};

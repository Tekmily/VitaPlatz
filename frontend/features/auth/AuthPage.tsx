import React from 'react';
import { motion } from 'motion/react';
import { useAuth } from '@/context/AppContext';

export const AuthPage: React.FC = () => {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-slate-900/50 backdrop-blur-3xl border border-slate-800 p-10 rounded-[2.5rem] shadow-2xl text-center space-y-8"
      >
        <div className="w-20 h-20 bg-indigo-600 rounded-3xl mx-auto flex items-center justify-center text-4xl font-black shadow-xl shadow-indigo-600/20">
          V
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">VitaPlatz</h1>
          <p className="text-slate-500">Spor tutkunlarının buluşma noktası.</p>
        </div>

        <button 
          onClick={() => login('yusuf@example.com')}
          className="w-full bg-white text-slate-950 font-black py-4 rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98] shadow-lg flex items-center justify-center gap-3"
        >
          Google ile Devam Et
        </button>

        <p className="text-slate-600 text-xs px-8">
          Devam ederek Kullanım Koşulları ve Gizlilik Politikamızı kabul etmiş olursunuz.
        </p>
      </motion.div>
    </div>
  );
};

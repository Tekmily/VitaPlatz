import React from 'react';
import { motion } from 'motion/react';
import { useData } from '@/context/AppContext';

export const SportsHubPage: React.FC = () => {
  const { courts, clubs } = useData();

  return (
    <div className="space-y-12">
      {/* Hero Header */}
      <section className="relative h-64 rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-900 to-slate-900 flex items-center px-12 border border-slate-800">
        <div className="relative z-10 space-y-4 max-w-lg">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold tracking-tight"
          >
            Sahanı Ayırt, <br/> Maçını Yap.
          </motion.h1>
          <p className="text-slate-400 text-lg">En iyi Padbol ve Futbol sahaları VitaPlatz'da senin için hazır.</p>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/3" />
      </section>

      {/* Popular Courts */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold">Popüler Sahalar</h2>
            <p className="text-slate-500">Çevrendeki en yüksek puanlı sahalar.</p>
          </div>
          <button className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors">Tümünü gör</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courts.map((court, idx) => (
            <motion.div
              key={court.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all cursor-pointer group"
            >
              <div className="h-48 relative">
                <img src={court.image} alt={court.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-indigo-400">
                  {court.type}
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg">{court.name}</h3>
                  <div className="flex items-center text-yellow-500 gap-1 font-bold">
                    <span>★</span>
                    <span className="text-sm">{court.rating}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-sm">₺{court.pricePerHour}/saat</span>
                  <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                    Rezervasyon
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

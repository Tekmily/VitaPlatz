import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, ChevronRight, BookOpen, MessageCircle, Shield, CreditCard, User, HelpCircle, ExternalLink, PlayCircle } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Input } from '../ui/UI';
import { cn } from '@/lib/utils';

const FAQ_ITEMS = [
  {
    category: 'Genel',
    icon: HelpCircle,
    questions: [
      { q: 'Platz nedir?', a: 'Platz, spor tutkunlarını bir araya getiren, saha kiralama, takım kurma ve sporcu bulma süreçlerini kolaylaştıran bir sosyal spor platformudur.' },
      { q: 'Nasıl üye olabilirim?', a: 'Uygulamayı indirip Google hesabınızla veya e-posta adresinizle saniyeler içinde üye olabilirsiniz.' },
    ]
  },
  {
    category: 'Kiralama & Ödeme',
    icon: CreditCard,
    questions: [
      { q: 'Nasıl saha kiralayabilirim?', a: 'Sahalar sekmesinden dilediğiniz sahayı seçip, uygun saat ve pozisyonu belirleyerek VtCoin ile kiralama yapabilirsiniz.' },
      { q: 'VtCoin nedir?', a: 'VtCoin, Platz ekosisteminde kullanılan dijital para birimidir. Bakiye yükleyerek tüm kiralama ve satın alma işlemlerinde kullanabilirsiniz.' },
    ]
  },
  {
    category: 'Takımlar & Sosyal',
    icon: User,
    questions: [
      { q: 'Takım nasıl kurabilirim?', a: 'Takımlar sekmesinden "Takım Oluştur" butonuna tıklayarak kendi takımınızı kurabilir ve arkadaşlarınızı davet edebilirsiniz.' },
      { q: 'Saha arkadaşı nasıl bulurum?', a: 'Eksik kadrosu olan sahaları filtreleyerek veya kendi kiraladığınız sahaya "Saha Arkadaşı Bul" diyerek yeni insanlarla tanışabilirsiniz.' },
    ]
  }
];

export const HelpCenter: React.FC = () => {
  const { accentColor, setActiveOverlay } = useAppContext();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="modal-content max-w-2xl h-[90vh] flex flex-col overflow-hidden"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 15%, var(--bg-card))` }}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: accentColor }}>
              <HelpCircle size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic tracking-tight">Yardım Merkezi</h2>
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Size nasıl yardımcı olabiliriz?</p>
            </div>
          </div>
          <button 
            onClick={() => setActiveOverlay(null)}
            className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search Section */}
        <div className="p-8 bg-black/10 border-b border-white/5">
          <div className="relative max-w-md mx-auto">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Sorun veya konu ara..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white outline-none transition-all focus:border-white/20 placeholder:text-white/20"
              style={{ '--focus-border': accentColor } as any}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-8">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button className="logo-style-card flex flex-col items-center text-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                <PlayCircle size={24} />
              </div>
              <div className="text-xs font-bold uppercase tracking-widest">Eğitim Videoları</div>
            </button>
            <button 
              className="logo-style-card flex flex-col items-center text-center gap-3 group"
              onClick={() => setActiveOverlay('feedback')}
            >
              <div className="w-12 h-12 rounded-2xl bg-lime-primary/20 flex items-center justify-center text-lime-primary group-hover:scale-110 transition-transform">
                <MessageCircle size={24} />
              </div>
              <div className="text-xs font-bold uppercase tracking-widest">Bize Yazın</div>
            </button>
            <button className="logo-style-card flex flex-col items-center text-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
                <Shield size={24} />
              </div>
              <div className="text-xs font-bold uppercase tracking-widest">Güvenlik Rehberi</div>
            </button>
          </div>

          {/* FAQ Sections */}
          <div className="space-y-6">
            <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] px-2">Sıkça Sorulan Sorular</h3>
            <div className="space-y-4">
              {FAQ_ITEMS.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex items-center gap-2 px-2">
                    <section.icon size={14} style={{ color: accentColor }} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">{section.category}</span>
                  </div>
                  <div className="space-y-2">
                    {section.questions.map((q, qIdx) => (
                      <motion.div 
                        key={qIdx}
                        className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden"
                      >
                        <button 
                          className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                          onClick={() => setActiveCategory(activeCategory === `${idx}-${qIdx}` ? null : `${idx}-${qIdx}`)}
                        >
                          <span className="text-sm font-bold text-white/90">{q.q}</span>
                          <ChevronRight 
                            size={16} 
                            className={cn("text-white/20 transition-transform", activeCategory === `${idx}-${qIdx}` ? "rotate-90" : "")} 
                          />
                        </button>
                        <AnimatePresence>
                          {activeCategory === `${idx}-${qIdx}` && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="px-4 pb-4"
                            >
                              <p className="text-xs text-white/40 leading-relaxed border-t border-white/5 pt-3">
                                {q.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* External Links */}
          <div className="pt-8 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href="#" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all group">
              <div className="flex items-center gap-3">
                <BookOpen size={18} className="text-white/40 group-hover:text-white" />
                <span className="text-xs font-bold">Kullanım Koşulları</span>
              </div>
              <ExternalLink size={14} className="text-white/20" />
            </a>
            <a href="#" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all group">
              <div className="flex items-center gap-3">
                <Shield size={18} className="text-white/40 group-hover:text-white" />
                <span className="text-xs font-bold">Gizlilik Politikası</span>
              </div>
              <ExternalLink size={14} className="text-white/20" />
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-black/20 border-t border-white/5 text-center">
          <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest mb-4">Hala yardıma mı ihtiyacınız var?</p>
          <Button 
            variant="primary" 
            className="w-full py-4 font-black uppercase tracking-widest italic"
            style={{ backgroundColor: accentColor }}
            onClick={() => setActiveOverlay('feedback')}
          >
            MÜŞTERİ HİZMETLERİNE BAĞLAN
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

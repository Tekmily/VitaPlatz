import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ShieldCheck, Zap, Crown, Award, ChevronRight, Loader2, Play, Target, Shield, Sparkles } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { MEMBERSHIP_TIERS, TierConfig } from '@/constants/membership';
import { useMembershipStore } from '@/features/membership/store/useMembershipStore';
import { cn } from '@/lib/utils';
import { Button } from '../ui/UI';

export const MembershipOverlay: React.FC = () => {
  const { setActiveSheet, setActiveOverlay, currentUser, updateCurrentUser, t, accentColor } = useAppContext();
  const { upgrade, isProcessing } = useMembershipStore();
  const [selectedTier, setSelectedTier] = useState<TierConfig>(
    MEMBERSHIP_TIERS.find(t => t.tier === (currentUser.membershipTier || 'Standart')) || MEMBERSHIP_TIERS[1]
  );

  const handleUpgrade = async () => {
    if (selectedTier.tier === currentUser.membershipTier) return;
    
    await upgrade(selectedTier.tier);
    updateCurrentUser({ membershipTier: selectedTier.tier });
    setActiveOverlay('none');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl" 
        onClick={() => setActiveOverlay('none')} 
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-4xl bg-[#0A0A0A] border border-white/10 rounded-[32px] overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex flex-col md:flex-row h-[90vh] md:h-auto max-h-[850px]"
      >
        {/* Close Button */}
        <button 
          onClick={() => setActiveOverlay('none')}
          className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all border border-white/10 hover:scale-105 active:scale-95"
        >
          <X size={20} />
        </button>

        {/* Left Side: Tier Selection */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto no-scrollbar border-b md:border-b-0 md:border-r border-white/10 bg-black/40">
          <div className="mb-10">
            <h2 className="text-3xl font-black uppercase tracking-tighter italic mb-2">VITA <span style={{ color: accentColor }}>HUB</span></h2>
            <p className="text-white/40 text-sm font-medium">Potansiyelini serbest bırakmak için doğru planı seç.</p>
          </div>

          <div className="grid gap-4">
            {MEMBERSHIP_TIERS.map((tier) => {
              const isActivePlan = currentUser.membershipTier === tier.tier;
              const isSelected = selectedTier.tier === tier.tier;
              
              // Define deluxe background gradients based on the club status tier
              let metallicBackground = "bg-[#141414] border-white/5";
              if (tier.tier === 'Elit') {
                metallicBackground = isSelected 
                  ? "bg-[#111111] border-amber-500/50 shadow-[0_10px_30px_rgba(245,158,11,0.2)]" 
                  : "bg-black/50 border-[#D4AF37]/20 hover:border-[#D4AF37]/45 hover:bg-[#D4AF37]/5";
              } else if (tier.tier === 'Profesyonel') {
                metallicBackground = isSelected 
                  ? "bg-[#111111] border-blue-500/50 shadow-[0_10px_30px_rgba(59,130,246,0.2)]" 
                  : "bg-black/50 border-blue-500/10 hover:border-blue-500/30 hover:bg-blue-500/5";
              } else {
                metallicBackground = isSelected 
                  ? "bg-white/10 border-white/25 shadow-lg" 
                  : "bg-white/5 border-white/5 hover:border-white/15";
              }

              return (
                <button
                  key={tier.tier}
                  onClick={() => setSelectedTier(tier)}
                  className={cn(
                    "relative p-6 rounded-3xl border transition-all text-left group overflow-hidden",
                    metallicBackground
                  )}
                >
                  {tier.tier === 'Elit' && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black text-[9px] font-black px-4 py-1.5 rounded-bl-xl uppercase tracking-widest flex items-center gap-1 shadow-md animate-pulse">
                      <Crown size={10} />
                      PRESTİJ ELİT
                    </div>
                  )}

                  {tier.tier === 'Profesyonel' && (
                    <div className="absolute top-0 right-0 bg-blue-500 text-white text-[9px] font-black px-4 py-1 rounded-bl-xl uppercase tracking-widest">
                      EN POPÜLER
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className={cn(
                      "text-sm font-black uppercase tracking-widest italic flex items-center gap-2", 
                      tier.tier === 'Elit' ? "text-[#D4AF37] font-sans" : tier.color
                    )}>
                      {tier.tier === 'Elit' && <Crown size={14} className="text-[#D4AF37]" />}
                      {tier.tier} {!isActivePlan && isSelected && '✓'}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black">{tier.price}</span>
                      <span className="text-[10px] text-white/40 font-bold uppercase">{tier.period}</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-white/60 mb-2 leading-relaxed">{tier.description}</p>
                  
                  {isActivePlan && (
                    <div className={cn(
                      "flex items-center gap-2 text-[9px] font-black uppercase tracking-widest mt-2",
                      tier.tier === 'Elit' ? "text-[#D4AF37]" : "text-lime-primary"
                    )}>
                      <ShieldCheck size={14} />
                      Şu Anki Planın (Aktif Üyelik)
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Features & Action */}
        <div className="flex-1 p-6 md:p-10 bg-black/20 flex flex-col">
          <div className="flex-1 overflow-y-auto no-scrollbar mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/5 rounded-2xl">
                {selectedTier.tier === 'Standart' && <Zap className="text-white/60" />}
                {selectedTier.tier === 'Profesyonel' && <ShieldCheck className="text-blue-400" />}
                {selectedTier.tier === 'Elit' && <Crown className="text-[#D4AF37]" />}
              </div>
              <div>
                <h3 className="text-xl font-bold" style={selectedTier.tier === 'Elit' ? { color: '#D4AF37' } : {}}>{selectedTier.tier} Avantajları</h3>
                <p className="text-xs text-white/40">Seçtiğiniz plandaki tüm ayrıcalıklar</p>
              </div>
            </div>

            <div className="space-y-4">
              {selectedTier.benefits.map((benefit) => (
                <div 
                  key={benefit.id} 
                  className={cn(
                    "flex items-start gap-4 transition-opacity",
                    !benefit.available && "opacity-20"
                  )}
                >
                  <div className="mt-1">
                    {benefit.available ? (
                      <Check size={16} className="text-lime-primary" />
                    ) : (
                      <X size={16} className="text-white/20" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white/90">{benefit.label}</span>
                      {benefit.limit && (
                        <span className="bg-white/10 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest text-[#ffffff66]">
                          {benefit.limit}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10">
            <Button
              variant="primary"
              className="w-full h-16 rounded-2xl text-lg font-black uppercase tracking-widest italic flex items-center justify-center gap-3"
              style={{ 
                backgroundColor: isProcessing ? '#ffffff1a' : (selectedTier.tier === currentUser.membershipTier ? '#ffffff1a' : selectedTier.accentColor), 
                color: selectedTier.tier === currentUser.membershipTier ? 'gray' : 'black' 
              }}
              onClick={handleUpgrade}
              disabled={isProcessing || selectedTier.tier === currentUser.membershipTier}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="animate-spin" />
                  İŞLENİYOR...
                </>
              ) : selectedTier.tier === currentUser.membershipTier ? (
                'AKTİF PLAN'
              ) : (
                <>
                  {selectedTier.tier === 'Standart' ? 'ÜCRETSİZ DEVAM ET' : `${selectedTier.tier}'A GEÇ`}
                  <ChevronRight size={20} />
                </>
              )}
            </Button>
            <p className="text-[10px] text-white/20 text-center mt-4 uppercase font-bold tracking-widest">
              İstediğin zaman iptal edebilirsin. Güvenli ödeme.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

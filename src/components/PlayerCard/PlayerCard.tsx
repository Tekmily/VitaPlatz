import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, Zap, Target, Shield, Activity, Brain, Flame, Crown, Trophy, Lock, Heart, Award, Sparkles } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '../ui/UI';
import { SPORT_ROLES } from '@/constants/roles';

interface PlayerCardProps {
  user: any;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ user }) => {
  const { accentColor, showToast, setActiveOverlay, setPendingStoryMedia } = useAppContext();
  const [isFlipped, setIsFlipped] = useState(false);
  
  const overall = user.level === 'PRO' ? 92 : user.level === 'AMATEUR' ? 75 : 85;
  const stats = {
    PAC: Math.floor(overall * 0.95), // Pace/Speed
    SHO: Math.floor(overall * 0.88), // Shooting/Scoring
    PAS: Math.floor(overall * 0.92), // Passing/Assist
    DRI: Math.floor(overall * 0.90), // Dribbling/Technique
    DEF: Math.floor(overall * 0.70), // Defense
    PHY: Math.floor(overall * 0.85), // Physical/Stamina
  };

  const roleInfo = SPORT_ROLES[user.branch as keyof typeof SPORT_ROLES]?.find(r => r.name === user.sportRole);
  const tier = user.membershipTier || 'Standart';

  // Customized backgrounds and accents for Elite, Pro, and Standard tiers
  const getCardStyle = () => {
    switch (tier) {
      case 'Elit':
        return {
          background: 'linear-gradient(135deg, #121212 0%, #2a220e 40%, #0a0a0a 100%)',
          borderColor: '#D4AF37',
          shadow: '0 25px 60px -10px rgba(212, 175, 55, 0.45)',
          glow: 'rgba(212, 175, 55, 0.1)',
          labelColor: 'text-[#D4AF37]',
          buttonStyle: { background: 'linear-gradient(to right, #D4AF37, #F3E5AB)', color: 'black' }
        };
      case 'Profesyonel':
        return {
          background: 'linear-gradient(135deg, #15202B 0%, #1c3249 50%, #0F172A 100%)',
          borderColor: '#60A5FA',
          shadow: '0 25px 60px -10px rgba(96, 165, 250, 0.35)',
          glow: 'rgba(96, 165, 250, 0.1)',
          labelColor: 'text-blue-400',
          buttonStyle: { background: 'linear-gradient(to right, #3B82F6, #60A5FA)', color: 'white' }
        };
      default:
        return {
          background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
          borderColor: 'rgba(255, 255, 255, 0.15)',
          shadow: '0 20px 40px -10px rgba(0, 0, 0, 0.5)',
          glow: 'transparent',
          labelColor: 'text-white/60',
          buttonStyle: { backgroundColor: accentColor, color: 'black' }
        };
    }
  };

  const cardStyle = getCardStyle();

  const handleShare = () => {
    showToast('Oyuncu lisans kartınız hikayeye eklendi! 🏆✈️');
    setPendingStoryMedia('https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80');
    setActiveOverlay('story-create');
  };

  return (
    <div className="flex flex-col items-center justify-center p-2 sm:p-4">
      {/* 3D Interactive Perspective Area */}
      <div className="perspective-1000 w-72 h-[430px]" onClick={() => setIsFlipped(!isFlipped)}>
        <motion.div 
          initial={{ rotateY: -15, scale: 0.95, opacity: 0 }}
          animate={{ rotateY: isFlipped ? 180 : 0, scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.03, rotateY: isFlipped ? 175 : 5, y: -8 }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="relative w-full h-full rounded-3xl preserve-3d cursor-pointer select-none transition-shadow"
          style={{
            borderColor: cardStyle.borderColor,
            borderWidth: '2px',
            boxShadow: cardStyle.shadow,
          }}
        >
          {/* FRONT SIDE */}
          <div className="absolute inset-0 backface-hidden rounded-3xl p-5 flex flex-col justify-between overflow-hidden">
            {/* Shimmer reflection effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none z-10" />

            {/* Glowing auroras under Elite profiles */}
            {tier === 'Elit' && (
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#D4AF37]/10 rounded-full blur-[40px] pointer-events-none z-0" />
            )}
            
            {/* Holographic Watermark Badge */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center z-0">
              {tier === 'Elit' ? <Crown size={220} /> : <Trophy size={220} />}
            </div>

            {/* Header: Rating & Brand */}
            <div className="flex justify-between items-start z-10 relative">
              <div className="flex flex-col leading-none">
                <span className="text-4xl font-black italic tracking-tighter text-white">{overall}</span>
                <span className="text-[10px] font-black tracking-widest mt-0.5" style={{ color: tier === 'Elit' ? '#D4AF37' : accentColor }}>
                  {tier === 'Elit' ? 'ELIT ATHLETE' : 'PRO RANK'}
                </span>
                <span className="text-[8px] font-bold text-white/50 tracking-widest mt-1">
                  SYS ID-#{user.id?.substring(0, 5).toUpperCase() || 'VT7'}
                </span>
              </div>

              {/* Verified Shield / Metallic Crest */}
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl">{roleInfo?.emoji || '⚽'}</span>
                  {tier === 'Elit' ? (
                    <div className="w-[24px] h-[24px] rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F3E5AB] flex items-center justify-center text-black shadow-lg">
                      <Crown size={12} strokeWidth={2.5} />
                    </div>
                  ) : user.isVerified ? (
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white shadow-lg">
                      ✓
                    </div>
                  ) : (
                    <div className="w-5 h-5 bg-white/10 rounded-full flex items-center justify-center text-[10px] text-white/50">
                      ★
                    </div>
                  )}
                </div>
                <span className="text-[9px] font-black uppercase text-white/40 tracking-widest mt-1">
                  {user.branch?.substring(0, 8) || 'SPORTS'}
                </span>
              </div>
            </div>

            {/* Player Main Figure Avatar */}
            <div className="relative h-44 flex justify-center items-end z-0 my-2">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-36 h-36 object-cover rounded-2xl border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.6)] position-center relative z-0"
                style={{ 
                  maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)', 
                  WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)' 
                }}
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Bottom Metadata Panel */}
            <div className="bg-black/40 backdrop-blur-md rounded-2xl p-3 border border-white/5 z-10">
              <h2 className="text-base font-black italic uppercase tracking-wider text-white text-center border-b border-white/10 pb-1.5 mb-2 truncate">
                {user.name}
              </h2>
              
              <div className="grid grid-cols-3 gap-y-1 my-1">
                <div className="flex flex-col items-center">
                  <span className="text-xs font-black text-white">{stats.PAC}</span>
                  <span className="text-[8px] font-black text-white/40 tracking-widest uppercase">HIZ</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs font-black text-white">{stats.DRI}</span>
                  <span className="text-[8px] font-black text-white/40 tracking-widest uppercase">TEK</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs font-black text-white">{stats.SHO}</span>
                  <span className="text-[8px] font-black text-white/40 tracking-widest uppercase">ŞUT</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs font-black text-white">{stats.DEF}</span>
                  <span className="text-[8px] font-black text-white/40 tracking-widest uppercase">DEF</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs font-black text-white">{stats.PAS}</span>
                  <span className="text-[8px] font-black text-white/40 tracking-widest uppercase">PAS</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs font-black text-white">{stats.PHY}</span>
                  <span className="text-[8px] font-black text-white/40 tracking-widest uppercase">FİZ</span>
                </div>
              </div>
            </div>

            {/* Gold Leaf footer detail */}
            <div className="flex justify-between items-center text-[7px] text-white/30 font-bold uppercase tracking-[0.2em] pt-1 z-10">
              <span>VitaPlatz Athletic Passport</span>
              <span>VERIFIED 2026</span>
            </div>
          </div>

          {/* BACK SIDE (LICENSE AND ABILITIES DETAILS) */}
          <div className="absolute inset-0 backface-hidden rounded-3xl p-6 flex flex-col justify-between overflow-hidden bg-[#0a0a0a]" style={{ transform: 'rotateY(180deg)' }}>
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex items-center justify-center z-0">
              <Award size={200} />
            </div>

            <div className="border-b border-white/10 pb-3 z-10">
              <div className="flex items-center gap-2 mb-1">
                <Crown size={14} className="text-[#D4AF37]" />
                <span className="text-[9px] font-black tracking-widest text-white/45 uppercase">LİSANS DOKÜMANI</span>
              </div>
              <h3 className="text-sm font-black text-white uppercase italic tracking-tighter">HOLO-CARD AKTİF SİSTEM</h3>
            </div>

            <div className="space-y-3 flex-1 justify-center flex flex-col z-10 text-left my-2">
              <div className="space-y-1 bg-white/5 p-2 rounded-xl border border-white/5">
                <div className="text-[8px] font-black text-white/40 uppercase tracking-widest leading-none">KURUMSAL ORTAKLIK</div>
                <div className="text-xs font-bold text-white">TÜRKİYE AMATÖR SPOR FEDERASYONU</div>
              </div>

              <div className="space-y-1 bg-white/5 p-2 rounded-xl border border-white/5">
                <div className="text-[8px] font-black text-white/40 uppercase tracking-widest leading-none">ÜYELİK STATUSÜ</div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-black uppercase text-white" style={tier === 'Elit' ? { color: '#D4AF37' } : tier === 'Profesyonel' ? { color: '#60A5FA' } : {}}>
                    {tier} Üyelik
                  </span>
                  {tier === 'Elit' && <span className="text-[9px] text-[#D4AF37] animate-pulse">👑 ACTIVE LOUNGE</span>}
                </div>
              </div>

              <div className="space-y-1 bg-white/5 p-2 rounded-xl border border-white/5">
                <div className="text-[8px] font-black text-white/40 uppercase tracking-widest leading-none">AI SCOUT NOTU</div>
                <div className="flex items-end gap-1.5 pt-0.5">
                  <span className="text-base font-black italic text-white">{overall}/100</span>
                  <span className="text-[9px] text-lime-primary bg-lime-primary/10 px-1.5 py-0.5 rounded uppercase font-black tracking-widest" style={{ color: tier === 'Elit' ? '#D4AF37' : accentColor, backgroundColor: tier === 'Elit' ? 'rgba(212,175,55,0.1)' : undefined }}>
                    {overall >= 90 ? 'A+' : overall >= 80 ? 'A' : 'B'} SINIFI
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 z-10">
              <p className="text-[8px] text-white/40 leading-relaxed uppercase font-bold text-center">
                Kartı arkaya döndürmek için dokunun.<br/>
                Sistem doğrulama şifresi: VT-2026-XPL
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex gap-2.5 mt-8 w-full justify-center">
        <Button 
          variant="secondary"
          className="gap-2 font-black text-[10px] uppercase tracking-widest shadow-md cut-corner-sm h-10 px-4 active:scale-95"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <Sparkles size={12} />
          {isFlipped ? 'Ön Yüzü Göster' : 'Abilities & Lisans'}
        </Button>
        
        <Button 
          variant="primary" 
          className="gap-2 font-black text-[10px] uppercase tracking-widest shadow-lg cut-corner h-10 px-5 active:scale-95 border-none"
          style={cardStyle.buttonStyle}
          onClick={handleShare}
        >
          <Share2 size={12} />
          Hikayede Paylaş
        </Button>
      </div>
    </div>
  );
};

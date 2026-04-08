import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowLeft, Eye, EyeOff, Info, AlertCircle, CheckCircle2, Palette, Sparkles, Camera, Image as ImageIcon } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Input } from './ui/UI';
import { cn } from '@/lib/utils';
import { DEMO_USERS } from '@/types';

const BACKGROUND_IMAGES = [
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1920&q=80', // Football
  'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1920&q=80', // Basketball
  'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1920&q=80', // Tennis
  'https://images.unsplash.com/photo-1530541930197-ff16ac968b0e?auto=format&fit=crop&w=1920&q=80', // Swimming
  'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1920&q=80', // MMA
  'https://images.unsplash.com/photo-1552674605-db6ffd4faceb?auto=format&fit=crop&w=1920&q=80', // Running
];

import { SPORTS_DATA, THEME_COLORS } from '@/constants';

export const Auth: React.FC = () => {
  const { setIsAuthenticated, setCurrentUser, setAccentColor, accentColor } = useAppContext();
  const [showSplash, setShowSplash] = useState(true);
  const [step, setStep] = useState<'login' | 'register-1' | 'register-2' | 'register-3' | 'register-4' | 'forgot-password'>('login');
  const [bgIndex, setBgIndex] = useState(0);
  const [rememberMe, setRememberMe] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [isResetSent, setIsResetSent] = useState(false);
  
  // Form state
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPassInfo, setShowPassInfo] = useState(false);
  const [branch, setBranch] = useState('');
  const [level, setLevel] = useState('');
  const [avatar, setAvatar] = useState('');
  const [cover, setCover] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [sportSearch, setSportSearch] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [termsType, setTermsType] = useState<'terms' | 'privacy'>('terms');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex(prev => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: '', color: 'bg-transparent' };
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) return { score, label: 'Zayıf', color: 'bg-red-500', hex: '#ef4444' };
    if (score <= 4) return { score, label: 'Orta', color: 'bg-yellow-500', hex: '#eab308' };
    return { score, label: 'Güçlü', color: 'bg-lime-primary', hex: accentColor };
  };

  const passStrength = getPasswordStrength(password);

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Ad Soyad gereklidir';
    if (!username.trim()) newErrors.username = 'Kullanıcı adı gereklidir';
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Geçerli bir e-posta girin';
    if (password.length < 8) newErrors.password = 'Şifre en az 8 karakter olmalıdır';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Şifreler eşleşmiyor';
    if (!acceptTerms) newErrors.terms = 'Kullanım koşullarını kabul etmelisiniz';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep1 = () => {
    if (validateStep1()) {
      setStep('register-2');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const credentials: Record<string, string> = {
      'yusuftekmil@vitaplatz.app': 'vita123',
      'admin@vitaplatz.app': 'admin123',
      'owner@vitaplatz.app': 'owner123',
      'user@vitaplatz.app': 'user123'
    };

    if (credentials[email] === password) {
      // Find corresponding user in DEMO_USERS
      const user = DEMO_USERS.find(u => {
        if (email === 'yusuftekmil@vitaplatz.app') return u.username === 'yusuftekmil';
        if (email === 'admin@vitaplatz.app') return u.role === 'admin';
        if (email === 'owner@vitaplatz.app') return u.role === 'owner';
        return u.role === 'user';
      });
      if (user) setCurrentUser(user);
      setIsAuthenticated(true);
    } else {
      alert('Invalid credentials. Check the test accounts below.');
    }
  };

  const completeRegistration = () => {
    setIsAuthenticated(true);
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-bg-primary flex flex-col items-center justify-center z-50">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div 
            className="w-24 h-24 cut-corner flex items-center justify-center font-display text-6xl text-black mb-6 relative overflow-hidden"
            style={{ backgroundColor: accentColor, boxShadow: `0 0 50px ${accentColor}4D` }}
          >
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            V
          </div>
          <h1 className="font-display text-4xl tracking-[0.3em] text-text-primary mb-8">VITAPLATZ</h1>
          
          <div className="w-48 h-1 bg-text-primary/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full"
              style={{ backgroundColor: accentColor }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-bg-primary flex flex-col items-center justify-center p-4 z-50 overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={bgIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img 
              src={BACKGROUND_IMAGES[bgIndex]} 
              alt="Background" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex items-center justify-center gap-3 mb-12">
          <motion.div 
            initial={{ rotate: -10 }}
            animate={{ rotate: 0 }}
            className="w-10 h-10 cut-corner flex items-center justify-center font-display text-2xl text-black shadow-lg"
            style={{ backgroundColor: accentColor, boxShadow: `0 10px 20px ${accentColor}33` }}
          >
            V
          </motion.div>
          <span className="font-display text-2xl tracking-wider">
            <span style={{ color: accentColor }}>VITA</span>
            <span className="text-white">PLATZ</span>
          </span>
        </div>

        <AnimatePresence mode="wait">
          {step === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6 central-card bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl"
            >
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-2 text-white">Hoş Geldiniz</h2>
                  <p className="text-white/60 text-sm">Hesabınıza erişmek için bilgilerinizi girin</p>
                </div>
                <div>
                  <Input 
                    type="text" 
                    placeholder="Kullanıcı adı, e-posta veya telefon" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 text-xs"
                  />
                </div>
                <div className="space-y-2">
                  <div className="relative">
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="Şifrenizi girin" 
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 pr-12 text-xs"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <button 
                        type="button"
                        onClick={() => setShowPassInfo(!showPassInfo)}
                        className="text-white/40 hover:text-lime-primary transition-colors"
                      >
                        <AlertCircle size={18} />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-white/40 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Password Info Tooltip */}
                  <AnimatePresence>
                    {showPassInfo && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-lime-primary/10 border border-lime-primary/20 rounded-xl p-3 text-[10px] text-lime-primary leading-tight overflow-hidden"
                      >
                        <p className="font-bold mb-1 flex items-center gap-1">
                          <Info size={10} /> Güvenli Şifre Rehberi:
                        </p>
                        <ul className="list-disc list-inside space-y-0.5 opacity-80">
                          <li>En az 8 karakter uzunluğunda olmalı</li>
                          <li>Büyük ve küçük harf içermeli</li>
                          <li>En az bir rakam bulunmalı</li>
                          <li>Özel karakter (!, @, #, vb.) kullanılmalı</li>
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Strength Indicator */}
                  {password && (
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] px-1">
                        <span className="text-white/40 uppercase font-black tracking-widest">Güvenlik: {passStrength.label}</span>
                        <span className="text-white/40 font-bold">{passStrength.score}/5</span>
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <div 
                            key={i} 
                            className="h-full flex-1 transition-all duration-500"
                            style={{ backgroundColor: i < passStrength.score ? passStrength.hex : "rgba(255,255,255,0.05)" }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <button 
                      type="button"
                      onClick={() => setRememberMe(!rememberMe)} 
                      className="w-4 h-4 rounded border flex items-center justify-center transition-all"
                      style={{ 
                        backgroundColor: rememberMe ? accentColor : 'rgba(255,255,255,0.05)',
                        borderColor: rememberMe ? accentColor : 'rgba(255,255,255,0.1)'
                      }}
                    >
                      {rememberMe && <div className="w-2 h-2 bg-black rounded-sm" />}
                    </button>
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest cursor-pointer" onClick={() => setRememberMe(!rememberMe)}>Beni Hatırla</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setStep('forgot-password')}
                    className="text-[10px] font-bold uppercase tracking-widest hover:underline"
                    style={{ color: accentColor }}
                  >
                    Şifremi Unuttum
                  </button>
                </div>

                <Button type="submit" className="w-full py-4 text-lg shadow-xl" style={{ backgroundColor: accentColor, boxShadow: `0 10px 30px ${accentColor}44` }}>Giriş Yap</Button>
              </form>

              <div className="text-center mt-6">
                <span className="text-white/60 text-sm">Hesabınız yok mu? </span>
                <button onClick={() => setStep('register-1')} className="font-bold text-sm hover:underline" style={{ color: accentColor }}>Hesap Oluştur</button>
              </div>

              <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5">
                <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-3">Test Hesapları</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-white/40">Kullanıcı: yusuftekmil@vitaplatz.app</span>
                    <span className="font-bold" style={{ color: accentColor }}>vita123</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-white/40">Admin: admin@vitaplatz.app</span>
                    <span className="font-bold" style={{ color: accentColor }}>admin123</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'forgot-password' && (
            <motion.div
              key="forgot"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6 central-card bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setStep('login')} className="w-8 h-8 text-black cut-corner flex items-center justify-center hover:scale-105 transition-transform" style={{ backgroundColor: accentColor }}>
                  <ArrowLeft size={16} />
                </button>
                <h2 className="text-xl font-bold text-white">Şifremi Unuttum</h2>
              </div>

              {!isResetSent ? (
                <div className="space-y-6">
                  <p className="text-white/60 text-xs leading-relaxed">
                    E-posta adresinizi girin, size şifrenizi sıfırlamanız için bir bağlantı gönderelim.
                  </p>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">E-posta Adresi</label>
                    <Input 
                      type="email" 
                      placeholder="ornek@vitaplatz.app" 
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                      className="bg-white/5 border-white/10 text-white text-xs" 
                    />
                  </div>
                  <Button 
                    onClick={() => {
                      if (forgotEmail) setIsResetSent(true);
                    }} 
                    className="w-full py-4 text-lg shadow-xl"
                    style={{ backgroundColor: accentColor, boxShadow: `0 10px 30px ${accentColor}44` }}
                    disabled={!forgotEmail}
                  >
                    Sıfırlama Bağlantısı Gönder
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-6 py-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${accentColor}33`, color: accentColor }}
                  >
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Bağlantı Gönderildi!</h3>
                  <p className="text-white/60 text-xs leading-relaxed">
                    <span className="font-bold" style={{ color: accentColor }}>{forgotEmail}</span> adresine şifre sıfırlama talimatlarını gönderdik. Lütfen gelen kutunuzu kontrol edin.
                  </p>
                  <Button onClick={() => setStep('login')} variant="outline" className="w-full py-4">
                    Giriş Ekranına Dön
                  </Button>
                </div>
              )}
            </motion.div>
          )}

          {step === 'register-1' && (
            <motion.div
              key="reg1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 central-card bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setStep('login')} className="w-8 h-8 text-black cut-corner flex items-center justify-center hover:scale-105 transition-transform" style={{ backgroundColor: accentColor }}>
                  <ArrowLeft size={16} />
                </button>
                <div className="flex-1">
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full" style={{ backgroundColor: accentColor, width: '25%' }} />
                  </div>
                </div>
                <span className="text-xs font-bold text-white/40">1/3</span>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-1 text-white">Hesap Oluştur</h2>
                <p className="text-white/60 text-xs">Spor dünyasına adım atın</p>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar pr-1">
                {/* Profile & Cover Photo Upload */}
                <div className="relative mb-8">
                  {/* Cover Photo */}
                  <div 
                    className="h-24 rounded-xl bg-white/5 border border-white/10 overflow-hidden relative group cursor-pointer flex items-center justify-center"
                    onClick={() => {
                      const randomImage = ['1574629810360-7efbbe195018', '1504450758481-7338eba7524a', '1595435934249-5df7ed86e1c0'][Math.floor(Math.random() * 3)];
                      setCover(`https://images.unsplash.com/photo-${randomImage}?auto=format&fit=crop&w=1200&q=80`);
                    }}
                  >
                    {cover ? (
                      <img src={cover} alt="Cover" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-white/40 group-hover:text-white/60 transition-colors">
                        <ImageIcon size={20} />
                        <span className="text-[8px] uppercase font-black tracking-widest">Kapak Fotoğrafı</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-xs font-bold text-white">Değiştir</span>
                    </div>
                  </div>

                  {/* Avatar */}
                  <div 
                    className="absolute -bottom-6 left-4 w-16 h-16 rounded-full border-4 border-bg-primary bg-white/10 overflow-hidden group cursor-pointer flex items-center justify-center shadow-xl"
                    onClick={() => setAvatar(`https://i.pravatar.cc/150?u=${Math.random()}`)}
                  >
                    {avatar ? (
                      <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <Camera size={20} className="text-white/40 group-hover:text-white/60 transition-colors" />
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera size={16} className="text-white" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1 mt-8">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Ad Soyad</label>
                  <Input 
                    type="text" 
                    placeholder="Örn: Yusuf Tekmil" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className={cn("bg-white/5 border-white/10 text-white text-xs", errors.name && "border-red-500/50")} 
                  />
                  {errors.name && <p className="text-[10px] text-red-500 ml-1">{errors.name}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Kullanıcı Adı</label>
                  <Input 
                    type="text" 
                    placeholder="yusuftekmil" 
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className={cn("bg-white/5 border-white/10 text-white text-xs", errors.username && "border-red-500/50")} 
                  />
                  {errors.username && <p className="text-[10px] text-red-500 ml-1">{errors.username}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Biyografi</label>
                  <Input 
                    type="text" 
                    placeholder="Kendinizden kısaca bahsedin..." 
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    className="bg-white/5 border-white/10 text-white text-xs" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Konum</label>
                  <Input 
                    type="text" 
                    placeholder="Örn: İstanbul, Türkiye" 
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="bg-white/5 border-white/10 text-white text-xs" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">E-posta</label>
                  <Input 
                    type="email" 
                    placeholder="ornek@vitaplatz.app" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={cn("bg-white/5 border-white/10 text-white text-xs", errors.email && "border-red-500/50")} 
                  />
                  {errors.email && <p className="text-[10px] text-red-500 ml-1">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Şifre</label>
                  <div className="relative">
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="••••••••" 
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className={cn("bg-white/5 border-white/10 text-white pr-12 text-xs", errors.password && "border-red-500/50")}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <button 
                        type="button"
                        onClick={() => setShowPassInfo(!showPassInfo)}
                        className="text-white/40 hover:text-lime-primary transition-colors"
                      >
                        <AlertCircle size={18} />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-white/40 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  {errors.password && <p className="text-[10px] text-red-500 ml-1">{errors.password}</p>}
                  
                  {password && (
                    <div className="space-y-1 mt-2">
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <div 
                            key={i} 
                            className="h-full flex-1 transition-all duration-500"
                            style={{ backgroundColor: i < passStrength.score ? passStrength.hex : "rgba(255,255,255,0.05)" }}
                          />
                        ))}
                      </div>
                      <div className="flex justify-between items-center text-[9px] px-1">
                        <span className="text-white/40 uppercase font-black tracking-widest">{passStrength.label}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Şifre Tekrar</label>
                  <Input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    className={cn("bg-white/5 border-white/10 text-white text-xs", errors.confirmPassword && "border-red-500/50")}
                  />
                  {errors.confirmPassword && <p className="text-[10px] text-red-500 ml-1">{errors.confirmPassword}</p>}
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setAcceptTerms(!acceptTerms)}
                    className="w-5 h-5 rounded border flex items-center justify-center transition-colors shrink-0 mt-0.5"
                    style={{ 
                      backgroundColor: acceptTerms ? accentColor : 'rgba(255,255,255,0.05)',
                      borderColor: acceptTerms ? accentColor : 'rgba(255,255,255,0.1)'
                    }}
                  >
                    {acceptTerms && <div className="w-2.5 h-2.5 bg-black rounded-sm" />}
                  </button>
                  <p className="text-[10px] text-white/40 leading-relaxed">
                    <button 
                      type="button" 
                      onClick={() => { setTermsType('terms'); setShowTermsModal(true); }}
                      className="text-white/60 hover:text-white underline decoration-white/30 underline-offset-2 transition-colors"
                    >
                      Kullanım Koşulları
                    </button>
                    {' '}ve{' '}
                    <button 
                      type="button" 
                      onClick={() => { setTermsType('privacy'); setShowTermsModal(true); }}
                      className="text-white/60 hover:text-white underline decoration-white/30 underline-offset-2 transition-colors"
                    >
                      Gizlilik Politikası
                    </button>
                    'nı okudum ve kabul ediyorum.
                  </p>
                </div>
                {errors.terms && <p className="text-[10px] text-red-500 ml-1">{errors.terms}</p>}
              </div>

              <div className="space-y-4 pt-2">
                <Button onClick={handleNextStep1} className="w-full py-4 text-lg shadow-xl" style={{ backgroundColor: accentColor, boxShadow: `0 10px 30px ${accentColor}44` }}>Devam Et</Button>
                <div className="text-center">
                  <span className="text-white/40 text-xs">Zaten hesabınız var mı? </span>
                  <button onClick={() => setStep('login')} className="font-bold text-xs hover:underline" style={{ color: accentColor }}>Giriş Yap</button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'register-2' && (
            <motion.div
              key="reg2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 central-card bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setStep('register-1')} className="w-8 h-8 text-black cut-corner flex items-center justify-center hover:scale-105 transition-transform" style={{ backgroundColor: accentColor }}>
                  <ArrowLeft size={16} />
                </button>
                <div className="flex-1">
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full" style={{ backgroundColor: accentColor, width: '50%' }} />
                  </div>
                </div>
                <span className="text-xs font-bold text-white/40">2/4</span>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-1 text-white">Spor Branşınız</h2>
                <p className="text-white/60 text-xs">Ana spor dalınızı seçin</p>
              </div>

              <div className="space-y-4">
                <Input 
                  type="text" 
                  placeholder="Spor ara..." 
                  value={sportSearch}
                  onChange={e => setSportSearch(e.target.value)}
                  className="bg-white/5 border-white/10 text-white text-xs"
                />

                <div className="max-h-[350px] overflow-y-auto no-scrollbar pr-1">
                  <div className="grid grid-cols-2 gap-3">
                    {SPORTS_DATA.filter(s => s.name.toLowerCase().includes(sportSearch.toLowerCase())).map(sport => (
                      <div 
                        key={sport.id}
                        onClick={() => setBranch(sport.id as any)}
                        className={cn(
                          'relative aspect-video rounded-xl overflow-hidden cursor-pointer transition-all duration-300 group',
                          branch === sport.id ? 'ring-2 ring-offset-2 ring-offset-black/40 scale-[1.02] shadow-xl' : 'hover:scale-[1.02]'
                        )}
                        style={{ 
                          '--tw-ring-color': branch === sport.id ? accentColor : 'transparent',
                          boxShadow: branch === sport.id ? `0 10px 20px ${accentColor}33` : 'none'
                        } as React.CSSProperties}
                      >
                        <img src={sport.image} alt={sport.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className={cn(
                          "absolute inset-0 transition-colors duration-300",
                          branch === sport.id ? "bg-black/20" : "bg-black/60 group-hover:bg-black/40"
                        )} />
                        
                        <div className="absolute inset-0 p-3 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <span className="text-2xl drop-shadow-md">{sport.emoji}</span>
                            {branch === sport.id && (
                              <div className="w-4 h-4 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: accentColor }}>
                                <CheckCircle2 size={10} className="text-black" />
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="text-[8px] uppercase font-black tracking-widest text-white/80 drop-shadow-md">Branş</span>
                            <h3 className="text-xs font-bold text-white truncate w-full drop-shadow-md">{sport.name}</h3>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Button 
                onClick={() => setStep('register-3')} 
                disabled={!branch}
                className="w-full py-4 text-lg mt-6 shadow-xl"
                style={{ backgroundColor: accentColor, boxShadow: `0 10px 30px ${accentColor}44` }}
              >
                Devam Et
              </Button>
            </motion.div>
          )}

          {step === 'register-3' && (
            <motion.div
              key="reg3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 central-card bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setStep('register-2')} className="w-8 h-8 text-black cut-corner flex items-center justify-center hover:scale-105 transition-transform" style={{ backgroundColor: accentColor }}>
                  <ArrowLeft size={16} />
                </button>
                <div className="flex-1">
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full" style={{ backgroundColor: accentColor, width: '75%' }} />
                  </div>
                </div>
                <span className="text-xs font-bold text-white/40">3/4</span>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-1 text-white">Yetenek Seviyesi</h2>
                <p className="text-white/60 text-xs">Uzmanlığınızı nasıl değerlendirirsiniz?</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'Beginner', label: 'Başlangıç', desc: 'Kuralları öğreniyorum' },
                  { id: 'Intermediate', label: 'Orta', desc: 'Düzenli oynuyorum' },
                  { id: 'Advanced', label: 'İleri', desc: 'Rekabetçi seviyedeyim' },
                  { id: 'Professional', label: 'Profesyonel', desc: 'Lisanslı sporcuyum' },
                  { id: 'Elite', label: 'Elit', desc: 'En üst düzeydeyim' }
                ].map((l, i) => (
                  <Button 
                    key={l.id}
                    onClick={() => setLevel(l.id)}
                    variant={level === l.id ? 'primary' : 'secondary'}
                    className={cn(
                      'w-full p-4 h-auto flex items-center justify-between bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300',
                      level === l.id ? 'border-transparent text-black shadow-lg scale-[1.02]' : 'text-white'
                    )}
                    style={{ 
                      backgroundColor: level === l.id ? accentColor : 'rgba(255,255,255,0.05)',
                      boxShadow: level === l.id ? `0 10px 20px ${accentColor}33` : 'none'
                    }}
                  >
                    <div className="text-left">
                      <span className="text-sm font-bold block">{l.label}</span>
                      <span className={cn("text-[10px] opacity-60", level === l.id ? "text-black" : "text-white")}>{l.desc}</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, j) => (
                        <div 
                          key={j} 
                          className="w-2 h-4 rounded-sm" 
                          style={{ backgroundColor: j <= i ? (level === l.id ? 'black' : accentColor) : 'rgba(255,255,255,0.1)' }} 
                        />
                      ))}
                    </div>
                  </Button>
                ))}
              </div>
              <Button 
                onClick={() => setStep('register-4')} 
                disabled={!level}
                className="w-full py-4 text-lg mt-6 shadow-xl"
                style={{ backgroundColor: accentColor, boxShadow: `0 10px 30px ${accentColor}44` }}
              >
                Devam Et
              </Button>
            </motion.div>
          )}

          {step === 'register-4' && (
            <motion.div
              key="reg4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 central-card bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setStep('register-3')} className="w-8 h-8 text-black cut-corner flex items-center justify-center hover:scale-105 transition-transform" style={{ backgroundColor: accentColor }}>
                  <ArrowLeft size={16} />
                </button>
                <div className="flex-1">
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full" style={{ backgroundColor: accentColor, width: '100%' }} />
                  </div>
                </div>
                <span className="text-xs font-bold text-white/40">4/4</span>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-1 text-white">Kişiselleştirme</h2>
                <p className="text-white/60 text-xs">Uygulama temanızı seçin</p>
              </div>

              <div className="grid grid-cols-5 gap-3">
                {THEME_COLORS.map(color => (
                  <button
                    key={color.color}
                    onClick={() => setAccentColor(color.color)}
                    className={cn(
                      "aspect-square rounded-xl border-2 transition-all flex items-center justify-center relative group",
                      accentColor === color.color ? "border-white scale-110 shadow-lg" : "border-transparent hover:scale-105 hover:border-white/20"
                    )}
                    style={{ backgroundColor: color.color }}
                  >
                    {accentColor === color.color && (
                      <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                    )}
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-white/60">
                      {color.name}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-12 p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${accentColor}33`, color: accentColor }}
                >
                  <Palette size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Görünüm Hazır!</div>
                  <div className="text-[10px] text-white/40 leading-tight">Seçtiğiniz renk tüm arayüze anında uygulandı.</div>
                </div>
              </div>

              <Button 
                onClick={completeRegistration} 
                className="w-full py-4 text-lg mt-6 shadow-xl flex items-center justify-center gap-2"
                style={{ backgroundColor: accentColor, boxShadow: `0 10px 30px ${accentColor}44` }}
              >
                <Sparkles size={20} /> Maceraya Başla
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Terms and Privacy Modal */}
        <AnimatePresence>
          {showTermsModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowTermsModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onClick={e => e.stopPropagation()}
                className="w-full max-w-2xl bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
              >
                <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/20">
                  <h2 className="text-xl font-bold text-white">
                    {termsType === 'terms' ? 'Kullanım Koşulları' : 'Gizlilik Politikası'}
                  </h2>
                  <button 
                    onClick={() => setShowTermsModal(false)}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <span className="text-white/60 text-lg leading-none">&times;</span>
                  </button>
                </div>
                
                <div className="p-6 overflow-y-auto no-scrollbar flex-1 text-sm text-white/70 space-y-6">
                  {termsType === 'terms' ? (
                    <>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">1. Taraflar ve Kapsam</h3>
                        <p>İşbu Kullanım Koşulları ("Sözleşme"), VitaPlatz platformunu ("Platform") kullanan kullanıcılar ("Kullanıcı") ile Platform'u işleten şirket ("Şirket") arasındaki hukuki ilişkiyi düzenler. Platform'a kayıt olarak veya Platform'u kullanarak, bu Sözleşme'nin tüm şartlarını kabul etmiş sayılırsınız.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">2. Hizmetlerin Tanımı</h3>
                        <p>Platform, spor tesisleri, antrenörler ve kullanıcıları bir araya getiren bir rezervasyon ve yönetim sistemidir. Şirket, sunulan hizmetlerin kesintisiz olacağını garanti etmez ve sistem üzerinde önceden haber vermeksizin değişiklik yapma hakkını saklı tutar.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">3. Kullanıcı Yükümlülükleri</h3>
                        <p>Kullanıcı, kayıt sırasında verdiği bilgilerin doğru ve güncel olduğunu taahhüt eder. Hesap güvenliğinden tamamen Kullanıcı sorumludur. Platform üzerinden yapılan rezervasyonların iptal ve iade koşulları, ilgili tesisin veya antrenörün belirlediği politikalara tabidir.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">4. Fikri Mülkiyet Hakları</h3>
                        <p>Platform'da yer alan tüm içerik, tasarım, logo ve yazılım Şirket'in mülkiyetindedir. İzinsiz kopyalanamaz, çoğaltılamaz veya dağıtılamaz.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">5. Sorumluluğun Sınırlandırılması</h3>
                        <p>Şirket, Platform'un kullanımı sırasında doğabilecek doğrudan veya dolaylı zararlardan, veri kayıplarından veya hizmet kesintilerinden sorumlu tutulamaz. Spor aktiviteleri sırasındaki fiziksel yaralanma veya zararlardan tamamen Kullanıcı sorumludur.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">6. Uyuşmazlıkların Çözümü</h3>
                        <p>İşbu Sözleşme'den doğabilecek her türlü uyuşmazlığın çözümünde Türkiye Cumhuriyeti kanunları uygulanacak olup, İstanbul Mahkemeleri ve İcra Daireleri yetkilidir.</p>
                      </section>
                    </>
                  ) : (
                    <>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">1. Veri Sorumlusu</h3>
                        <p>VitaPlatz olarak, kişisel verilerinizin güvenliğine ve gizliliğine büyük önem veriyoruz. Bu politika, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında verilerinizin nasıl işlendiğini açıklar.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">2. Toplanan Veriler</h3>
                        <p>Platform'a kayıt olurken ve kullanırken adınız, e-posta adresiniz, telefon numaranız, spor tercihleriniz, rezervasyon geçmişiniz ve cihaz bilgileriniz toplanabilir.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">3. Verilerin İşlenme Amacı</h3>
                        <p>Kişisel verileriniz; hizmetlerimizi sunmak, rezervasyon işlemlerini gerçekleştirmek, kullanıcı deneyimini iyileştirmek, güvenlik sağlamak ve yasal yükümlülüklerimizi yerine getirmek amacıyla işlenmektedir.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">4. Verilerin Paylaşımı</h3>
                        <p>Verileriniz, yalnızca rezervasyon yaptığınız tesisler veya antrenörler ile hizmetin ifası amacıyla paylaşılır. Yasal zorunluluklar dışında üçüncü şahıslarla ticari amaçla paylaşılmaz.</p>
                      </section>
                      <section>
                        <h3 className="text-white font-bold mb-2 text-base">5. Kullanıcı Hakları</h3>
                        <p>KVKK Madde 11 uyarınca; verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini talep etme, silinmesini isteme ve işlenmesine itiraz etme haklarına sahipsiniz.</p>
                      </section>
                    </>
                  )}
                </div>

                <div className="p-6 border-t border-white/10 bg-black/20 flex gap-4">
                  <Button 
                    onClick={() => setShowTermsModal(false)}
                    variant="outline"
                    className="flex-1 py-4"
                  >
                    Kapat
                  </Button>
                  <Button 
                    onClick={() => {
                      setAcceptTerms(true);
                      setShowTermsModal(false);
                    }}
                    className="flex-1 py-4 shadow-xl"
                    style={{ backgroundColor: accentColor, boxShadow: `0 10px 30px ${accentColor}44` }}
                  >
                    Okudum, Kabul Ediyorum
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

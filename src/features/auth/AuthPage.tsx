import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth, useSettings, useAppContext } from '@/context/AppContext';
import { getImage } from '@/services/videoService';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { ForgotPasswordForm } from './components/ForgotPasswordForm';
import { authService } from './services/auth.service';

const INITIAL_BACKGROUND_IMAGES = [
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1920&q=80',
];

export const AuthPage: React.FC = () => {
  const { login } = useAuth();
  const { accentColor } = useSettings();
  const { showToast } = useAppContext();
  
  const [step, setStep] = useState<'login' | 'register' | 'forgot'>('login');
  const [backgroundImages, setBackgroundImages] = useState<string[]>(INITIAL_BACKGROUND_IMAGES);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const fetchBgs = async () => {
      const themes = ['football match', 'basketball game', 'tennis court'];
      const results = await Promise.all(themes.map(t => getImage(t)));
      const valid = results.filter(Boolean) as string[];
      if (valid.length > 0) setBackgroundImages(valid);
    };
    fetchBgs();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex(prev => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [backgroundImages.length]);

  const handleSuccess = () => {
    // AuthStore içindeki isAuthenticated değiştiği için 
    // App.tsx otomatik olarak SportsHub'a yönlendirecektir.
    console.log('Login success handled at UI level');
  };

  return (
    <div className="fixed inset-0 bg-bg-primary flex flex-col items-center justify-center p-4 z-50 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={bgIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            {backgroundImages[bgIndex] && (
              <img src={backgroundImages[bgIndex]} alt="Bg" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            )}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex items-center justify-center gap-3 mb-12">
          <div 
            className="w-10 h-10 cut-corner flex items-center justify-center font-display text-2xl text-black shadow-lg"
            style={{ backgroundColor: accentColor }}
          >
            V
          </div>
          <span className="font-display text-2xl tracking-wider">
            <span style={{ color: accentColor }}>VITA</span>
            <span className="text-white">PLATZ</span>
          </span>
        </div>

        <AnimatePresence mode="wait">
          {step === 'login' && (
            <LoginForm 
              onSuccess={handleSuccess}
              onRegister={() => setStep('register')}
              onForgotPassword={() => setStep('forgot')}
              accentColor={accentColor}
              showToast={showToast}
            />
          )}

          {step === 'register' && (
            <RegisterForm 
              onSuccess={handleSuccess}
              onLogin={() => setStep('login')}
              accentColor={accentColor}
              showToast={showToast}
            />
          )}

          {step === 'forgot' && (
            <ForgotPasswordForm 
              onBack={() => setStep('login')}
              accentColor={accentColor}
              showToast={showToast}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

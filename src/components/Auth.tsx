import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from './UI';
import { cn } from '@/lib/utils';
import { DEMO_USERS } from '@/types';

export const Auth: React.FC = () => {
  const { setIsAuthenticated, setCurrentUser } = useAppContext();
  const [showSplash, setShowSplash] = useState(true);
  const [step, setStep] = useState<'login' | 'register-1' | 'register-2' | 'register-3'>('login');
  
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [branch, setBranch] = useState('');
  const [level, setLevel] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const credentials: Record<string, string> = {
      'admin@vitaplatz.app': 'admin123',
      'owner@vitaplatz.app': 'owner123',
      'user@vitaplatz.app': 'user123'
    };

    if (credentials[email] === password) {
      // Find corresponding user in DEMO_USERS
      const user = DEMO_USERS.find(u => {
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
          <div className="w-24 h-24 bg-lime-primary cut-corner flex items-center justify-center font-display text-6xl text-black mb-6">
            V
          </div>
          <h1 className="font-display text-4xl tracking-widest text-text-primary mb-8">VITAPLATZ</h1>
          
          <div className="w-48 h-1 bg-text-primary/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-lime-primary"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-bg-primary flex flex-col items-center justify-center p-4 z-50">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="w-10 h-10 bg-lime-primary cut-corner flex items-center justify-center font-display text-2xl text-black">
            V
          </div>
          <span className="font-display text-2xl tracking-wider">VITAPLATZ</span>
        </div>

        <AnimatePresence mode="wait">
          {step === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
                <p className="text-text-primary/60 text-sm">Enter your details to access your account</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input 
                    type="email" 
                    placeholder="Email (test@vitaplatz.app)" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-3 text-text-primary outline-none focus:border-lime-primary transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="password" 
                    placeholder="Password (vita123)" 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-3 text-text-primary outline-none focus:border-lime-primary transition-colors"
                  />
                </div>
                <Button type="submit" className="w-full py-4 text-lg">Sign In</Button>
              </form>

              <div className="text-center mt-6">
                <span className="text-text-primary/60 text-sm">Don't have an account? </span>
                <button onClick={() => setStep('register-1')} className="text-lime-primary font-bold text-sm">Create Account</button>
              </div>

              <div className="mt-8 p-4 bg-text-primary/5 border border-text-primary/10 rounded-2xl">
                <h3 className="text-xs font-bold text-text-primary/40 uppercase tracking-widest mb-3">Test Accounts</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-text-primary/60">Admin: admin@vitaplatz.app</span>
                    <span className="text-lime-primary">admin123</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-text-primary/60">Owner: owner@vitaplatz.app</span>
                    <span className="text-lime-primary">owner123</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-text-primary/60">User: user@vitaplatz.app</span>
                    <span className="text-lime-primary">user123</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'register-1' && (
            <motion.div
              key="reg1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setStep('login')} className="w-8 h-8 glass rounded-full flex items-center justify-center">
                  <ArrowLeft size={16} />
                </button>
                <div className="flex-1">
                  <div className="h-1 bg-text-primary/10 rounded-full overflow-hidden">
                    <div className="h-full bg-lime-primary w-1/3" />
                  </div>
                </div>
                <span className="text-xs font-bold text-text-primary/40">1/3</span>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">Create Account</h2>
                <p className="text-text-primary/60 text-sm">Let's get started with your basic info</p>
              </div>

              <div className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-3 text-text-primary outline-none focus:border-lime-primary" />
                <input type="email" placeholder="Email" className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-3 text-text-primary outline-none focus:border-lime-primary" />
                <input type="password" placeholder="Password" className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-3 text-text-primary outline-none focus:border-lime-primary" />
                <Button onClick={() => setStep('register-2')} className="w-full py-4 text-lg mt-4">Continue</Button>
              </div>
            </motion.div>
          )}

          {step === 'register-2' && (
            <motion.div
              key="reg2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setStep('register-1')} className="w-8 h-8 glass rounded-full flex items-center justify-center">
                  <ArrowLeft size={16} />
                </button>
                <div className="flex-1">
                  <div className="h-1 bg-text-primary/10 rounded-full overflow-hidden">
                    <div className="h-full bg-lime-primary w-2/3" />
                  </div>
                </div>
                <span className="text-xs font-bold text-text-primary/40">2/3</span>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">Your Sport</h2>
                <p className="text-text-primary/60 text-sm">Select your primary sport branch</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {['Football', 'Basketball', 'Tennis', 'Swimming', 'MMA', 'Running'].map(b => (
                  <button 
                    key={b}
                    onClick={() => setBranch(b)}
                    className={cn(
                      'p-4 rounded-xl border transition-all text-left font-bold',
                      branch === b ? 'bg-lime-primary/20 border-lime-primary text-lime-primary' : 'bg-text-primary/5 border-text-primary/10 text-text-primary hover:bg-text-primary/10'
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <Button 
                onClick={() => setStep('register-3')} 
                disabled={!branch}
                className="w-full py-4 text-lg mt-6"
              >
                Continue
              </Button>
            </motion.div>
          )}

          {step === 'register-3' && (
            <motion.div
              key="reg3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setStep('register-2')} className="w-8 h-8 glass rounded-full flex items-center justify-center">
                  <ArrowLeft size={16} />
                </button>
                <div className="flex-1">
                  <div className="h-1 bg-text-primary/10 rounded-full overflow-hidden">
                    <div className="h-full bg-lime-primary w-full" />
                  </div>
                </div>
                <span className="text-xs font-bold text-text-primary/40">3/3</span>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">Skill Level</h2>
                <p className="text-text-primary/60 text-sm">How would you rate your expertise?</p>
              </div>

              <div className="space-y-3">
                {['Beginner', 'Intermediate', 'Advanced', 'Professional', 'Elite'].map((l, i) => (
                  <button 
                    key={l}
                    onClick={() => setLevel(l)}
                    className={cn(
                      'w-full p-4 rounded-xl border transition-all flex items-center justify-between',
                      level === l ? 'bg-lime-primary/20 border-lime-primary text-lime-primary' : 'bg-text-primary/5 border-text-primary/10 text-text-primary hover:bg-text-primary/10'
                    )}
                  >
                    <span className="font-bold">{l}</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, j) => (
                        <div key={j} className={cn('w-2 h-4 rounded-sm', j <= i ? (level === l ? 'bg-lime-primary' : 'bg-text-primary/40') : 'bg-text-primary/10')} />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
              <Button 
                onClick={completeRegistration} 
                disabled={!level}
                className="w-full py-4 text-lg mt-6"
              >
                Complete Profile
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

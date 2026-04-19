import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Camera, Bell, Shield, ChevronRight, Check, AlertCircle } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '../ui/UI';
import { cn } from '@/lib/utils';

export const PermissionPrompt: React.FC = () => {
  const { 
    permissions, 
    requestPermission, 
    isAuthenticated, 
    activePermissionRequest, 
    setActivePermissionRequest,
    hasBeenDismissedPermissions: hasBeenDismissed,
    setHasBeenDismissedPermissions: setHasBeenDismissed
  } = useAppContext();
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);

  const steps = [
    {
      id: 'location',
      title: 'Konum İzni',
      description: 'Yakındaki sahaları ve maçları bulabilmeniz için konumunuza ihtiyacımız var.',
      icon: MapPin,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      id: 'camera',
      title: 'Kamera İzni',
      description: 'Profil fotoğrafı çekmek ve AI Scout analizleri için kameranızı kullanıyoruz.',
      icon: Camera,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      id: 'notifications',
      title: 'Bildirim İzni',
      description: 'Rezervasyon hatırlatmaları ve önemli güncellemelerden anında haberdar olun.',
      icon: Bell,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10'
    }
  ];

  useEffect(() => {
    if (activePermissionRequest !== 'none') {
      const index = steps.findIndex(s => s.id === activePermissionRequest);
      if (index !== -1) {
        setStep(index);
        setShow(true);
      }
    }
  }, [activePermissionRequest]);

  useEffect(() => {
    // Show initial prompt if authenticated and any permission is still in 'prompt' state
    // But only if we are not in a specific request and haven't dismissed it yet
    if (isAuthenticated && activePermissionRequest === 'none' && !hasBeenDismissed) {
      const needsPermission = 
        permissions.location === 'prompt' || 
        permissions.camera === 'prompt' || 
        permissions.notifications === 'prompt';
      
      if (needsPermission) {
        setShow(true);
      }
    }
  }, [isAuthenticated, permissions, activePermissionRequest, hasBeenDismissed]);

  const handleRequest = async () => {
    const currentStep = steps[step];
    await requestPermission(currentStep.id as any);
    
    if (activePermissionRequest !== 'none') {
      setShow(false);
      setActivePermissionRequest('none');
    } else if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setShow(false);
      setHasBeenDismissed(true);
    }
  };

  const handleSkip = () => {
    if (activePermissionRequest !== 'none') {
      setShow(false);
      setActivePermissionRequest('none');
    } else if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setShow(false);
      setHasBeenDismissed(true);
    }
  };

  if (!show) return null;

  const currentStep = steps[step];
  const Icon = currentStep.icon;
  const status = permissions[currentStep.id as keyof typeof permissions];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="w-full max-w-md bg-bg-primary rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl"
        >
          {/* Header */}
          <div className="p-8 pb-0 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-lime-primary/10 flex items-center justify-center mb-6">
              <Shield size={32} className="text-lime-primary" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-widest mb-2">Deneyimi Başlat</h2>
            <p className="text-text-primary/60 text-sm">Uygulamanın tüm özelliklerini kullanabilmek için aşağıdaki izinleri onaylamanız önerilir.</p>
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {steps.map((_, i) => (
              <div 
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === step ? "w-8 bg-lime-primary" : "w-2 bg-white/10"
                )}
              />
            ))}
          </div>

          {/* Current Step Content */}
          <div className="p-8">
            <motion.div
              key={step}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-white/5 rounded-3xl p-6 border border-white/5"
            >
              <div className="flex items-start gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0", currentStep.bgColor)}>
                  <Icon size={24} className={currentStep.color} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{currentStep.title}</h3>
                  <p className="text-sm text-text-primary/60 leading-relaxed">{currentStep.description}</p>
                </div>
              </div>

              {status !== 'prompt' && (
                <div className={cn(
                  "mt-4 flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-xl",
                  status === 'granted' ? "bg-lime-primary/10 text-lime-primary" : "bg-red-500/10 text-red-500"
                )}>
                  {status === 'granted' ? <Check size={14} /> : <AlertCircle size={14} />}
                  {status === 'granted' ? 'İzin Verildi' : 'İzin Reddedildi'}
                </div>
              )}
            </motion.div>
          </div>

          {/* Actions */}
          <div className="p-8 pt-0 flex flex-col gap-3">
            <Button 
              variant="primary" 
              className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-sm"
              onClick={handleRequest}
            >
              {status === 'prompt' ? 'İzin Ver' : 'Sonraki'}
            </Button>
            
            {/* Allow All Button */}
            {step === 0 && (
              <Button 
                variant="secondary" 
                className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-sm bg-white/5 hover:bg-white/10"
                onClick={async () => {
                  for (const s of steps) {
                    if (permissions[s.id as keyof typeof permissions] === 'prompt') {
                      await requestPermission(s.id as any);
                    }
                  }
                  setShow(false);
                  setHasBeenDismissed(true);
                }}
              >
                Tümüne İzin Ver
              </Button>
            )}

            <button 
              onClick={handleSkip}
              className="w-full py-4 text-xs font-bold text-text-primary/40 hover:text-text-primary transition-colors uppercase tracking-widest"
            >
              Şimdi Değil
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

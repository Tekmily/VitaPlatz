/**
 * PURPOSE:
 * Yapay zeka destekli performans analizi, sanal rehberlik ve istatistiksel verileri sunan bileşen.
 * 
 * WHY:
 * Kullanıcıların spor performanslarını detaylı grafiklerle (Radar, Bar, Line chart) incelemesini,
 * Sanal Koç'tan sesli/yazılı taktikler almasını ve gelişimlerini takip etmesini sağlar.
 * 
 * HOW:
 * - `recharts` kütüphanesi ile performans verilerini (radarData, performanceData) görselleştirir.
 * - `SpeechSynthesisUtterance` API'sini kullanarak Sanal Koç'un (Virtual Coach) sesli geri bildirim vermesini sağlar.
 * - Kamera izni (`permissions.camera`) gerektirir, izin yoksa uyarı (`PermissionWarning`) gösterir.
 * - Kullanıcının branşına ve seviyesine göre analizleri filtreleme arayüzü sunar.
 * 
 * CONTEXT:
 * Kullanıcı profilindeki "AI Scout" sekmesinden veya ana menüden erişilebilir.
 */
import React from 'react';
import { motion } from 'motion/react';
import { X, Brain, Activity, Target, Zap, Shield, Download, Mic, MicOff, Volume2, VolumeX, Play, Pause, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, AlertCircle, CheckCircle2, Crown, Lock as LucideLock, Settings2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area, LineChart, Line, ComposedChart } from 'recharts';
import { Button, Input, Badge, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';
import { AnimatePresence } from 'motion/react';
import { hasMembershipFeature, isPro, isElite } from '@/constants/membership';

import { useUIStore } from '@/store/useUIStore';

const MembershipLock: React.FC<{ tierRequired: string; message?: string }> = ({ tierRequired, message }) => {
  const { setActiveOverlay } = useUIStore();
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-bg-primary/90 backdrop-blur-md rounded-3xl border border-white/10 group-hover:border-white/20 transition-all overflow-hidden">
      <div className="p-4 bg-lime-primary/20 rounded-full mb-4 animate-bounce">
        <Crown size={32} className="text-lime-primary" />
      </div>
      <h4 className="text-lg font-black uppercase tracking-widest mb-2 italic">{tierRequired} Gerekli</h4>
      <p className="text-sm text-text-primary/60 mb-6 max-w-xs">{message || `Bu özelliği açmak için ${tierRequired} üyeliğine yükselmelisiniz.`}</p>
      <Button 
        variant="primary" 
        onClick={() => setActiveOverlay('membership')}
        className="bg-lime-primary text-black font-black uppercase tracking-widest px-8"
      >
        Yükselt
      </Button>
    </div>
  );
};


const COACH_TIPS = [
  "Başını dik tut, sahayı gör!",
  "Sol ayağına odaklan, dengeyi sağla.",
  "Nefes alışverişini düzenle, tempoyu koru.",
  "Defans hattına dikkat et, boşluk bırakma.",
  "Hücumda daha agresif ol, kaleyi düşün!",
  "Pas trafiğini hızlandır, tek top oyna.",
  "Rakibini iyi analiz et, zayıf yanına oyna.",
  "Takım arkadaşlarınla iletişim kur, konuş!",
];

const radarData = [
  { subject: 'Pace', A: 85, fullMark: 100 },
  { subject: 'Shooting', A: 78, fullMark: 100 },
  { subject: 'Passing', A: 82, fullMark: 100 },
  { subject: 'Dribbling', A: 90, fullMark: 100 },
  { subject: 'Defending', A: 65, fullMark: 100 },
  { subject: 'Physical', A: 75, fullMark: 100 },
];

const performanceData = [
  { name: 'Maç 1', score: 7.2, previous: 6.8, avg: 7.0 },
  { name: 'Maç 2', score: 7.5, previous: 7.0, avg: 7.1 },
  { name: 'Maç 3', score: 8.8, previous: 7.2, avg: 7.3 },
  { name: 'Maç 4', score: 9.1, previous: 7.5, avg: 7.5 },
  { name: 'Maç 5', score: 8.5, previous: 7.8, avg: 7.6 },
  { name: 'Maç 6', score: 9.4, previous: 8.0, avg: 7.8 },
];

const PermissionWarning: React.FC<{ type: 'location' | 'camera' | 'notifications'; message: string }> = ({ type, message }) => {
  const { requestPermission } = useAppContext();
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="logo-style-card p-6 border-2 border-red-500/30 bg-red-500/5 flex flex-col items-center text-center gap-4"
    >
      <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500">
        <AlertCircle size={24} />
      </div>
      <div>
        <h4 className="font-bold text-lg mb-1">İzin Gerekli</h4>
        <p className="text-sm text-text-primary/60 max-w-xs">{message}</p>
      </div>
      <Button 
        variant="primary" 
        className="bg-red-500 text-white hover:bg-red-600"
        onClick={() => requestPermission(type)}
      >
        İzin Ver
      </Button>
    </motion.div>
  );
};

/**
 * PURPOSE:
 * AI Scout sekmesinin ana içeriğini oluşturan bileşen.
 * 
 * HOW:
 * - `isVirtualCoachActive` state'i ile Sanal Koç'un durumunu yönetir ve `setInterval` ile rastgele ipuçları üretir.
 * - `chatMessages` state'i ile AI asistan ile yapılan sohbet geçmişini tutar.
 * - Recharts kütüphanesi ile radar ve çizgi (line) grafiklerini render eder.
 * - İndirme, karşılaştırma ve video yükleme gibi işlemler için modal'ları yönetir.
 */
export const AIScoutContent: React.FC = () => {
  const { accentColor, showToast, permissions, currentUser } = useAppContext();
  const { setActiveOverlay } = useUIStore();
  const [selectedSport, setSelectedSport] = React.useState<string>('Football');
  const [selectedLevel, setSelectedLevel] = React.useState<string>('Elite');
  
  const isPro = currentUser?.membershipTier === 'Profesyonel' || currentUser?.membershipTier === 'Elit';
  const isElite = currentUser?.membershipTier === 'Elit';

  // Sanal Koç State
  const [isCoachActive, setIsCoachActive] = React.useState(false);
  const [isCoachMuted, setIsCoachMuted] = React.useState(false);
  const [currentCoachTip, setCurrentCoachTip] = React.useState("");
  const [isCoachSpeaking, setIsCoachSpeaking] = React.useState(false);

  const speak = React.useCallback((text: string) => {
    if (isCoachMuted || !('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    
    utterance.onstart = () => setIsCoachSpeaking(true);
    utterance.onend = () => setIsCoachSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  }, [isCoachMuted]);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCoachActive) {
      const triggerTip = () => {
        const randomTip = COACH_TIPS[Math.floor(Math.random() * COACH_TIPS.length)];
        setCurrentCoachTip(randomTip);
        speak(randomTip);
      };

      triggerTip();
      interval = setInterval(triggerTip, 15000);
    }
    return () => {
      if (interval) clearInterval(interval);
      window.speechSynthesis.cancel();
    };
  }, [isCoachActive, speak]);

  // Chat State
  const [chatMessages, setChatMessages] = React.useState([
    { role: 'ai', text: 'Merhaba! Ben AI Scout. Performansın, antrenmanların veya taktiklerin hakkında bana her şeyi sorabilirsin.' },
    { role: 'user', text: 'Hücumda nasıl daha etkili olabilirim?' },
    { role: 'ai', text: 'Verilerine göre, dar alanda top sürme becerin çok yüksek. Kanat organizasyonlarında içe kat ederek şut çekmeyi denemelisin.' }
  ]);
  const [chatInput, setChatInput] = React.useState('');
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Compare Mode State
  const [isCompareMode, setIsCompareMode] = React.useState(false);

  // Upload Modal State
  const [showUploadModal, setShowUploadModal] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    if (file.size > 50 * 1024 * 1024) {
      showToast('Dosya boyutu çok büyük (Max 50MB)');
      return;
    }
    setSelectedFile(file);
    showToast(`${file.name} hazır! Analiz etmek için 'Yükle ve Analiz Et' butonuna basın.`);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  // Report Customization Modal State
  const [showReportModal, setShowReportModal] = React.useState(false);
  const [selectedMetrics, setSelectedMetrics] = React.useState(['Güçlü Yönler', 'Zayıf Yönler', 'Öneri']);
  const allMetrics = ['Güçlü Yönler', 'Zayıf Yönler', 'Öneri'];

  const toggleMetric = (metric: string) => {
    setSelectedMetrics(prev => 
      prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric]
    );
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMessage = { role: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    showToast('AI Analiz ediyor...');
    setTimeout(() => {
      setChatMessages(prev => [...prev, { role: 'ai', text: 'Bu harika bir soru! Verilerini incelediğimde, bu alanda gelişime açık olduğunu görüyorum. Yeni antrenman programına bu konuyu ekledim.' }]);
    }, 1500);
  };

  const clearChat = () => {
    setChatMessages([{ role: 'ai', text: 'Sohbet temizlendi. Başka bir şey sormak ister misin?' }]);
  };

  return (
    <div className="space-y-8">
      {/* Filters & Actions */}
      <div className="flex flex-wrap gap-4 p-4 logo-style-card mb-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="text-[10px] uppercase font-black text-text-primary/40 mb-1.5 block">Branş Belirleyin</label>
          <select 
            value={selectedSport}
            onChange={(e) => {
              setSelectedSport(e.target.value);
              showToast(`${e.target.value} analizi yükleniyor...`);
            }}
            className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
          >
            <option value="Football">Futbol</option>
            <option value="Basketball">Basketbol</option>
            <option value="Tennis">Tenis</option>
            <option value="MMA">MMA</option>
            <option value="Running">Koşu</option>
            <option value="Swimming">Yüzme</option>
            <option value="Volleyball">Voleybol</option>
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="text-[10px] uppercase font-black text-text-primary/40 mb-1.5 block">Yetenek Seviyesi</label>
          <select 
            value={selectedLevel}
            onChange={(e) => {
              setSelectedLevel(e.target.value);
              showToast(`${e.target.value} seviye analizi güncelleniyor...`);
            }}
            className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
          >
            <option value="Beginner">Başlangıç</option>
            <option value="Intermediate">Orta</option>
            <option value="Advanced">İleri</option>
            <option value="Professional">Profesyonel</option>
            <option value="Elite">Elit</option>
          </select>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button 
            variant={isCoachActive ? 'primary' : 'outline'} 
            onClick={() => {
              setIsCoachActive(!isCoachActive);
              if (!isCoachActive) showToast('Sanal Koç aktif! 🎧');
            }}
            className={cn("flex-1 md:flex-none gap-2", isCoachActive && "bg-lime-primary text-black")}
          >
            <Brain size={16} />
            {isCoachActive ? 'Koç Aktif' : 'Sanal Koç'}
          </Button>
          <Button 
            variant={isCompareMode ? 'primary' : 'outline'} 
            onClick={() => {
              if (isPro) setIsCompareMode(!isCompareMode);
              else setActiveOverlay('membership');
            }}
            className={cn("flex-1 md:flex-none gap-2", !isPro && "opacity-50")}
          >
            {!isPro && <LucideLock size={12} />}
            {isCompareMode ? 'Karşılaştırmayı Kapat' : 'Karşılaştır'}
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => {
              if (isPro) setShowUploadModal(true);
              else setActiveOverlay('membership');
            }}
            className={cn("flex-1 md:flex-none gap-2", !isPro && "opacity-50")}
          >
             {!isPro && <LucideLock size={12} />}
            Veri Yükle
          </Button>
        </div>
      </div>

      {/* Sanal Koç Canlı Panel */}
      <AnimatePresence>
        {isCoachActive && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="logo-style-card p-4 border-2 border-lime-primary/30 bg-lime-primary/5 mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-lime-primary/20 rounded-xl flex items-center justify-center text-lime-primary">
                      <Brain size={20} />
                    </div>
                    {isCoachSpeaking && (
                      <motion.div 
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="absolute inset-0 bg-lime-primary/20 rounded-xl"
                      />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest">Sanal Koç Canlı Analiz</h4>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-lime-primary rounded-full animate-pulse" />
                      <span className="text-[10px] text-lime-primary font-bold uppercase tracking-tighter">Aktif Dinlemede</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setIsCoachMuted(!isCoachMuted)}
                    className="w-8 h-8 flex items-center justify-center bg-text-primary/5 hover:bg-text-primary/10 rounded-lg transition-colors"
                  >
                    {isCoachMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                  <button 
                    onClick={() => setIsCoachActive(false)}
                    className="w-8 h-8 flex items-center justify-center bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="bg-black/20 rounded-xl p-4 min-h-[80px] flex items-center justify-center text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={Array.from({ length: 20 }).map(() => ({ val: Math.random() * 100 }))}>
                      <Bar dataKey="val" fill={accentColor} isAnimationActive={isCoachSpeaking} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p 
                    key={currentCoachTip}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-sm font-bold italic leading-relaxed relative z-10"
                  >
                    "{currentCoachTip || 'Analiz başlatılıyor, lütfen bekleyin...'}"
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex gap-1.5 h-6 items-end">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <motion.div 
                      key={i}
                      animate={isCoachSpeaking ? { height: [4, 20, 4] } : { height: 4 }}
                      transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                      className="w-1 bg-lime-primary rounded-full"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="text-[10px] font-black text-text-primary/40 uppercase tracking-tighter">Gecikme: 24ms</div>
                    <div className="text-[10px] font-black text-text-primary/40 uppercase tracking-tighter">Doğruluk: %98</div>
                  </div>
                  <Badge variant="outline" className="text-[9px] bg-lime-primary/10 text-lime-primary border-lime-primary/20">AI LIVE</Badge>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {showUploadModal && (
        <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm overflow-y-auto overflow-x-hidden flex flex-col items-center">
          <div className="fixed inset-0 z-0" onClick={() => setShowUploadModal(false)} />
          <div className="flex-1 w-full min-h-[2rem]" onClick={() => setShowUploadModal(false)} />
          <div className="relative z-10 border border-white/10 rounded-2xl p-6 w-full max-w-md shrink-0 shadow-2xl" style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Performans Verisi Yükle</h3>
              <button onClick={() => setShowUploadModal(false)}><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div 
                className={cn(
                  "border-2 border-dashed rounded-2xl p-8 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer",
                  isDragging 
                    ? "border-lime-primary bg-lime-primary/10 scale-[1.02]" 
                    : "border-white/10 bg-white/5 hover:border-white/20"
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                  isDragging ? "bg-lime-primary text-black" : (selectedFile ? "bg-emerald-500/20 text-emerald-500" : "bg-white/5 text-white/40")
                )}>
                  {selectedFile ? <CheckCircle2 size={24} /> : <Download size={24} />}
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold">
                    {selectedFile ? selectedFile.name : "Veri Dosyasını Sürükle"}
                  </p>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">
                    {selectedFile ? "Değiştirmek için tıkla" : "veya tıklayarak seç"}
                  </p>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden" 
                  accept=".csv,.json"
                />
              </div>
              <div className="text-center text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">veya</div>
              <div>
                <label className="text-[10px] font-black uppercase text-white/40 mb-1.5 block">API Entegrasyonu (Strava, Garmin)</label>
                <Input placeholder="API Anahtarı veya Bağlantı URL'si" className="w-full h-11 bg-white/5 border-white/10" />
              </div>
              <Button 
                className="w-full mt-4" 
                onClick={() => {
                  showToast('Veriler başarıyla yüklendi ve analiz ediliyor.');
                  setShowUploadModal(false);
                  setSelectedFile(null);
                }}
              >
                Yükle ve Analiz Et
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full min-h-[2rem]" onClick={() => setShowUploadModal(false)} />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left Column - Radar & Stats */}
      <div className="space-y-8">
        {permissions.camera === 'denied' && (
          <PermissionWarning 
            type="camera" 
            message="AI Scout analizleri ve Sanal Koç özelliği için kamera izni gereklidir." 
          />
        )}
        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Target size={18} className="text-lime-primary" />
            Player Attributes
          </h3>
          <div className={`central-card ${isCompareMode ? 'h-[600px] flex flex-col gap-4' : 'h-[300px]'} !p-4`}>
            <div className="flex-1">
              {isCompareMode && <div className="text-center text-xs font-bold mb-2">Oyuncu 1</div>}
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Player 1" dataKey="A" stroke={accentColor} fill={accentColor} fillOpacity={0.4} isAnimationActive={true} animationDuration={1500} animationEasing="ease-out" />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            {isCompareMode && (
              <div className="flex-1 border-t border-white/10 pt-4">
                <div className="text-center text-xs font-bold mb-2">Oyuncu 2 (Rakip / Hedef)</div>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData.map(d => ({...d, A: Math.max(40, d.A - Math.floor(Math.random() * 20) + 10)}))}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Player 2" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} isAnimationActive={true} animationDuration={1500} animationEasing="ease-out" />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="central-card !p-4">
            <div className="text-text-primary/60 text-sm mb-1 flex items-center gap-2">
              <Activity size={14} /> Work Rate
            </div>
            <div className="text-2xl font-bold text-lime-primary">High/Med</div>
          </div>
          <div className="central-card !p-4">
            <div className="text-text-primary/60 text-sm mb-1 flex items-center gap-2">
              <Zap size={14} /> Explosiveness
            </div>
            <div className="text-2xl font-bold text-lime-primary">92%</div>
          </div>
        </div>
      </div>

      {/* Right Column - Analysis & Performance */}
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Brain size={18} className="text-lime-primary" />
            Sanal Koç'a Soru Sor
          </h3>
          <div className="central-card !p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold">Sohbet Geçmişi</h4>
              <Button variant="ghost" size="sm" onClick={clearChat} className="text-[10px] h-6 px-2">Temizle</Button>
            </div>
            <div className="h-60 overflow-y-auto no-scrollbar space-y-4 mb-4 flex flex-col">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={cn(
                    "flex items-start gap-2 max-w-[85%]",
                    msg.role === 'ai' ? "self-start" : "self-end flex-row-reverse"
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center shrink-0",
                    msg.role === 'ai' ? "bg-lime-primary/20 text-lime-primary" : "bg-text-primary/10 text-text-primary"
                  )}>
                    {msg.role === 'ai' ? <Brain size={14} /> : <Target size={14} />}
                  </div>
                  <div 
                    className={cn(
                      "p-3 rounded-2xl text-xs",
                      msg.role === 'ai' 
                        ? "bg-text-primary/5 rounded-tl-none text-text-primary/80" 
                        : "bg-lime-primary text-black rounded-tr-none"
                    )}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            <div className="flex gap-2">
              <Input 
                placeholder="Soru sor..." 
                className="flex-1 h-10 text-xs"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage();
                  }
                }}
              />
              <Button size="sm" className="h-10 px-4" onClick={handleSendMessage}>Sor</Button>
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Brain size={18} className="text-lime-primary" />
              AI Analysis Report
            </h3>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => {
                if (isElite) setShowReportModal(true);
                else setActiveOverlay('membership');
              }} 
              className={cn("text-xs gap-1", !isElite && "opacity-50")}
            >
              {!isElite && <LucideLock size={10} />}
              Özelleştir
            </Button>
          </div>
          <div className="central-card !p-5 space-y-4 text-sm leading-relaxed text-text-primary/80 relative overflow-hidden group">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-[10px] uppercase">{selectedSport}</Badge>
              <Badge variant="outline" className="text-[10px] uppercase">{selectedLevel}</Badge>
            </div>
            {selectedMetrics.includes('Güçlü Yönler') && (
              <p>
                <strong className="text-text-primary">Güçlü Yönler:</strong> Dar alanlarda {selectedSport === 'Football' ? 'top sürme' : selectedSport === 'Basketball' ? 'top kontrolü' : 'hareket kabiliyeti'} mükemmel. Yüksek ivmelenme hızlı kopuşlara olanak tanıyor. {selectedLevel} seviyesi için vizyon ve pas isabeti ortalamanın üzerinde.
              </p>
            )}
            {selectedMetrics.includes('Zayıf Yönler') && (
              <div className="relative">
                {!isPro && (
                   <div className="absolute inset-0 bg-bg-card/95 backdrop-blur-sm flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-white cursor-pointer" onClick={() => setActiveOverlay('membership')}>
                      <LucideLock size={12} className="text-blue-400" /> Profesyonel Zayıf Yön Analizi
                   </div>
                )}
                <p className={cn(!isPro && "blur-sm select-none")}>
                  <strong className="text-text-primary">Zayıf Yönler:</strong> Savunma pozisyonu geliştirilmeli. Yüksek yoğunluklu maçların son 15 dakikasında dayanıklılık hızla düşme eğiliminde.
                </p>
              </div>
            )}
            {selectedMetrics.includes('Öneri') && (
              <div className="relative">
                {!isElite && (
                   <div className="absolute inset-0 bg-bg-card/95 backdrop-blur-sm flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-white cursor-pointer" onClick={() => setActiveOverlay('membership')}>
                      <LucideLock size={12} className="text-amber-400" /> Elit Gelişim Önerileri
                   </div>
                )}
                <p className={cn(!isElite && "blur-sm select-none")}>
                  <strong className="text-text-primary">Öneri:</strong> Dayanıklılık antrenmanlarına ve taktiksel savunma çalışmalarına odaklanın. Düzenli antrenmanla 3 ay içinde bir üst kademeye ulaşma potansiyeli var.
                </p>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Shield size={18} className="text-lime-primary" />
              Performance Trends & History
            </h3>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-lime-primary" />
                <span className="text-[10px] text-text-primary/40 uppercase font-black">Güncel</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-white/20" />
                <span className="text-[10px] text-text-primary/40 uppercase font-black">Geçmiş</span>
              </div>
            </div>
          </div>
          <div className={`central-card ${isCompareMode ? 'h-[500px] flex flex-col gap-6' : 'h-[300px]'} !p-4`}>
            <div className="flex-1">
              {isCompareMode && <div className="text-center text-xs font-bold mb-2">Oyuncu 1 Performans Analizi</div>}
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={accentColor} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={accentColor} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis domain={[0, 10]} stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                    itemStyle={{ fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke={accentColor} 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                    isAnimationActive={true}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="previous" 
                    stroke="rgba(255,255,255,0.2)" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {isCompareMode && (
              <div className="flex-1 border-t border-white/10 pt-4">
                <div className="text-center text-xs font-bold mb-2">Oyuncu 2 Performans Analizi</div>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData.map(d => ({...d, score: Math.max(5, d.score - Math.random() * 2), previous: Math.max(4, d.previous - Math.random() * 1.5)}))}>
                    <defs>
                      <linearGradient id="colorScore2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis domain={[0, 10]} stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorScore2)" 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="previous" 
                      stroke="rgba(255,255,255,0.2)" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
          
          {/* Trend Analysis Widgets */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            <div className="logo-style-card p-3 flex flex-col items-center justify-center text-center">
              <div className="text-[8px] font-black text-text-primary/40 uppercase tracking-widest mb-1">Gelişim Oranı</div>
              <div className="flex items-center gap-1 text-lime-primary">
                <TrendingUp size={14} />
                <span className="text-lg font-black">+12.4%</span>
              </div>
            </div>
            <div className="logo-style-card p-3 flex flex-col items-center justify-center text-center">
              <div className="text-[8px] font-black text-text-primary/40 uppercase tracking-widest mb-1">Maç Başı Puan</div>
              <div className="flex items-center gap-1 text-white">
                <span className="text-lg font-black">8.6</span>
                <ArrowUpRight size={14} className="text-lime-primary" />
              </div>
            </div>
            <div className="logo-style-card p-3 flex flex-col items-center justify-center text-center">
              <div className="text-[8px] font-black text-text-primary/40 uppercase tracking-widest mb-1">Kararlılık</div>
              <div className="flex items-center gap-1 text-white">
                <span className="text-lg font-black">94%</span>
                <Shield size={14} className="text-blue-400" />
              </div>
            </div>
            <div className="logo-style-card p-3 flex flex-col items-center justify-center text-center">
              <div className="text-[8px] font-black text-text-primary/40 uppercase tracking-widest mb-1">Tahmini Potansiyel</div>
              <div className="flex items-center gap-1 text-lime-primary">
                <Zap size={14} />
                <span className="text-lg font-black">9.8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {showReportModal && (
      <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm overflow-y-auto overflow-x-hidden flex flex-col items-center">
        <div className="fixed inset-0 z-0" onClick={() => setShowReportModal(false)} />
        <div className="flex-1 w-full min-h-[2rem]" onClick={() => setShowReportModal(false)} />
        <div className="relative z-10 border border-white/10 rounded-2xl p-6 w-full max-w-md shrink-0 shadow-2xl" style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Raporu Özelleştir</h3>
            <button onClick={() => setShowReportModal(false)}><X size={20} /></button>
          </div>
          <div className="space-y-2">
            {allMetrics.map(metric => (
              <div key={metric} className="flex items-center justify-between p-3 bg-text-primary/5 rounded-lg">
                <span className="text-sm">{metric}</span>
                <input 
                  type="checkbox" 
                  checked={selectedMetrics.includes(metric)}
                  onChange={() => toggleMetric(metric)}
                  className="accent-lime-primary"
                />
              </div>
            ))}
          </div>
          <Button className="w-full mt-4" onClick={() => setShowReportModal(false)}>Kaydet</Button>
        </div>
        <div className="flex-1 w-full min-h-[2rem]" onClick={() => setShowReportModal(false)} />
      </div>
    )}
  </div>
);
};

export const AIScout: React.FC = () => {
  const { setActiveOverlay, showToast, accentColor } = useAppContext();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="modal-content w-full max-w-4xl my-8"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        {/* Header */}
        <div className="p-6 border-b border-text-primary/10 flex items-center justify-between sticky top-0 bg-bg-primary/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-lime-primary/20 rounded-xl flex items-center justify-center text-lime-primary">
              <Brain size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-display tracking-wide">AI SCOUT</h2>
              <p className="text-text-primary/60 text-sm">Powered by Gemini</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => {
                if (isPro) showToast('Rapor indiriliyor...');
                else setActiveOverlay('membership');
              }} 
              className={cn("hidden sm:flex items-center gap-2", !isPro && "opacity-50")}
            >
              {!isPro ? <LucideLock size={16} /> : <Download size={16} />} 
              Export Report
            </Button>
            <button 
              onClick={() => setActiveOverlay('none')}
              className="w-10 h-10 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <AIScoutContent />
        </div>
        
        <div className="p-4 border-t border-text-primary/10 sm:hidden">
            <Button 
              className={cn("w-full gap-2", !isPro && "opacity-50")} 
              onClick={() => {
                if (isPro) showToast('Rapor indiriliyor...');
                else setActiveOverlay('membership');
              }}
            >
              {!isPro && <LucideLock size={16} />}
              Export Report
            </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

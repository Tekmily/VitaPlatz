import React from 'react';
import { motion } from 'motion/react';
import { X, Brain, Activity, Target, Zap, Shield, Download } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Button, Input, Badge } from '../ui/UI';

const radarData = [
  { subject: 'Pace', A: 85, fullMark: 100 },
  { subject: 'Shooting', A: 78, fullMark: 100 },
  { subject: 'Passing', A: 82, fullMark: 100 },
  { subject: 'Dribbling', A: 90, fullMark: 100 },
  { subject: 'Defending', A: 65, fullMark: 100 },
  { subject: 'Physical', A: 75, fullMark: 100 },
];

const performanceData = [
  { name: 'Match 1', score: 8.2 },
  { name: 'Match 2', score: 7.5 },
  { name: 'Match 3', score: 8.8 },
  { name: 'Match 4', score: 9.1 },
  { name: 'Match 5', score: 8.5 },
];

export const AIScoutContent: React.FC = () => {
  const { accentColor, showToast } = useAppContext();
  const [selectedSport, setSelectedSport] = React.useState<string>('Football');
  const [selectedLevel, setSelectedLevel] = React.useState<string>('Elite');

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="flex flex-wrap gap-4 p-4 logo-style-card mb-4">
        <div className="flex-1 min-w-[200px]">
          <label className="text-[10px] uppercase font-black text-text-primary/40 mb-1.5 block">Branş Belirleyin</label>
          <select 
            value={selectedSport}
            onChange={(e) => {
              setSelectedSport(e.target.value);
              showToast(`${e.target.value} analizi yükleniyor...`);
            }}
            className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-lime-primary/50 transition-colors"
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
            className="w-full bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-lime-primary/50 transition-colors"
          >
            <option value="Beginner">Başlangıç</option>
            <option value="Intermediate">Orta</option>
            <option value="Advanced">İleri</option>
            <option value="Professional">Profesyonel</option>
            <option value="Elite">Elit</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left Column - Radar & Stats */}
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Target size={18} className="text-lime-primary" />
            Player Attributes
          </h3>
          <div className="central-card h-[300px] !p-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Player" dataKey="A" stroke={accentColor} fill={accentColor} fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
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
            AI Scout'a Soru Sor
          </h3>
          <div className="central-card !p-5 space-y-4">
            <div className="h-40 overflow-y-auto no-scrollbar space-y-3 mb-4">
              <div className="bg-text-primary/5 p-3 rounded-xl rounded-tl-none text-xs text-text-primary/80">
                Merhaba! Ben AI Scout. Performansın, antrenmanların veya taktiklerin hakkında bana her şeyi sorabilirsin.
              </div>
              <div className="bg-lime-primary/10 border border-lime-primary/20 p-3 rounded-xl rounded-tr-none text-xs text-lime-primary ml-8">
                Hücumda nasıl daha etkili olabilirim?
              </div>
              <div className="bg-text-primary/5 p-3 rounded-xl rounded-tl-none text-xs text-text-primary/80">
                Verilerine göre, dar alanda top sürme becerin çok yüksek. Kanat organizasyonlarında içe kat ederek şut çekmeyi denemelisin.
              </div>
            </div>
            <div className="flex gap-2">
              <Input 
                placeholder="Soru sor..." 
                className="flex-1 h-10 text-xs"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    showToast('AI Analiz ediyor...');
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
              />
              <Button size="sm" className="h-10 px-4" onClick={() => showToast('AI Analiz ediyor...')}>Sor</Button>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Brain size={18} className="text-lime-primary" />
            AI Analysis Report
          </h3>
          <div className="central-card !p-5 space-y-4 text-sm leading-relaxed text-text-primary/80">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-[10px] uppercase">{selectedSport}</Badge>
              <Badge variant="outline" className="text-[10px] uppercase">{selectedLevel}</Badge>
            </div>
            <p>
              <strong className="text-text-primary">Güçlü Yönler:</strong> Dar alanlarda {selectedSport === 'Football' ? 'top sürme' : selectedSport === 'Basketball' ? 'top kontrolü' : 'hareket kabiliyeti'} mükemmel. Yüksek ivmelenme hızlı kopuşlara olanak tanıyor. {selectedLevel} seviyesi için vizyon ve pas isabeti ortalamanın üzerinde.
            </p>
            <p>
              <strong className="text-text-primary">Zayıf Yönler:</strong> Savunma pozisyonu geliştirilmeli. Yüksek yoğunluklu maçların son 15 dakikasında dayanıklılık hızla düşme eğiliminde.
            </p>
            <p>
              <strong className="text-text-primary">Öneri:</strong> Dayanıklılık antrenmanlarına ve taktiksel savunma çalışmalarına odaklanın. Düzenli antrenmanla 3 ay içinde bir üst kademeye ulaşma potansiyeli var.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Shield size={18} className="text-lime-primary" />
            Recent Match Ratings
          </h3>
          <div className="central-card h-[200px] !p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 10]} stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="score" fill={accentColor} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  </div>
);
};

export const AIScout: React.FC = () => {
  const { setActiveOverlay, showToast } = useAppContext();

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
            <Button variant="outline" size="sm" onClick={() => showToast('Rapor indiriliyor...')} className="hidden sm:flex items-center gap-2">
              <Download size={16} /> Export Report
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
            <Button className="w-full" onClick={() => showToast('Rapor indiriliyor...')}>Export Report</Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

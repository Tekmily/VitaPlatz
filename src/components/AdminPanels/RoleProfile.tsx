import React, { useState, useRef } from 'react';
import { useUI, useAuth, useSettings, useSocial } from '@/context/AppContext';
import { Avatar, Button, Input, Textarea } from '../ui/UI';
import { Camera, Save, Shield, Zap, Activity, Users, Globe, Target, Terminal, Eye, Lock, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export const RoleProfile: React.FC = () => {
  const { currentUser } = useAuth();
  const { setActiveOverlay } = useUI();
  const { showToast } = useSocial();
  const { accentColor, t } = useSettings();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: currentUser?.name || '',
    username: currentUser?.username || '',
    bio: currentUser?.bio || '',
    avatar: currentUser?.avatar || '',
    cover: currentUser?.cover || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    coverPosition: currentUser?.coverPosition || { x: 50, y: 50 }
  });

  const coverInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cover') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setEditData(prev => ({ ...prev, [type]: result }));
        showToast(`${type === 'avatar' ? 'Admin Profil' : 'Kapak'} görseli yüklendi.`);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    // updateCurrentUser(editData);
    setIsEditing(false);
    showToast('Admin kimliğiniz güncellendi.');
  };

  const adminStats = [
    { label: 'Platform Etkisi', value: '%94', icon: Zap, color: 'text-yellow-400' },
    { label: 'Yönetilen Kullanıcı', value: '124K', icon: Users, color: 'text-blue-400' },
    { label: 'Güvenlik Puanı', value: '9.8', icon: Shield, color: 'text-green-400' },
    { label: 'Sistem Reaksiyonu', value: '12ms', icon: Activity, color: 'text-purple-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Profile Header Block */}
      <div className="relative card-base p-0 overflow-hidden min-h-[400px] flex flex-col">
        {/* Cover Section */}
        <div className="relative h-48 sm:h-64 overflow-hidden group">
          <motion.img 
            src={editData.cover} 
            className="w-full h-full object-cover opacity-60 grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700" 
            alt="admin cover"
            animate={{ 
              objectPosition: `${editData.coverPosition.x}% ${editData.coverPosition.y}%`,
              scale: isEditing ? 1.1 : 1
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
          
          {isEditing && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
              <Button 
                variant="glass" 
                size="sm" 
                onClick={() => coverInputRef.current?.click()}
                className="gap-2"
              >
                <Camera size={16} /> Kapak Değiştir
              </Button>
              <input type="file" ref={coverInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'cover')} />
            </div>
          )}

          {/* Admin Rank Badge */}
          <div className="absolute top-6 right-6 z-30">
            <div className="bg-black/80 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_red]" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">System Level 5 • {currentUser?.role}</span>
            </div>
          </div>
        </div>

        {/* Profile Info Overlay */}
        <div className="px-8 pb-8 -mt-20 relative z-30 flex flex-col md:flex-row items-end gap-6">
          <div className="relative shrink-0">
            <div className="relative">
              <Avatar 
                src={editData.avatar} 
                size="xl" 
                className="w-32 h-32 border-8 border-[#0a0a0a] shadow-2xl relative z-10" 
                cut={false}
              />
              <div className="absolute -inset-1 bg-gradient-to-tr from-red-500 to-transparent rounded-full blur-lg opacity-40 animate-pulse" />
            </div>
            {isEditing && (
              <button 
                onClick={() => avatarInputRef.current?.click()}
                className="absolute bottom-2 right-2 z-20 bg-red-500 p-2 rounded-full text-white shadow-lg hover:scale-110 transition-transform"
              >
                <Camera size={16} />
                <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'avatar')} />
              </button>
            )}
          </div>

          <div className="flex-1 text-center md:text-left mb-2">
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
              <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
                {isEditing ? (
                  <Input 
                    value={editData.name} 
                    onChange={e => setEditData({...editData, name: e.target.value})}
                    className="bg-white/5 border-white/20 text-2xl h-10 px-2"
                  />
                ) : editData.name}
              </h2>
              {!isEditing && (
                <div className="flex items-center gap-2">
                  <div className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border border-blue-500/30">Verified Admin</div>
                  <div className="bg-red-500/20 text-red-500 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border border-red-500/30">System Deity</div>
                </div>
              )}
            </div>
            <div className="text-red-500 font-bold text-sm tracking-wider">@{editData.username}</div>
          </div>

          <div className="flex gap-3">
            {isEditing ? (
              <Button variant="primary" className="bg-green-500 hover:bg-green-600 gap-2" onClick={handleSave}>
                <Save size={16} /> Kaydet
              </Button>
            ) : (
              <Button variant="glass" onClick={() => setIsEditing(true)} className="gap-2">
                <RefreshCcw size={16} /> Kimliği Düzenle
              </Button>
            )}
            <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white/60">
              <Lock size={16} className="mr-2" /> Yetki Detayları
            </Button>
          </div>
        </div>
      </div>

      {/* Grid: Stats & Bio */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bio & Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-base p-6 space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-primary/40">
              <Terminal size={14} className="text-red-500" /> System Bio / Manifesto
            </div>
            {isEditing ? (
              <Textarea 
                value={editData.bio} 
                onChange={e => setEditData({...editData, bio: e.target.value})}
                className="min-h-[150px] bg-white/5 border-white/20"
                placeholder="Admin manifestonuzu yazın..."
              />
            ) : (
              <p className="text-text-primary/70 leading-relaxed italic border-l-2 border-red-500/30 pl-4 py-2">
                {editData.bio || "Sistem bütünlüğünü korumak ve topluluğu geliştirmek için buradayım. Veri odaklı karar mekanizmalarıyla platformun geleceğini şekillendiriyorum."}
              </p>
            )}
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-[10px] font-black text-white/40 uppercase mb-1">Access Level</div>
                <div className="text-lg font-bold text-red-500">Root / Full</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-[10px] font-black text-white/40 uppercase mb-1">Last Sync</div>
                <div className="text-lg font-bold text-white">2 mins ago</div>
              </div>
            </div>
          </div>

          <div className="card-base p-6">
             <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-primary/40">
                  <Activity size={14} className="text-green-500" /> Live Admin Feed
                </div>
                <Button variant="ghost" size="xs" className="text-[10px] text-red-500">View Logs</Button>
             </div>
             <div className="space-y-4">
               {[
                 { action: 'Kullanıcı yetkisi güncellendi', target: '@merve_spor', time: '12:45', icon: Shield },
                 { action: 'Saha onayı verildi', target: 'Arena Park Kadıköy', time: '11:20', icon: Target },
                 { action: 'Kampanya başlatıldı', target: 'Yaz Ligi 2024', time: '09:15', icon: Zap },
               ].map((log, i) => (
                 <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors group">
                    <div className="w-8 h-8 rounded bg-red-500/10 flex items-center justify-center text-red-500">
                      <log.icon size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white">{log.action}</p>
                      <p className="text-[10px] text-white/40">{log.target}</p>
                    </div>
                    <div className="text-[10px] text-white/30 font-mono">{log.time}</div>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Stats Column */}
        <div className="space-y-6">
          <div className="card-base p-6">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-primary/40 mb-6">
              <Eye size={14} className="text-blue-500" /> Platform Dominance
            </div>
            <div className="space-y-6">
              {adminStats.map((stat, i) => (
                <div key={i} className="relative group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <stat.icon size={14} className={stat.color} />
                      <span className="text-[10px] font-black uppercase text-white/60">{stat.label}</span>
                    </div>
                    <span className={cn("text-sm font-black", stat.color)}>{stat.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: i === 0 ? '94%' : i === 1 ? '75%' : i === 2 ? '98%' : '60%' }}
                      transition={{ duration: 1.5, delay: i * 0.2 }}
                      className={cn("h-full", stat.color.replace('text-', 'bg-'))}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-base p-6 bg-red-500/10 border-red-500/20 group hover:bg-red-500/20 transition-all cursor-pointer">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                <Globe size={24} />
              </div>
              <div>
                <h4 className="text-lg font-black italic uppercase text-white">Crisis Mode</h4>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Global Lock Down System</p>
              </div>
              <Button className="w-full bg-red-500 text-white hover:bg-red-600 font-black text-xs uppercase tracking-widest">
                Deploy Shield
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

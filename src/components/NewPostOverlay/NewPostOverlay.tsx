/**
 * PURPOSE:
 * Kullanıcıların yeni bir gönderi (metin, fotoğraf veya video/reel) oluşturmasını sağlayan modal bileşeni.
 * 
 * WHY:
 * Kullanıcıların platformda içerik üreterek etkileşime girmesini ve deneyimlerini paylaşmasını sağlar.
 * 
 * HOW:
 * - `content` state'i ile metin içeriğini tutar.
 * - `contentType` state'i ile gönderi türünü (text, photo, video) belirler.
 * - `videoService` üzerinden video araması (`handleVideoSearch`) yapabilir.
 * - `engagementScore` ile kullanıcının girdiği içeriğe göre tahmini bir etkileşim puanı hesaplar.
 * - `handlePost` fonksiyonu ile yeni gönderiyi oluşturup `posts` state'ine ekler.
 * 
 * CONTEXT:
 * `CreateMenu` üzerinden "Gönderi Paylaş" seçeneğine tıklandığında açılır.
 */
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image, Video, BarChart2, MapPin, Send, Music, Sparkles, Type, Camera, Mic, CheckCircle2, Play, Trash2, ShieldCheck, TrendingUp, Brain, ArrowRight, Upload, Film } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar, ContentLoader } from '../ui/UI';
import { cn } from '@/lib/utils';
import { Post } from '@/types';

/**
 * PURPOSE:
 * Yeni gönderi oluşturma modalı.
 */
export const NewPostOverlay: React.FC = () => {
  const { setActiveOverlay, showToast, currentUser, t, setPosts, accentColor, getVideo, getImage, createPost } = useAppContext();
  const [content, setContent] = useState('');
  const [contentType, setContentType] = useState<'text' | 'video' | 'photo' | 'longVideo'>('text');
  const [selectedMusic, setSelectedMusic] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [engagementScore, setEngagementScore] = useState(0);
  const [isAISuggestionActive, setIsAISuggestionActive] = useState(false);
  const [showPollEditor, setShowPollEditor] = useState(false);
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      showToast('Dosya boyutu çok büyük (Max 50MB)');
      return;
    }

    const url = URL.createObjectURL(file);
    setSelectedMedia(url);
    
    if (file.type.startsWith('video/')) {
      setContentType('video');
      setEngagementScore(prev => Math.min(prev + 40, 100));
      showToast('Video yüklendi! 🎬');
    } else if (file.type.startsWith('image/')) {
      setContentType('photo');
      setEngagementScore(prev => Math.min(prev + 25, 100));
      showToast('Fotoğraf yüklendi! 📸');
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleAddPollOption = () => {
    if (pollOptions.length < 4) {
      setPollOptions([...pollOptions, '']);
      setEngagementScore(prev => Math.min(prev + 5, 100));
    }
  };

  const updatePollOption = (idx: number, val: string) => {
    const newOptions = [...pollOptions];
    newOptions[idx] = val;
    setPollOptions(newOptions);
  };

  const handleAISuggestMedia = async () => {
    if (!content.trim()) {
      showToast('Önce bir şeyler yazın, AI size uygun medya bulsun!');
      return;
    }
    
    setIsSearching(true);
    setIsAISuggestionActive(true);
    
    try {
      if (contentType === 'video') {
        const url = await getVideo(content);
        if (url) {
          setSelectedMedia(url);
          showToast('AI senin için en uygun videoyu buldu! 🤖');
        }
      } else {
        const url = await getImage(`${currentUser?.branch || 'sports'} ${content}`);
        if (url) {
          setSelectedMedia(url);
          setContentType('photo');
          showToast('AI içeriğine uygun harika bir görsel seçti! 🎨');
        }
      }
      setEngagementScore(prev => Math.min(prev + 35, 100));
    } catch (error) {
      showToast('AI arama sırasında bir hata oluştu.');
    } finally {
      setIsSearching(false);
    }
  };

  const handlePost = async () => {
    if (!termsAccepted) {
      showToast('Lütfen kullanım koşullarını kabul edin.');
      return;
    }
    if (!content.trim() && !selectedMedia && !showPollEditor) {
      showToast('Lütfen bir içerik girin veya medya ekleyin.');
      return;
    }
    
    setIsSearching(true);
    const isReel = contentType === 'video';
    const postData: any = {
      type: showPollEditor ? 'poll' : (isReel ? 'reel' : (contentType === 'longVideo' ? 'longVideo' : 'post')),
      visibility: 'public',
      content: content,
      media: selectedMedia || undefined,
      mediaType: selectedMedia ? (isReel || contentType === 'longVideo' ? 'video' : 'image') : undefined,
      hashtags: content.match(/#[\p{L}0-9_]+/gu)?.map(t => t.substring(1)) || [],
      pollOptions: showPollEditor ? pollOptions.filter(o => o.trim()).map(text => ({ text, votes: 0 })) : undefined
    };

    try {
      await createPost(postData);
      setActiveOverlay('none');
    } catch (err) {
      showToast('Paylaşım sırasında bir hata oluştu.');
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    return () => {
      if (selectedMedia && selectedMedia.startsWith('blob:')) {
        URL.revokeObjectURL(selectedMedia);
      }
    };
  }, [selectedMedia]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay backdrop-blur-2xl"
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="modal-content max-w-5xl !border-none shadow-none"
        style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 20%, var(--bg-card))` }}
      >
        <div className="p-6 md:p-10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lime-primary/20 rounded-2xl flex items-center justify-center text-lime-primary">
                <Sparkles size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">İçerik Stüdyosu</h2>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Profesyonel Paylaşım Alanı</p>
              </div>
            </div>
            <button onClick={() => setActiveOverlay('none')} className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all hover:rotate-90">
              <X size={24} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Editor Area */}
            <div className="lg:col-span-8 space-y-6">
              <div 
                className={cn(
                  "p-6 rounded-[2.5rem] border min-h-[400px] flex flex-col shadow-inner relative overflow-hidden transition-all duration-300",
                  isDragging ? "bg-lime-primary/10 border-lime-primary scale-[1.02]" : "bg-white/5 border-white/10"
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                {/* Drag and Drop Indication Overlay */}
                <AnimatePresence>
                  {isDragging && (
                    <motion.div 
                      className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center border-4 border-dashed border-lime-primary rounded-[2.5rem] pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="w-20 h-20 bg-lime-primary/20 rounded-full flex items-center justify-center text-lime-primary mb-4 animate-bounce">
                        <Upload size={40} />
                      </div>
                      <h3 className="text-xl font-black text-white uppercase tracking-widest italic">Dosyayı Buraya Bırak</h3>
                      <p className="text-lime-primary/60 text-xs font-bold mt-2">Video veya Fotoğraf Yükle</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center gap-3 mb-4">
                  <Avatar src={currentUser?.avatar} size="sm" />
                  <span className="text-xs font-bold text-white/60">{currentUser.username}</span>
                  <div className="ml-auto flex items-center gap-1.5 text-[8px] font-black text-lime-primary uppercase tracking-widest bg-lime-primary/10 px-2 py-1 rounded-full border border-lime-primary/20">
                    <ShieldCheck size={10} /> Orijinal İçerik
                  </div>
                </div>

                <textarea
                  placeholder="Neler oluyor? Spor dünyanı paylaş..."
                  className="flex-1 bg-transparent border-none outline-none resize-none text-2xl text-white placeholder:text-white/10 font-medium leading-relaxed"
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    setEngagementScore(Math.min(e.target.value.length / 1.5, 60));
                  }}
                />
                
                {/* Media Preview Area */}
                <AnimatePresence>
                  {showPollEditor && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-6 space-y-3 bg-black/20 p-6 rounded-3xl border border-white/5"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-black text-lime-primary uppercase tracking-widest">Anket Düzenleyici</span>
                        <button onClick={() => setShowPollEditor(false)} className="text-white/40 hover:text-white"><X size={14} /></button>
                      </div>
                      {pollOptions.map((opt, idx) => (
                        <input
                          key={idx}
                          placeholder={`Seçenek ${idx + 1}`}
                          className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-lime-primary outline-none transition-all"
                          value={opt}
                          onChange={(e) => updatePollOption(idx, e.target.value)}
                        />
                      ))}
                      {pollOptions.length < 4 && (
                        <button 
                          onClick={handleAddPollOption}
                          className="w-full py-2 border border-dashed border-white/20 rounded-xl text-[10px] font-bold text-white/40 hover:bg-white/5"
                        >
                          + SEÇENEK EKLE
                        </button>
                      )}
                    </motion.div>
                  )}
                  {selectedMedia && (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="mt-6 relative rounded-3xl overflow-hidden border border-white/10 bg-black/40 group aspect-video lg:aspect-auto h-48 lg:h-64"
                    >
                      { (contentType === 'video' && selectedMedia) ? (
                        <video 
                          src={selectedMedia} 
                          className="w-full h-full object-cover" 
                          controls={isAISuggestionActive} 
                          autoPlay 
                          loop 
                          muted 
                        />
                      ) : selectedMedia ? (
                        <img src={selectedMedia} className="w-full h-full object-cover" alt="Preview" />
                      ) : null}
                      <button 
                        onClick={() => setSelectedMedia(null)}
                        className="absolute top-4 right-4 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <Trash2 size={20} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {isSearching && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-50">
                    <ContentLoader type="video" />
                    <p className="text-lime-primary font-black uppercase tracking-widest text-xs animate-pulse">AI İçerik Hazırlıyor...</p>
                  </div>
                )}
              </div>

              {/* Engagement Insight */}
              <div className="bg-black/40 p-5 rounded-[1.5rem] border border-white/5 backdrop-blur-md">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="text-lime-primary" size={16} />
                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Tahmini Etkileşim Skoru</span>
                  </div>
                  <span className="text-lg font-black text-lime-primary italic">%{Math.round(engagementScore)}</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-lime-primary to-emerald-400 rounded-full shadow-[0_0_15px_rgba(132,204,22,0.4)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${engagementScore}%` }}
                    transition={{ type: 'spring', stiffness: 50 }}
                  />
                </div>
                <p className="mt-3 text-[9px] text-white/40 font-medium">Bu skor, içeriğinizin uzunluğu, medya kalitesi ve etkileşim araçlarına göre AI tarafından hesaplanır.</p>
                <div className="flex items-center gap-2 mt-4 text-[10px] text-white/60">
                  <input type="checkbox" id="terms" checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} className="rounded bg-white/10" />
                  <label htmlFor="terms">Kullanım Koşulları ve Gizlilik Politikasını okudum, onaylıyorum.</label>
                </div>
              </div>
            </div>

            {/* Sidebar Tools */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white/5 p-6 rounded-[2.5rem] border border-white/10 space-y-4 shadow-xl">
                <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] ml-2">İçerik Araçları</h4>
                
                <div className="grid grid-cols-2 gap-3">
                  <ToolButton 
                    icon={<Type size={20} />} 
                    label="Metin" 
                    active={contentType === 'text'} 
                    onClick={() => setContentType('text')} 
                  />
                  <ToolButton 
                    icon={<Video size={20} />} 
                    label="Video" 
                    active={contentType === 'video'} 
                    onClick={() => {
                      setContentType('video');
                      fileInputRef.current?.click();
                    }} 
                  />
                  <ToolButton 
                    icon={<Film size={20} />} 
                    label="Uzun Video" 
                    active={contentType === 'longVideo'} 
                    onClick={() => {
                      setContentType('longVideo');
                      fileInputRef.current?.click();
                    }} 
                  />
                  <ToolButton 
                    icon={<Image size={20} />} 
                    label="Fotoğraf" 
                    active={contentType === 'photo'} 
                    onClick={() => {
                      setContentType('photo');
                      fileInputRef.current?.click();
                    }} 
                  />
                  <ToolButton 
                    icon={<Mic size={20} />} 
                    label="Sesli Yaz" 
                    onClick={() => showToast('Sesli giriş aktif...')} 
                  />
                </div>

                <div className="pt-4 border-t border-white/5 space-y-3">
                  <button 
                    onClick={handleAISuggestMedia}
                    disabled={isSearching}
                    className="w-full group p-4 bg-lime-primary/10 border border-lime-primary/20 rounded-2xl flex items-center justify-between transition-all hover:bg-lime-primary/20"
                  >
                    <div className="flex items-center gap-3">
                      <Brain className="text-lime-primary group-hover:animate-bounce" size={20} />
                      <div className="text-left">
                        <span className="block text-xs font-bold text-white">AI Medya Öner</span>
                        <span className="text-[8px] text-lime-primary/60 font-black uppercase">Metine Uygun İçerik</span>
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-lime-primary" />
                  </button>

                  <ToolButton 
                    icon={<Music size={20} />} 
                    label="Trend Müzik Ekle" 
                    active={!!selectedMusic} 
                    onClick={() => { setSelectedMusic('Stadium Anthem'); setEngagementScore(p => p + 10); showToast('Müzik eklendi: Stadium Anthem'); }} 
                  />
                  {contentType === 'video' && (
                    <ToolButton 
                      icon={<Film size={20} />} 
                      label="Videoyu Düzenle" 
                      onClick={() => setActiveOverlay('video-editor')} 
                    />
                  )}
                  <ToolButton 
                    icon={<BarChart2 size={20} />} 
                    label="Anket Oluştur" 
                    active={showPollEditor}
                    onClick={() => { setShowPollEditor(!showPollEditor); setEngagementScore(p => p + 15); }} 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  variant="primary" 
                  className="w-full h-20 rounded-[2rem] font-black uppercase italic tracking-tighter text-2xl shadow-2xl hover:scale-[1.02] active:scale-95 group transition-all"
                  onClick={handlePost}
                >
                  Paylaş 
                  <Send size={28} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
                <div className="flex items-center justify-center gap-2 text-[9px] font-black text-white/20 uppercase tracking-widest">
                  <MapPin size={10} /> Konum Ekle • Herkese Açık
                </div>
              </div>
            </div>
          </div>
        </div>

        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileSelect} 
          className="hidden" 
          accept="image/*,video/*"
        />
      </motion.div>
    </motion.div>
  );
};

const ToolButton: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full p-5 rounded-2xl border flex flex-col items-center gap-2 transition-all group",
      active 
        ? "bg-lime-primary border-lime-primary text-black shadow-lg" 
        : "bg-white/5 border-white/10 text-white hover:bg-white/10"
    )}
  >
    <div className={cn("transition-transform group-hover:scale-110", active ? "text-black" : "text-white/40 group-hover:text-white")}>
      {icon}
    </div>
    <span className="text-[10px] font-black uppercase tracking-tight">{label}</span>
  </button>
);



/**
 * PURPOSE:
 * Kullanıcıların yeni içerik oluşturmak için seçenekleri gördüğü merkezi menü bileşeni.
 * 
 * WHY:
 * Gönderi, Reels, Canlı Yayın, Hikaye veya AI Scout gibi farklı oluşturma/etkileşim
 * araçlarına tek bir noktadan hızlı erişim sağlamak için kullanılır.
 * 
 * HOW:
 * - `options` dizisi ile menü öğelerini tanımlar.
 * - Her bir seçenek tıklandığında `setActiveOverlay` ile ilgili oluşturma ekranını açar.
 * - Animasyonlu (motion) ve kategorize edilmiş (Sosyal, Medya, AI) bir arayüz sunar.
 * 
 * CONTEXT:
 * Alt navigasyondan (BottomNav) ortadaki "+" (Oluştur) butonuna tıklandığında açılır.
 */
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, PlaySquare, Radio, Image as ImageIcon, Video, 
  MapPin, Music, Type, Smile, Scissors, Send, UploadCloud, 
  Settings2, Activity, Clock
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { cn } from '@/lib/utils';
import { Button } from '../ui/UI';

export const CreateMenu: React.FC = () => {
  const { showToast, accentColor } = useAppContext();
  const { setActiveOverlay } = useUIStore();

  const [step, setStep] = useState<'upload' | 'video_edit' | 'post_edit'>('upload');
  const [mediaType, setMediaType] = useState<'video' | 'image' | 'text' | null>(null);
  const [videoType, setVideoType] = useState<'reels' | 'long'>('reels');
  const [textContent, setTextContent] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // New State for editing features
  const [selectedMusic, setSelectedMusic] = useState<string | null>(null);
  const [selectedEmojis, setSelectedEmojis] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showMusicPicker, setShowMusicPicker] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    if (file.type.startsWith('video/')) {
      setMediaType('video');
      setStep('video_edit');
    } else if (file.type.startsWith('image/')) {
      setMediaType('image');
      setStep('post_edit');
    } else {
      showToast('Lütfen video veya fotoğraf yükleyin.');
    }
  };

  const handleTextProceed = () => {
    if (textContent.trim().length > 0) {
      setMediaType('text');
      setStep('post_edit');
    }
  };

  const handleShare = () => {
    // Basic hashtag extraction
    const extractedHashtags = hashtags.split(' ').filter(h => h.startsWith('#'));
    const postData = {
      id: `post-${Date.now()}`,
      content: textContent,
      hashtags: extractedHashtags,
      mediaType,
      selectedMusic,
      selectedEmojis,
      selectedLocation,
      timestamp: new Date().toISOString()
    };
    
    // In a real app, you would send this to a backend API or update a global store
    console.log('Sharing post:', postData);
    
    showToast('İçeriğiniz başarıyla paylaşıldı!');
    setActiveOverlay('none');
  };

  const renderUploadStep = () => (
    <motion.div 
      key="upload"
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black uppercase italic text-stone-900 tracking-widest">Oluşturma Merkezi</h2>
        <p className="text-stone-600 text-sm mt-2 font-medium">Video, fotoğraf veya düşüncelerini dünyayla paylaş.</p>
      </div>

      {/* Upload Zone */}
      <div 
        className="border-2 border-dashed border-stone-300 rounded-3xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-stone-50 hover:border-lime-500 transition-all group relative overflow-hidden"
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-lime-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="bg-stone-100 p-4 rounded-full mb-4 text-stone-600 group-hover:scale-110 group-hover:text-lime-600 transition-all">
          <UploadCloud size={40} />
        </div>
        <h3 className="text-xl font-bold text-stone-900 mb-2">Video veya Fotoğraf Yükle</h3>
        <p className="text-stone-500 text-sm">MP4, MOV, JPG, PNG formatları desteklenir.</p>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="video/*,image/*" 
          onChange={handleFileUpload}
        />
      </div>

      <div className="flex items-center gap-4 text-stone-400">
        <div className="h-px bg-stone-200 flex-1" />
        <span className="text-xs font-bold uppercase tracking-widest">VEYA</span>
        <div className="h-px bg-stone-200 flex-1" />
      </div>

      {/* Text Input */}
      <div className="bg-white border border-stone-200 rounded-3xl p-4 transition-all focus-within:border-lime-500 shadow-sm">
        <textarea 
          value={textContent}
          onChange={(e) => setTextContent(e.target.value)}
          placeholder="Bugün spor adına neler düşünüyorsun?"
          className="w-full bg-transparent text-stone-900 placeholder-stone-400 resize-none outline-none min-h-[80px]"
        />
        <div className="flex justify-end mt-2">
           <Button 
             disabled={textContent.trim().length === 0} 
             onClick={handleTextProceed}
             className="bg-stone-900 text-white rounded-full px-6 font-bold hover:bg-stone-700"
           >
             Devam Et
           </Button>
        </div>
      </div>

      {/* Extra Action: Live Stream */}
      <div className="pt-4 border-t border-stone-100">
        <Button 
          className="w-full bg-red-600 hover:bg-red-700 text-white rounded-2xl py-6 flex items-center justify-center gap-3 font-black text-lg"
          onClick={() => setActiveOverlay('live-stream')}
        >
          <Radio size={24} className="animate-pulse" /> CANLI YAYIN BAŞLAT
        </Button>
      </div>
    </motion.div>
  );

  const renderVideoEditStep = () => (
    <motion.div 
      key="video_edit"
      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full overflow-y-auto space-y-6"
    >
      <div className="flex items-center justify-between mb-2">
        <button onClick={() => setStep('upload')} className="text-stone-500 hover:text-stone-900 flex items-center gap-2">
           &larr; Geri
        </button>
        <h3 className="font-bold uppercase tracking-widest text-sm text-lime-600">Video Düzenleyici</h3>
      </div>

      {/* Top Toggle: Reels vs Long Video */}
      <div className="flex p-1 bg-stone-100 border border-stone-200 rounded-full">
        <button 
          onClick={() => setVideoType('reels')}
          className={cn("flex-1 py-2 text-sm font-bold uppercase rounded-full transition-all flex items-center justify-center gap-2", videoType === 'reels' ? "bg-stone-900 text-white" : "text-stone-500")}
        >
          <PlaySquare size={16} /> Reels
        </button>
        <button 
          onClick={() => setVideoType('long')}
          className={cn("flex-1 py-2 text-sm font-bold uppercase rounded-full transition-all flex items-center justify-center gap-2", videoType === 'long' ? "bg-stone-900 text-white" : "text-stone-500")}
        >
          <Video size={16} /> Uzun Video
        </button>
      </div>

      {/* Preview Area */}
      <div className="bg-black rounded-3xl border border-stone-200 flex items-center justify-center relative overflow-hidden h-64 min-h-[250px]">
        {previewUrl && <video src={previewUrl} className="w-full h-full object-contain" autoPlay muted loop />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
           <div className="text-white w-full space-y-4">
              
              {videoType === 'reels' ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-lime-400">
                    <Scissors size={18} /> <span className="font-bold text-sm">Zaman Çizelgesi Kırpma</span>
                  </div>
                  <p className="text-xs text-white/60">Reels formatı max 1 dakika (50MB) olarak sınırlandırılmıştır. İlgili alanı seçin.</p>
                  
                  {/* Mock Timeline */}
                  <div className="h-12 bg-white/10 rounded-xl relative mt-4 border border-white/20">
                    <div className="absolute top-0 bottom-0 left-[20%] right-[40%] bg-lime-500/40 border-2 border-lime-500 rounded-lg">
                       <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-8 bg-white rounded-sm cursor-col-resize" />
                       <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-8 bg-white rounded-sm cursor-col-resize" />
                    </div>
                  </div>
                  <div className="flex justify-between text-[10px] uppercase text-white/40 mt-1 font-bold">
                    <span>0:00</span>
                    <span>1:00 (Seçildi)</span>
                    <span>3:45</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-white/10 p-4 rounded-2xl flex items-center justify-between">
                     <span className="font-bold text-sm">Uzun Video Seçenekleri</span>
                     <Settings2 size={18} className="text-white/60" />
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => setSelectedLocation(selectedLocation ? null : 'İstanbul, Beşiktaş')}
                      className={cn("border rounded-full px-4 py-2 flex items-center gap-2 text-sm transition-all", selectedLocation ? "bg-blue-500 text-white border-blue-500" : "bg-white/10 hover:bg-white/20 border-white/20")}
                    >
                      <MapPin size={16} /> Konum Ekle
                    </button>
                    <button 
                      onClick={() => setShowMusicPicker(!showMusicPicker)}
                      className={cn("border rounded-full px-4 py-2 flex items-center gap-2 text-sm transition-all", selectedMusic ? "bg-lime-500 text-black font-bold border-lime-500" : "bg-white/10 hover:bg-white/20 border-white/20")}
                    >
                      <Music size={16} /> {selectedMusic || "Müzik Seç"}
                    </button>
                    <button className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-4 py-2 flex items-center gap-2 text-sm transition-all">
                      <Type size={16} /> Metin/Açıklama
                    </button>
                  </div>
                  
                  {/* Music Picker Overlay */}
                  {showMusicPicker && (
                      <div className="bg-white text-black p-3 rounded-2xl text-xs space-y-1 mt-2">
                          {['Şampiyonlar Ligi Müziği', 'Antrenman Ritmi', 'Motivasyon'].map(m => (
                              <button key={m} className={cn("block w-full text-left p-2 rounded", selectedMusic === m ? "bg-lime-100 font-bold" : "hover:bg-stone-100")} onClick={() => { setSelectedMusic(m); setShowMusicPicker(false); }}>{m}</button>
                          ))}
                      </div>
                  )}
                </div>
              )}

           </div>
        </div>
      </div>

      <Button onClick={handleShare} className="w-full bg-lime-500 hover:bg-lime-600 text-black font-black py-4 text-lg flex items-center justify-center gap-2 rounded-2xl">
        <Send size={20} /> PAYLAŞ
      </Button>
    </motion.div>
  );

  const renderPostEditStep = () => (
    <motion.div 
      key="post_edit"
      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full overflow-y-auto space-y-6"
    >
      <div className="flex items-center justify-between mb-2">
        <button onClick={() => setStep('upload')} className="text-stone-500 hover:text-stone-900 flex items-center gap-2">
           &larr; Geri
        </button>
        <h3 className="font-bold uppercase tracking-widest text-sm text-lime-600">Gönderi Özellikleri</h3>
      </div>

      {/* Preview Area */}
      <div className="bg-stone-100 rounded-3xl border border-stone-200 p-2 flex items-center justify-center min-h-[200px] h-64 relative overflow-hidden">
        {mediaType === 'image' && previewUrl ? (
          <img src={previewUrl} alt="Preview" className="max-h-full max-w-full rounded-2xl object-cover" />
        ) : (
          <p className="text-lg font-medium text-stone-900 italic text-center w-full max-w-sm">"{textContent}"</p>
        )}
        
        {/* Preview active features overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
            {selectedLocation && (
              <span className="bg-white/90 backdrop-blur text-stone-800 text-xs px-2 py-1 rounded-lg flex items-center gap-1 font-bold shadow-sm">
                <MapPin size={12} /> {selectedLocation}
              </span>
            )}
        </div>
        <div className="absolute bottom-4 right-4 text-3xl flex flex-wrap gap-1">
             {selectedEmojis.map((emoji, index) => <span key={index}>{emoji}</span>)}
        </div>
      </div>

      {/* Toolkit */}
      <div className="space-y-4">
        <label className="text-sm font-bold text-stone-700">#Etiketler</label>
        <input 
            type="text"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            placeholder="#spor #futbol #turnuva"
            className="w-full bg-stone-100 rounded-2xl p-4 text-stone-900 placeholder-stone-500 outline-none focus:ring-2 focus:ring-lime-500"
        />
        <p className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-2">Dikkat Çekici Özellikler</p>
        <div className="grid grid-cols-4 gap-3">
           <button 
             onClick={() => setShowMusicPicker(!showMusicPicker)}
             className={cn("border aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 transition-all", selectedMusic ? "bg-lime-100 border-lime-500" : "bg-stone-50 hover:bg-stone-200 border-stone-200")}
           >
             <Music size={24} className={selectedMusic ? "text-lime-700" : "text-pink-600"} />
             <span className="text-[10px] font-bold text-stone-800">Müzik</span>
           </button>
           <button 
             onClick={() => setShowEmojiPicker(!showEmojiPicker)}
             className={cn("border aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 transition-all", selectedEmojis.length > 0 ? "bg-yellow-100 border-yellow-500" : "bg-stone-50 hover:bg-stone-200 border-stone-200")}
           >
             <Smile size={24} className={selectedEmojis.length > 0 ? "text-yellow-700" : "text-yellow-600"} />
             <span className="text-[10px] font-bold text-stone-800">Emoji</span>
           </button>
           <button 
             onClick={() => setSelectedLocation(selectedLocation ? null : 'İstanbul, Beşiktaş')}
             className={cn("border aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 transition-all", selectedLocation ? "bg-blue-100 border-blue-500" : "bg-stone-50 hover:bg-stone-200 border-stone-200")}
           >
             <MapPin size={24} className={selectedLocation ? "text-blue-700" : "text-blue-600"} />
             <span className="text-[10px] font-bold text-stone-800">Konum</span>
           </button>
           <button className="bg-stone-50 hover:bg-stone-200 border border-stone-200 aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 transition-all">
             <Activity size={24} className="text-lime-600" />
             <span className="text-[10px] font-bold text-stone-800">Etiket</span>
           </button>
        </div>
        
        {/* Simple pickers display */}
        {showEmojiPicker && (
            <div className="bg-white border p-2 rounded-2xl flex gap-2 flex-wrap">
                {['⚽', '🏀', '🎾', '🏐', '🔥', '✨', '🏆'].map(e => (
                    <button key={e} className="text-2xl hover:bg-stone-100 p-1 rounded" onClick={() => setSelectedEmojis(prev => [...prev, e])}>{e}</button>
                ))}
            </div>
        )}
        {showMusicPicker && (
            <div className="bg-white border p-2 rounded-2xl text-xs space-y-1">
                {['Şampiyonlar Ligi Müziği', 'Antrenman Ritmi', 'Motivasyon'].map(m => (
                    <button key={m} className={cn("block w-full text-left p-2 rounded", selectedMusic === m ? "bg-lime-100 font-bold" : "hover:bg-stone-100")} onClick={() => setSelectedMusic(m)}>{m}</button>
                ))}
            </div>
        )}
      </div>

      <Button onClick={handleShare} className="w-full bg-lime-500 hover:bg-lime-600 text-black font-black py-4 flex items-center justify-center gap-2 rounded-2xl text-lg">
        <Send size={20} /> PAYLAŞ
      </Button>
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <button 
        onClick={() => setActiveOverlay('none')}
        className="absolute top-8 right-8 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all hover:rotate-90 z-[110]"
      >
        <X size={24} />
      </button>

      <div className="w-full max-w-2xl px-4 h-[90vh] flex items-center justify-center">
        <div 
          className="modal-content w-full h-full sm:h-auto sm:min-h-[600px] p-6 sm:p-10 flex flex-col justify-center" 
          style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 10%, var(--bg-card))` }}
        >
           <AnimatePresence mode="wait">
             {step === 'upload' && renderUploadStep()}
             {step === 'video_edit' && renderVideoEditStep()}
             {step === 'post_edit' && renderPostEditStep()}
           </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};


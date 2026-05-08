/**
 * PURPOSE:
 * Kullanıcıların yeni bir Reels (kısa dikey video) çekmesini veya oluşturmasını sağlayan arayüz.
 *
 * WHY:
 * TikTok veya Instagram Reels benzeri bir video kayıt, düzenleme ve paylaşma deneyimi yaşatmak için.
 *
 * HOW:
 * - Kamera önizlemesi (mock görüntü kullanılarak) sunar.
 * - Kayıt süresi, başlatma/durdurma fonksiyonları (`startRecording`, `stopRecording`) barındırır.
 * - Müzik, efekt, hız ve metin (caption) gibi araçlar sunar.
 * - Video kaydedildikten sonra paylaşım (`handleShare`) ekranına geçer.
 *
 * CONTEXT:
 * `CreateMenu` üzerinden "Reels Oluştur" seçeneğine tıklandığında açılır.
 */
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Camera,
  Video,
  Music,
  Sparkles,
  Scissors,
  Mic,
  Zap,
  Play,
  Check,
  ChevronRight,
  Share2,
  Info,
  PlaySquare,
  Image as ImageIcon,
} from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button, Avatar } from "../ui/UI";
import { cn } from "@/lib/utils";

/**
 * PURPOSE:
 * Reels oluşturma ve kayıt modalı.
 */
export const ReelsCreationOverlay: React.FC = () => {
  const { setActiveOverlay, showToast, currentUser, accentColor, setPosts } =
    useAppContext();
  const [isRecording, setIsRecording] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [duration, setDuration] = useState(0);
  const [selectedMusic, setSelectedMusic] = useState(
    "Champion Sound - Official",
  );
  const [selectedEffect, setSelectedEffect] = useState("Vibrant");
  const [showMusicMenu, setShowMusicMenu] = useState(false);
  const [showEffectMenu, setShowEffectMenu] = useState(false);
  const [caption, setCaption] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recordIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: true,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    }
    setupCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startRecording = () => {
    if (isRecording || !streamRef.current) return;
    setIsRecording(true);
    setDuration(0);
    chunksRef.current = [];

    const mediaRecorder = new MediaRecorder(streamRef.current);
    mediaRecorderRef.current = mediaRecorder;

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      setVideoPreviewUrl(url);
      setIsFinished(true);
      showToast("Video başarıyla kaydedildi! 🎬");
    };

    mediaRecorder.start();

    recordIntervalRef.current = setInterval(() => {
      setDuration((prev) => {
        if (prev >= 60) {
          stopRecording();
          return 60;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopRecording = () => {
    if (!isRecording) return;
    setIsRecording(false);
    if (recordIntervalRef.current) {
      clearInterval(recordIntervalRef.current);
      recordIntervalRef.current = null;
    }

    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        showToast(
          "Dosya boyutu çok büyük! En fazla 50 MB video yükleyebilirsiniz.",
        );
        return;
      }
      if (file.type.startsWith("video/")) {
        setSelectedFile(file);
        const url = URL.createObjectURL(file);
        setVideoPreviewUrl(url);
        setIsFinished(true);
        showToast("Video yüklendi!");
      } else {
        showToast("Lütfen geçerli bir video dosyası seçin.");
      }
    }
  };

  const handleShare = () => {
    if (!videoPreviewUrl && !isFinished) {
      showToast("Paylaşmadan önce bir video çekmeli veya yüklemelisiniz.");
      return;
    }

    const contentStr =
      caption || `#${currentUser.branch.toLowerCase()} #VitaPlatz #Reels`;
    const newReel: any = {
      id: `reel-${Date.now()}`,
      authorId: currentUser.id,
      type: "reel",
      visibility: "public",
      content: contentStr,
      media:
        videoPreviewUrl ||
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
      mediaType: "video",
      hashtags:
        contentStr.match(/#[\p{L}0-9_]+/gu)?.map((t) => t.substring(1)) || [],
      likes: 0,
      comments: 0,
      shares: 0,
      reposts: 0,
      views: 0,
      likedBy: [],
      timestamp: new Date().toISOString(),
      isMVP: false,
      repostedBy: [],
      music: selectedMusic,
      effect: selectedEffect,
    };

    setPosts((prev) => [newReel, ...prev]);
    showToast("Reels başarıyla paylaşıldı! Anasayfada görebilirsin. 🔥");
    setActiveOverlay("none");
  };

  useEffect(() => {
    return () => {
      if (videoPreviewUrl && videoPreviewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(videoPreviewUrl);
      }
      if (recordIntervalRef.current) clearInterval(recordIntervalRef.current);
    };
  }, [videoPreviewUrl]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
      style={{
        backgroundColor: `color-mix(in srgb, ${accentColor} 20%, #000)`,
      }}
    >
      <div
        className="modal-content !border-white/10 p-0 h-full"
        style={{
          backgroundColor: `color-mix(in srgb, ${accentColor} 20%, #000)`,
        }}
      >
        {/* Camera Preview Simulation */}
        <div className="absolute inset-0 z-0 bg-black">
          {videoPreviewUrl ? (
            <video
              src={videoPreviewUrl}
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
              style={{
                filter:
                  selectedEffect === "Vintage"
                    ? "sepia(0.5) contrast(1.1)"
                    : selectedEffect === "Cyberpunk"
                      ? "hue-rotate(90deg) saturate(1.5)"
                      : "none",
              }}
            />
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover opacity-80 scale-x-[-1]"
                style={{
                  filter:
                    selectedEffect === "Vintage"
                      ? "sepia(0.5) contrast(1.1)"
                      : selectedEffect === "Cyberpunk"
                        ? "hue-rotate(90deg) saturate(1.5)"
                        : "none",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
            </>
          )}
        </div>

        {/* Header */}
        <div className="relative z-10 p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-pink-500 uppercase tracking-[0.2em]">
              Yaratıcı Mod
            </span>
            <h2 className="text-4xl font-display font-black text-white italic uppercase tracking-tighter leading-none">
              Reels <span className="text-pink-500">Oluştur</span>
            </h2>
          </div>
          <button
            onClick={() => setActiveOverlay("none")}
            className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-all hover:rotate-90"
          >
            <X size={24} />
          </button>
        </div>

        {/* Recording Progress */}
        <div className="relative z-10 px-8 pt-2">
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
            <motion.div
              className="h-full bg-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.6)]"
              initial={{ width: 0 }}
              animate={{ width: `${(duration / 60) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">
              00:{duration.toString().padStart(2, "0")}
            </span>
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">
              01:00
            </span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
          {!isFinished ? (
            <div className="w-full h-full flex flex-col">
              {/* Side Tools */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-6">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 transition-all hover:bg-lime-primary hover:text-black">
                    <ImageIcon size={20} />
                  </div>
                  <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">
                    Yükle
                  </span>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    accept="video/*"
                    className="hidden"
                  />
                </button>

                <button
                  onClick={() => setShowMusicMenu(!showMusicMenu)}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div
                    className={cn(
                      "w-12 h-12 bg-black/40 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 transition-all",
                      showMusicMenu ? "bg-pink-500" : "group-hover:bg-pink-500",
                    )}
                  >
                    <Music size={20} />
                  </div>
                  <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">
                    Müzik
                  </span>
                </button>
                <button
                  onClick={() => setShowEffectMenu(!showEffectMenu)}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div
                    className={cn(
                      "w-12 h-12 bg-black/40 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 transition-all",
                      showEffectMenu
                        ? "bg-pink-500"
                        : "group-hover:bg-pink-500",
                    )}
                  >
                    <Sparkles size={20} />
                  </div>
                  <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">
                    Efekt
                  </span>
                </button>
              </div>

              {/* Music/Effect Menus */}
              {(showMusicMenu || showEffectMenu) && (
                <div className="absolute right-20 top-1/2 -translate-y-1/2 w-48 bg-black/80 backdrop-blur-xl rounded-2xl border border-white/10 p-2 space-y-1 shadow-2xl z-50">
                  {showMusicMenu &&
                    [
                      "Champion Sound - Official",
                      "Street Basketball Mix",
                      "Stadium Echoes",
                      "Lo-Fi Chill",
                    ].map((m) => (
                      <button
                        key={m}
                        onClick={() => {
                          setSelectedMusic(m);
                          setShowMusicMenu(false);
                          showToast(`Müzik Seçildi: ${m}`);
                        }}
                        className={cn(
                          "w-full text-left px-3 py-2 text-xs rounded-lg transition-colors",
                          selectedMusic === m
                            ? "bg-pink-500/20 text-pink-500 font-bold"
                            : "text-white/60 hover:bg-white/10",
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  {showEffectMenu &&
                    [
                      "Doğal",
                      "Vibrant",
                      "Vintage",
                      "Cyberpunk",
                      "Black & White",
                    ].map((e) => (
                      <button
                        key={e}
                        onClick={() => {
                          setSelectedEffect(e);
                          setShowEffectMenu(false);
                          showToast(`Efekt: ${e}`);
                        }}
                        className={cn(
                          "w-full text-left px-3 py-2 text-xs rounded-lg transition-colors",
                          selectedEffect === e
                            ? "bg-lime-primary/20 text-lime-primary font-bold"
                            : "text-white/60 hover:bg-white/10",
                        )}
                      >
                        {e}
                      </button>
                    ))}
                </div>
              )}

              <div className="flex-1" />

              {/* Record Button */}
              <div className="p-12 flex flex-col items-center gap-6">
                <div className="flex items-center gap-8">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex flex-col items-center justify-center text-white hover:bg-lime-primary hover:text-black transition-all group active:scale-90"
                  >
                    <ImageIcon size={24} />
                  </button>

                  <button
                    onMouseDown={startRecording}
                    onMouseUp={stopRecording}
                    className={cn(
                      "w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all active:scale-95",
                      isRecording ? "border-pink-500 p-2" : "border-white p-1",
                    )}
                  >
                    <div
                      className={cn(
                        "w-full h-full transition-all",
                        isRecording
                          ? "bg-pink-500 rounded-xl scale-75"
                          : "bg-white rounded-full",
                      )}
                    />
                  </button>

                  <button className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex flex-center text-white/20 cursor-not-allowed">
                    <Zap size={24} />
                  </button>
                </div>

                <div className="text-center space-y-1">
                  <p className="text-white font-black text-xs uppercase tracking-widest">
                    {isRecording
                      ? "KAYDEDİLİYOR..."
                      : "BAŞLAMAK İÇİN BASILI TUT"}
                  </p>
                  {!isRecording && (
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
                      veya cihazından yüklemek için soldaki butona tıkla
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="w-full max-w-md p-6 space-y-6"
            >
              <div className="logo-style-card !bg-white/5 !border-white/10 space-y-6 shadow-2xl">
                <div className="flex gap-6">
                  <div className="w-32 h-48 bg-white/5 rounded-2xl border border-white/10 overflow-hidden relative group cursor-pointer">
                    {videoPreviewUrl ? (
                      <video
                        src={videoPreviewUrl}
                        className="w-full h-full object-cover"
                        muted
                      />
                    ) : (
                      <img
                        src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=300&q=80"
                        className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        alt="Thumbnail"
                      />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play
                        size={32}
                        className="text-white"
                        fill="currentColor"
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">
                      Açıklama
                    </span>
                    <textarea
                      placeholder="Harika bir açıklama yaz..."
                      className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/20 text-sm resize-none h-32"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <ToolIndicator
                    icon={<Music size={18} />}
                    label="Müzik"
                    value={selectedMusic}
                    color="text-pink-500"
                  />
                  <ToolIndicator
                    icon={<Sparkles size={18} />}
                    label="Efekt"
                    value={selectedEffect}
                    color="text-lime-primary"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setIsFinished(false)}
                  className="flex-1 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-black uppercase tracking-widest transition-all active:scale-95"
                >
                  Yeniden Çek
                </button>
                <button
                  onClick={handleShare}
                  className="flex-2 py-5 bg-pink-500 text-black font-black uppercase italic tracking-tighter text-xl rounded-2xl shadow-[0_20px_40px_rgba(236,72,153,0.2)] hover:bg-pink-600 transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  PAYLAŞ <Share2 size={20} />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ToolIndicator: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}> = ({ icon, label, value, color }) => (
  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-colors">
    <div className="flex items-center gap-3">
      <div className={cn("transition-transform group-hover:scale-110", color)}>
        {icon}
      </div>
      <span className="text-xs font-bold text-white/80 uppercase tracking-wider">
        {label}
      </span>
    </div>
    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">
      {value}
    </span>
  </div>
);

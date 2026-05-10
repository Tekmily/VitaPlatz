import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Scissors, Music, Type, Sticker, Check } from 'lucide-react';
import { Button } from '@/components/ui/UI';
import { cn } from '@/lib/utils';

interface VideoEditorProps {
  onClose: () => void;
}

export const VideoEditor: React.FC<VideoEditorProps> = ({ onClose }) => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setVideoUrl(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      className="fixed inset-0 z-50 bg-black flex flex-col"
    >
      <div className="p-4 flex justify-between items-center bg-black/80">
        <button onClick={onClose} className="text-white"><X /></button>
        <h2 className="text-white font-bold">Video Düzenleyici</h2>
        <Button variant="ghost" className="text-white"><Check /></Button>
      </div>

      <div className="flex-grow flex items-center justify-center bg-zinc-900 relative">
        {!videoUrl ? (
          <label className="text-white bg-zinc-800 p-6 rounded-lg cursor-pointer">
            Video Yükle
            <input type="file" accept="video/mp4,video/quicktime" onChange={handleFileChange} className="hidden" />
          </label>
        ) : (
          <video ref={videoRef} src={videoUrl} className="max-h-full max-w-full" controls playsInline />
        )}
      </div>

      <div className="p-4 bg-zinc-950 flex justify-around">
        <button className="text-white flex flex-col items-center"><Scissors size={24} /> Kırp</button>
        <button className="text-white flex flex-col items-center"><Music size={24} /> Müzik</button>
        <button className="text-white flex flex-col items-center"><Type size={24} /> Metin</button>
        <button className="text-white flex flex-col items-center"><Sticker size={24} /> Sticker</button>
      </div>
    </motion.div>
  );
};

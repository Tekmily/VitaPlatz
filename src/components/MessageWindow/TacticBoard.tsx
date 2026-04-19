import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as fabric from 'fabric';
import { motion } from 'motion/react';
import { X, Layout, Pencil, MousePointer2, Trash2, Share2, Ruler, Square, Circle as CircleIcon } from 'lucide-react';
import { Button } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';
import { PitchSVG } from './PitchSVG'; // Yeni SVG bileşeni

interface TacticBoardProps {
  onClose: () => void;
  onShare: (imageData: string) => void;
}

const SPORTS = ['Futbol', 'Halı Saha', 'Basketbol', 'Voleybol', 'Tenis', 'Hentbol', 'Buz Hokeyi', 'Boş'];

export const TacticBoard: React.FC<TacticBoardProps> = ({ onClose, onShare }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fabricCanvasInstance = useRef<fabric.Canvas | null>(null);
  const [fabricCanvas, setFabricCanvas] = useState<fabric.Canvas | null>(null);
  const [mode, setMode] = useState<'select' | 'draw'>('select');
  const [activeSport, setActiveSport] = useState<string>('Futbol');
  const { accentColor } = useAppContext();

  // Player numbering states
  const [teamACount, setTeamACount] = useState(1);
  const [teamBCount, setTeamBCount] = useState(1);

  useEffect(() => {
    if (!canvasRef.current || fabricCanvasInstance.current) return;

    // Canvas boyutlarını container ile eşle
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 750,
      height: 450,
      selection: true,
    });

    fabricCanvasInstance.current = canvas;
    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
      fabricCanvasInstance.current = null;
      setFabricCanvas(null);
    };
  }, []);

  const addPlayer = (color: string, textColor: string, isTeamA: boolean) => {
    if (!fabricCanvas) return;
    // ... addPlayer aynı kalacak

    const currentCount = isTeamA ? teamACount : teamBCount;
    const label = `${isTeamA ? 'A' : 'B'}${currentCount}`;

    if (isTeamA) setTeamACount(p => p + 1);
    else setTeamBCount(p => p + 1);

    const circle = new fabric.Circle({
      radius: 12,
      fill: color,
      stroke: 'white',
      strokeWidth: 2,
      originX: 'center',
      originY: 'center',
    });

    const text = new fabric.Text(label, {
      fontSize: 10,
      fontFamily: 'Inter',
      fontWeight: 'bold',
      fill: textColor,
      originX: 'center',
      originY: 'center',
    });

    const group = new fabric.Group([circle, text], {
      left: isTeamA ? 200 : 400, // Spawn positions
      top: 200,
      originX: 'center',
      originY: 'center',
      hasControls: false, // Disallow resizing for uniform players
      selectable: true,
      hoverCursor: 'grab',
      moveCursor: 'grabbing',
    });

    fabricCanvas.add(group);
    fabricCanvas.setActiveObject(group);
  };

  const toggleDrawMode = () => {
    if (!fabricCanvas) return;
    const newMode = mode === 'draw' ? 'select' : 'draw';
    setMode(newMode);
    
    if (newMode === 'draw') {
      fabricCanvas.isDrawingMode = true;
      fabricCanvas.freeDrawingBrush = new fabric.PencilBrush(fabricCanvas);
      fabricCanvas.freeDrawingBrush.width = 4;
      fabricCanvas.freeDrawingBrush.color = accentColor;
    } else {
      fabricCanvas.isDrawingMode = false;
    }
  };

  const clearBoard = () => {
    if (!fabricCanvas) return;
    // Sadece nesneleri (oyuncular, çizimler) temizle, sahayı (background) sakla
    fabricCanvas.getObjects().forEach(obj => {
      if (obj.selectable || obj.type === 'path') {
        fabricCanvas.remove(obj);
      }
    });
    setTeamACount(1);
    setTeamBCount(1);
    fabricCanvas.renderAll();
  };

  const shareTactic = () => {
    if (!fabricCanvas) return;
    const dataURL = fabricCanvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 1,
    });
    onShare(dataURL);
    onClose();
  };

  return createPortal(
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-3xl flex flex-col p-4 md:p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-lime-primary/10 rounded-xl flex items-center justify-center text-lime-primary border border-lime-primary/20">
            <Layout size={24} strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-lg font-black italic uppercase tracking-widest text-white leading-none">Taktik Tahtası</h3>
            <p className="text-xs text-white/50 font-medium tracking-wide mt-1 flex items-center gap-1">
              <Ruler size={10} /> Görsel Oyun Planı Tasarla
            </p>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 rounded-full transition-all text-white/50 hover:text-white"
        >
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 relative">
        {/* Canvas Area */}
        <div className="flex-1 bg-[#09090b] rounded-[2.5rem] border-2 border-white/10 overflow-hidden flex items-center justify-center relative shadow-[0_0_80px_-20px_rgba(0,0,0,0.8)]">
          <div className="w-[750px] h-[450px] relative shadow-2xl rounded-2xl overflow-hidden scale-[0.45] sm:scale-[0.75] lg:scale-100 origin-center transition-transform">
             {/* Saha SVGsi */}
            <div className="absolute inset-0">
               <PitchSVG sport={activeSport} accentColor={accentColor} />
            </div>
            {/* Canvas - Sadece oyuncular ve çizimler için */}
            <canvas ref={canvasRef} className="absolute inset-0 z-10" />
          </div>
          
          {/* Pitch Info Badge */}
          <div className="absolute top-8 left-8 bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/70">{activeSport} Sahası</span>
          </div>
          
          {/* Floating Toolbar */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-xl border border-white/10 p-2 rounded-2xl flex items-center gap-2 z-20 shadow-2xl">
            <button 
              onClick={() => setMode('select')}
              className={cn(
                "w-12 h-12 flex items-center justify-center rounded-xl transition-all",
                mode === 'select' ? "bg-white text-black shadow-lg" : "text-white/40 hover:bg-white/10 hover:text-white"
              )}
              title="Seç / Taşı"
            >
              <MousePointer2 size={20} />
            </button>
            <button 
              onClick={toggleDrawMode}
              className={cn(
                "w-12 h-12 flex items-center justify-center rounded-xl transition-all",
                mode === 'draw' ? "bg-lime-primary text-black shadow-[0_0_15px_rgba(163,230,53,0.3)]" : "text-white/40 hover:bg-white/10 hover:text-white"
              )}
              title="Serbest Çizim"
            >
              <Pencil size={20} />
            </button>
            <div className="w-px h-8 bg-white/10 mx-2" />
            <button 
              onClick={clearBoard}
              className="w-12 h-12 flex items-center justify-center rounded-xl text-red-500 hover:bg-red-500/10 hover:border-red-500/30 border border-transparent transition-all"
              title="Tahtayı Temizle"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="w-full md:w-[320px] flex flex-col gap-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
            <div className="flex items-center gap-2 opacity-50 mb-2">
              <Square size={14} />
              <div className="text-xs font-black uppercase tracking-widest text-white">Saha Seçimi</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SPORTS.map(sport => (
                <button
                  key={sport}
                  onClick={() => setActiveSport(sport)}
                  className={cn(
                    "py-3 px-2 rounded-xl text-[10px] font-black uppercase tracking-wider border-2 transition-all cursor-pointer relative overflow-hidden group",
                    activeSport === sport 
                      ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.1)]" 
                      : "bg-[#121214] text-white/30 border-white/5 hover:border-white/20 hover:text-white"
                  )}
                >
                  {activeSport === sport && (
                    <motion.div layoutId="sport-active" className="absolute inset-0 bg-white" />
                  )}
                  <span className="relative z-10">{sport}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
            <div className="flex items-center gap-2 opacity-50 mb-2">
              <CircleIcon size={14} />
              <div className="text-xs font-black uppercase tracking-widest text-white">Oyuncu Ekle</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => addPlayer('#ef4444', 'white', true)} // Red
                className="flex flex-col items-center justify-center gap-3 p-4 bg-[#121214] border-2 border-red-500/10 rounded-2xl hover:border-red-500/40 hover:bg-red-500/5 transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-red-500 border-4 border-white/20 shadow-[0_0_20px_rgba(239,68,68,0.3)] flex items-center justify-center relative">
                  <span className="text-[10px] font-black text-white drop-shadow-md">A{teamACount}</span>
                  <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-white/30 group-hover:text-red-400 transition-colors">Takım A Ekle</span>
              </button>
              
              <button 
                onClick={() => addPlayer('#3b82f6', 'white', false)} // Blue
                className="flex flex-col items-center justify-center gap-3 p-4 bg-[#121214] border-2 border-blue-500/10 rounded-2xl hover:border-blue-500/40 hover:bg-blue-500/5 transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-blue-500 border-4 border-white/20 shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center justify-center relative">
                  <span className="text-[10px] font-black text-white drop-shadow-md">B{teamBCount}</span>
                  <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-white/30 group-hover:text-blue-400 transition-colors">Takım B Ekle</span>
              </button>
            </div>
          </div>

          <div className="mt-auto">
            <Button 
              variant="primary" 
              className="w-full h-[60px] rounded-2xl gap-3 text-base font-black italic uppercase tracking-wider shadow-[0_0_20px_rgba(163,230,53,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-transform"
              onClick={shareTactic}
            >
              <Share2 size={20} />
              TAKTİĞİ PAYLAŞ
            </Button>
          </div>
        </div>
      </div>
    </motion.div>,
    document.body
  );
};

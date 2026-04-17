import React, { useEffect, useRef, useState } from 'react';
import * as fabric from 'fabric';
import { motion } from 'motion/react';
import { X, Layout, Pencil, MousePointer2, Trash2, Share2, Square, Circle as CircleIcon, Move } from 'lucide-react';
import { Button } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

interface TacticBoardProps {
  onClose: () => void;
  onShare: (imageData: string) => void;
}

export const TacticBoard: React.FC<TacticBoardProps> = ({ onClose, onShare }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<fabric.Canvas | null>(null);
  const [mode, setMode] = useState<'select' | 'draw'>('select');
  const [activeSport, setActiveSport] = useState<'Football' | 'Basketball'>('Football');
  const { accentColor } = useAppContext();

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 600,
      height: 400,
      backgroundColor: '#064e3b', // Deep green
    });

    setFabricCanvas(canvas);

    // Initial setup: Add a pitch
    drawPitch(canvas, activeSport);

    return () => {
      canvas.dispose();
    };
  }, []);

  useEffect(() => {
    if (!fabricCanvas) return;
    drawPitch(fabricCanvas, activeSport);
  }, [activeSport, fabricCanvas]);

  const drawPitch = (canvas: fabric.Canvas, sport: string) => {
    canvas.clear();
    canvas.backgroundColor = '#064e3b';

    if (sport === 'Football') {
      // Outer border
      const border = new fabric.Rect({
        left: 20,
        top: 20,
        width: 560,
        height: 360,
        fill: 'transparent',
        stroke: 'rgba(255,255,255,0.4)',
        strokeWidth: 2,
        selectable: false,
        evented: false,
      });
      canvas.add(border);

      // Halfway line
      const halfway = new fabric.Line([300, 20, 300, 380], {
        stroke: 'rgba(255,255,255,0.4)',
        strokeWidth: 2,
        selectable: false,
        evented: false,
      });
      canvas.add(halfway);

      // Center circle
      const centerCircle = new fabric.Circle({
        left: 250,
        top: 150,
        radius: 50,
        fill: 'transparent',
        stroke: 'rgba(255,255,255,0.4)',
        strokeWidth: 2,
        selectable: false,
        evented: false,
      });
      canvas.add(centerCircle);

      // Penalty areas
      const leftBox = new fabric.Rect({
        left: 20,
        top: 100,
        width: 80,
        height: 200,
        fill: 'transparent',
        stroke: 'rgba(255,255,255,0.4)',
        strokeWidth: 2,
        selectable: false,
        evented: false,
      });
      canvas.add(leftBox);

      const rightBox = new fabric.Rect({
        left: 500,
        top: 100,
        width: 80,
        height: 200,
        fill: 'transparent',
        stroke: 'rgba(255,255,255,0.4)',
        strokeWidth: 2,
        selectable: false,
        evented: false,
      });
      canvas.add(rightBox);
    } else if (sport === 'Basketball') {
       // Placeholder for basketball pitch
       const border = new fabric.Rect({
        left: 20,
        top: 20,
        width: 560,
        height: 360,
        fill: 'transparent',
        stroke: 'rgba(255,255,255,0.4)',
        strokeWidth: 2,
        selectable: false,
        evented: false,
      });
      canvas.add(border);
      
      const halfway = new fabric.Line([300, 20, 300, 380], {
        stroke: 'rgba(255,255,255,0.4)',
        strokeWidth: 2,
        selectable: false,
        evented: false,
      });
      canvas.add(halfway);
    }

    canvas.renderAll();
  };

  const addPlayer = (color: string, label: string) => {
    if (!fabricCanvas) return;

    const circle = new fabric.Circle({
      radius: 15,
      fill: color,
      stroke: 'white',
      strokeWidth: 2,
      originX: 'center',
      originY: 'center',
    });

    const text = new fabric.Text(label, {
      fontSize: 12,
      fontFamily: 'Arial',
      fontWeight: 'bold',
      fill: 'white',
      originX: 'center',
      originY: 'center',
    });

    const group = new fabric.Group([circle, text], {
      left: 100,
      top: 100,
      hasControls: false,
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
      fabricCanvas.freeDrawingBrush.width = 3;
      fabricCanvas.freeDrawingBrush.color = accentColor;
    } else {
      fabricCanvas.isDrawingMode = false;
    }
  };

  const clearBoard = () => {
    if (!fabricCanvas) return;
    fabricCanvas.getObjects().forEach(obj => {
      if (obj.selectable) fabricCanvas.remove(obj);
    });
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

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute inset-0 z-[150] bg-black/95 backdrop-blur-2xl flex flex-col p-4 md:p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-lime-primary/10 rounded-xl flex items-center justify-center text-lime-primary">
            <Layout size={20} />
          </div>
          <div>
            <h3 className="text-sm font-black italic uppercase tracking-widest text-white">Taktik Tahtası</h3>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-tighter">Görsel Oyun Planı Tasarla</p>
          </div>
        </div>
        <button onClick={onClose} className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-full transition-all text-white/40 hover:text-white">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6">
        {/* Canvas Area */}
        <div className="flex-1 bg-white/5 rounded-[2rem] border border-white/10 overflow-hidden flex items-center justify-center relative group">
          <canvas ref={canvasRef} className="max-w-full max-h-full shadow-2xl rounded-xl" />
          
          {/* Floating Toolbar */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-xl border border-white/10 p-2 rounded-2xl flex items-center gap-2 z-20 shadow-2xl">
            <button 
              onClick={() => setMode('select')}
              className={cn(
                "w-10 h-10 flex items-center justify-center rounded-xl transition-all",
                mode === 'select' ? "bg-white text-black" : "text-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              <MousePointer2 size={18} />
            </button>
            <button 
              onClick={toggleDrawMode}
              className={cn(
                "w-10 h-10 flex items-center justify-center rounded-xl transition-all",
                mode === 'draw' ? "bg-white text-black" : "text-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              <Pencil size={18} />
            </button>
            <div className="w-px h-6 bg-white/10 mx-1" />
            <button 
              onClick={clearBoard}
              className="w-10 h-10 flex items-center justify-center rounded-xl text-red-500 hover:bg-red-500/10 transition-all"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="w-full md:w-64 space-y-6">
          <div className="space-y-4">
            <div className="text-[10px] font-black uppercase tracking-widest text-white/40">Saha Seçimi</div>
            <div className="grid grid-cols-2 gap-2">
              {(['Football', 'Basketball'] as const).map(sport => (
                <button
                  key={sport}
                  onClick={() => setActiveSport(sport)}
                  className={cn(
                    "py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                    activeSport === sport ? "bg-white text-black border-white" : "bg-white/5 text-white/40 border-white/10 hover:bg-white/10"
                  )}
                >
                  {sport === 'Football' ? 'Futbol' : 'Basketbol'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-[10px] font-black uppercase tracking-widest text-white/40">Oyuncu Ekle</div>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => addPlayer('#ef4444', '1')} 
                className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl hover:bg-red-500/20 transition-all group"
              >
                <div className="w-6 h-6 rounded-full bg-red-500 border-2 border-white shadow-lg" />
                <span className="text-[10px] font-black text-white/60 group-hover:text-white">TAKIM A</span>
              </button>
              <button 
                onClick={() => addPlayer('#3b82f6', '1')} 
                className="flex items-center gap-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl hover:bg-blue-500/20 transition-all group"
              >
                <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white shadow-lg" />
                <span className="text-[10px] font-black text-white/60 group-hover:text-white">TAKIM B</span>
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10">
            <Button 
              variant="primary" 
              className="w-full h-14 rounded-2xl gap-3 text-sm font-black italic uppercase tracking-wider"
              onClick={shareTactic}
            >
              <Share2 size={18} /> TAKTİĞİ PAYLAŞ
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

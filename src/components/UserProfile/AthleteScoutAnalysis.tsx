import React from 'react';
import { motion } from 'motion/react';
import { 
  Target, TrendingUp, Star, Award, Zap, Activity, 
  MessageSquare, UserPlus, FileText, CheckCircle2, 
  ArrowUpRight, BarChart3, Shield, Info, Files
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Badge, Avatar } from '../ui/UI';
import { cn } from '@/lib/utils';

interface AthleteScoutAnalysisProps {
  athlete: any;
}

export const AthleteScoutAnalysis: React.FC<AthleteScoutAnalysisProps> = ({ athlete }) => {
  const { accentColor, showToast, setIsMessageWindowOpen } = useAppContext();

  const metrics = [
    { label: 'Technical Ability', value: 88, color: 'bg-lime-primary' },
    { label: 'Physicality', value: 72, color: 'bg-blue-500' },
    { label: 'Tactical Awareness', value: 91, color: 'bg-amber-500' },
    { label: 'Mental Strength', value: 85, color: 'bg-purple-500' },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Scout Badge Overlay */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-lime-primary/10 flex items-center justify-center text-lime-primary">
              <Target size={20} />
           </div>
           <div>
              <h3 className="text-sm font-black uppercase tracking-widest leading-none">Scout Analysis Mode</h3>
              <p className="text-[10px] text-white/40 uppercase font-black tracking-tighter mt-1">Professional Data Evaluation</p>
           </div>
        </div>
        <Badge className="bg-lime-primary text-black font-black italic text-[10px] py-1 px-4 border-none uppercase shadow-[0_0_15px_rgba(163,230,53,0.3)]">Highly Recommended</Badge>
      </div>

      {/* Metrics Radar / Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card-base p-6 bg-white/5 border-white/5">
           <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-6 flex items-center gap-2">
             <BarChart3 size={14} /> Performance Breakdown
           </h4>
           <div className="space-y-6">
              {metrics.map((m, i) => (
                <div key={i} className="space-y-2">
                   <div className="flex justify-between items-end">
                      <span className="text-[10px] font-bold uppercase tracking-tight">{m.label}</span>
                      <span className="text-xs font-black italic">{m.value}%</span>
                   </div>
                   <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${m.value}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className={cn("h-full rounded-full", m.color)}
                      />
                   </div>
                </div>
              ))}
           </div>
        </div>

        <div className="space-y-4">
           <div className="card-base p-6 bg-white/5 border-white/5 flex flex-col justify-between h-full">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-4 flex items-center gap-2">
                  <Star size={14} /> Scouting Insight
                </h4>
                <p className="text-xs text-white/70 leading-relaxed font-medium italic">
                  "Exhibits exceptional vision in the final third. High work rate and disciplined positioning. 
                  Recommended for top-tier club trials in the upcoming transfer window."
                </p>
              </div>
              <div className="flex items-center gap-4 mt-6 pt-6 border-t border-white/5">
                 <div className="text-center flex-1">
                    <div className="text-xl font-black italic text-lime-primary">€4.2M</div>
                    <div className="text-[8px] font-black uppercase tracking-widest opacity-30">Est. Value</div>
                 </div>
                 <div className="w-px h-8 bg-white/5" />
                 <div className="text-center flex-1">
                    <div className="text-xl font-black italic text-blue-500">A+</div>
                    <div className="text-[8px] font-black uppercase tracking-widest opacity-30">Consistency</div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
         <Button 
           className="h-14 bg-white text-black font-black uppercase italic tracking-tighter shadow-xl group"
           onClick={() => {
             showToast('Recruitment request sent to agent.');
             setIsMessageWindowOpen(true);
           }}
         >
           <MessageSquare size={18} className="mr-2" /> RECRUIT ATHLETE
           <ArrowUpRight size={14} className="ml-auto opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
         </Button>
         <Button 
           variant="outline" 
           className="h-14 border-white/10 hover:bg-white/5 font-black uppercase italic text-xs tracking-tighter"
           onClick={() => showToast('Athlete added to your scout watchlist.')}
         >
           <Target size={18} className="mr-2" /> ADD TO WATCHLIST
         </Button>
      </div>

      {/* Evaluation Log */}
      <div className="card-base p-6 bg-white/5 border-white/5 overflow-hidden relative">
         <div className="absolute top-0 right-0 p-4 opacity-5">
            <Files size={80} />
         </div>
         <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-6">Expert Assessments</h4>
         <div className="space-y-4">
            {[
              { scout: 'M. Pellegrini', role: 'Head Scout', rating: 4.8, comment: 'Incredible stamina, needs better finishing.' },
              { scout: 'S. Kostic', role: 'Talent Analyst', rating: 4.5, comment: 'Tactical genius for his age.' },
            ].map((evalItem, i) => (
              <div key={i} className="flex gap-4 p-4 bg-black/20 rounded-2xl border border-white/5">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-black text-xs">{evalItem.scout[0]}</div>
                 <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                       <span className="text-xs font-bold">{evalItem.scout} <span className="text-[9px] opacity-40 font-normal ml-1">[{evalItem.role}]</span></span>
                       <div className="flex items-center gap-0.5 text-yellow-400">
                          <Star size={10} fill="currentColor" />
                          <span className="text-[10px] font-black">{evalItem.rating}</span>
                       </div>
                    </div>
                    <p className="text-[11px] text-white/60 italic leading-tight">"{evalItem.comment}"</p>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

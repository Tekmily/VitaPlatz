import React from "react";
import { motion } from "motion/react";
import { Trophy, Users, Zap, X, Star, Calendar, Radio } from "lucide-react";
import { Card, Button } from "../ui/UI";
import { cn } from "@/lib/utils";
import { useData } from "@/context/DataContext";

interface SportsHubDropdownProps {
  onClose: () => void;
}

const MatchCard = ({ match }: any) => {
  const isLive = match.status === "live";
  return (
    <div className="bg-bg-secondary p-3 rounded-lg border border-text-primary/5 cursor-pointer hover:border-[var(--accent-color)] transition-all flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm">
            {`${match.teamA.name} - ${match.teamB.name}`}
          </span>
        </div>
        {isLive && <Radio size={12} className="text-red-500 animate-pulse" />}
      </div>
      <span className="text-[10px] text-text-primary/60 truncate">
        {`${match.teamA.score} - ${match.teamB.score}`}
      </span>
    </div>
  );
};

const TournamentCard = ({ tournament }: any) => (
  <div className="flex flex-col gap-2 p-3 bg-bg-secondary rounded-lg border border-text-primary/5 hover:border-[var(--accent-color)] transition-all cursor-pointer">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div>
          <span className="font-bold text-sm block">{tournament.name}</span>
          <span className="text-[10px] text-text-primary/50">
            {tournament.sport}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const SportsHubDropdown: React.FC<SportsHubDropdownProps> = ({
  onClose,
}) => {
  const { matches = [], tournaments = [] } = useData() || {};

  const liveMatches = matches.filter(
    (m) => m.status === "live",
  );
  const recentMatches = matches
    .filter((m) => m.status !== "live")
    .slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute top-16 right-4 sm:right-auto sm:left-20 w-[90vw] sm:w-[400px] z-[100]"
    >
      <Card className="bg-bg-primary/95 backdrop-blur-2xl border border-text-primary/10 shadow-2xl p-4">
        <div className="flex items-center justify-between mb-4 border-b border-text-primary/10 pb-4">
          <h2 className="text-lg font-black text-text-primary flex items-center gap-2">
            <Trophy className="text-[var(--accent-color)]" /> Spor Merkezi
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X size={18} />
          </Button>
        </div>

        <div className="space-y-6 overflow-y-auto max-h-[70vh] no-scrollbar">
          {/* Leagues */}
          <section>
            <h3 className="text-[10px] font-bold text-text-primary/50 uppercase tracking-widest mb-3 flex items-center gap-1">
              <Radio size={12} className="text-red-500" /> Canlı Karşılaşmalar
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {liveMatches.length > 0 ? (
                liveMatches.map((m) => <MatchCard key={m.id} match={m} />)
              ) : (
                <p className="text-xs text-text-primary/50 italic col-span-2">
                  Canlı maç bulunamadı.
                </p>
              )}
            </div>
          </section>

          {/* Teams */}
          <section>
            <h3 className="text-[10px] font-bold text-text-primary/50 uppercase tracking-widest mb-3 flex items-center gap-1">
              <Trophy size={12} /> Yaklaşan Turnuvalar
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {tournaments.slice(0, 4).map((t: any) => (
                <TournamentCard key={t.id} tournament={t} />
              ))}
            </div>
          </section>

          {/* Other Matches */}
          <section>
            <h3 className="text-[10px] font-bold text-text-primary/50 uppercase tracking-widest mb-3 flex items-center gap-1">
              <Zap size={12} /> Diğer Karşılaşmalar
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {recentMatches.map((s) => (
                <div
                  key={s.id}
                  className="bg-bg-secondary p-2 rounded text-center border border-text-primary/5 hover:border-[var(--accent-color)] cursor-pointer"
                >
                  <span className="text-xs font-bold truncate block">
                    {s.sport}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </Card>
    </motion.div>
  );
};

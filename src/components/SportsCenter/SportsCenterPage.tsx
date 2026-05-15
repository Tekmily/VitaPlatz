import React from "react";
import { Card } from "../ui/UI";
import { Star, Users, Zap, Trophy, Timer } from "lucide-react";
import { useData } from "@/context/DataContext";
import { format } from "date-fns";

export const SportsCenterPage: React.FC = () => {
  const { matches, tournaments } = useData();

  // Create mock matches if there is no data
  const dMatches = matches.length > 0 ? matches : [
    { id: "mock-match-1", status: "live", teamA: { name: "Kartallar", score: 2 }, teamB: { name: "Aslanlar", score: 1 }, timestamp: new Date().toISOString() },
    { id: "mock-match-2", status: "live", teamA: { name: "Fenerbahçe", score: 0 }, teamB: { name: "Beşiktaş", score: 0 }, timestamp: new Date().toISOString() },
    { id: "mock-match-3", status: "upcoming", teamA: { name: "Şahinler", score: 0 }, teamB: { name: "Kurtlar", score: 0 }, timestamp: new Date(Date.now() + 86400000).toISOString() },
    { id: "mock-match-4", status: "upcoming", teamA: { name: "Anadolu Efes", score: 0 }, teamB: { name: "Pınar Karşıyaka", score: 0 }, timestamp: new Date(Date.now() + 172800000).toISOString() },
  ];

  // Create mock tournaments if there is no data
  const dTournaments = tournaments.length > 0 ? tournaments : [
    { id: "mock-tourn-1", name: "Bahar Kupası Futbol Turnuvası", startDate: new Date(Date.now() + 259200000).toISOString(), sport: "Football" },
    { id: "mock-tourn-2", name: "Şehirlerarası Basketbol Ligi", startDate: new Date(Date.now() + 864000000).toISOString(), sport: "Basketball" },
    { id: "mock-tourn-3", name: "Yaz Tenis Şampiyonası", startDate: new Date(Date.now() + 1209600000).toISOString(), sport: "Tennis" },
  ];

  const liveMatches = dMatches.filter(
    (m) => m.status === "live",
  );
  const upcomingMatches = dMatches
    .filter((m) => m.status !== "live")
    .slice(0, 4);

  return (
    <div className="px-0 py-6 w-full space-y-8">
      <h1 className="text-3xl font-black text-text-primary px-6">Spor Merkezi</h1>

      {/* Live Matches */}
      <section>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary px-6">
          <Star size={20} className="text-red-500 animate-pulse" /> Canlı
          Karşılaşmalar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-6 md:px-6">
          {liveMatches.length > 0 ? (
            liveMatches.map((m) => (
              <Card
                key={m.id}
                className="p-4 bg-bg-secondary border-red-500/30 flex justify-between items-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-black px-2 py-1 tracking-widest uppercase">
                  Canlı
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <div>
                    <h3 className="font-bold">
                      {`${m.teamA.name} vs ${m.teamB.name}`}
                    </h3>
                    <p className="text-sm text-text-primary/60">
                      {`${m.teamA.score} - ${m.teamB.score}`}
                    </p>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <p className="text-sm text-text-primary/50 italic px-6">
              Şu an aktif canlı karşılaşma bulunmamaktadır.
            </p>
          )}
        </div>
      </section>

      {/* Tournaments */}
      <section>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary px-6">
          <Trophy size={20} className="text-[var(--accent-color)]" /> Yaklaşan
          Turnuvalar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-6 md:px-6">
          {dTournaments.slice(0, 4).map((t) => (
            <Card
              key={t.id}
              className="p-4 bg-bg-secondary border-border-primary/10 flex flex-col justify-between"
            >
              <div className="flex items-center gap-3">
                <h3 className="font-bold text-lg">{t.name}</h3>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-text-primary/60">
                <span className="flex items-center gap-1">
                  <Timer size={14} />{" "}
                  {t.startDate
                    ? format(new Date(t.startDate), "dd MMM yyyy")
                    : "Tarih Belirsiz"}
                </span>
                <span className="font-mono bg-bg-primary px-3 py-1 rounded shadow-inner">
                  {t.sport}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Upcoming Matches */}
      <section>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-text-primary px-6">
          <Zap size={20} className="text-[var(--accent-color)]" /> Diğer
          Karşılaşmalar
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-6 md:px-6">
          {upcomingMatches.map((m) => (
            <Card
              key={m.id}
              className="p-4 bg-bg-secondary border-border-primary/10 text-center hover:border-[var(--accent-color)] cursor-pointer transition-colors"
            >
              <span className="font-bold block mb-1">{`${m.teamA.name} - ${m.teamB.name}`}</span>
              <span className="text-xs text-text-primary/50">
                {m.timestamp ? format(new Date(m.timestamp), "dd MMM yyyy HH:mm") : "Tarih Belirsiz"}
              </span>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

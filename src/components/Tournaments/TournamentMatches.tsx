import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Users } from 'lucide-react';
import { Button } from '../ui/UI';

export const TournamentMatches = ({ tournamentId }: { tournamentId: string }) => {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, [tournamentId]);

  const fetchMatches = async () => {
    try {
      const res = await axios.get(`/api/v1/tournaments/${tournamentId}/matches`);
      setMatches(res.data);
    } catch (e) {
      console.error('Maçlar yüklenemedi', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Yükleniyor...</div>;

  return (
    <div className="space-y-4 pt-4 border-t border-text-primary/10">
      <h3 className="text-xl font-bold flex items-center gap-2">
        <Calendar size={20} />
        Maç Çizelgesi
      </h3>
      {matches.length === 0 ? (
        <p className="text-text-primary/50 text-sm">Henüz maç tanımlanmadı.</p>
      ) : (
        <div className="space-y-2">
          {matches.map(m => (
            <div key={m.id} className="p-3 bg-text-primary/5 rounded-xl flex items-center justify-between text-sm">
              <span className="font-bold">{m.team1} vs {m.team2}</span>
              <span className="text-xs text-text-primary/60">{new Date(m.match_time).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

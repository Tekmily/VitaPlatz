import { SportBranch } from './enums';

export interface Match {
  id: string;
  sport: SportBranch;
  teamA: { name: string; logo: string; score: number };
  teamB: { name: string; logo: string; score: number };
  status: 'live' | 'upcoming' | 'finished';
  minute?: number;
  timestamp: string;
  image?: string;
  channel?: string;
  predictions?: { userId: string; teamA: number; teamB: number }[];
  city?: string;
  latitude?: number;
  longitude?: number;
}

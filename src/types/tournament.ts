// © Yusuf Tekmil - All Rights Reserved

export interface TournamentTeam {
  id: string;
  name: string;
  logo: string;
  members?: string[];
}

export interface TournamentMatch {
  id: string;
  round: number;
  position: number;
  teamAId: string | 'TBD';
  teamBId: string | 'TBD';
  teamAScore: number;
  teamBScore: number;
  status: 'upcoming' | 'live' | 'finished';
  winnerId?: string;
  matchTime?: string;
}

export interface Tournament {
  id: string;
  name: string;
  sport: string;
  status: 'upcoming' | 'open' | 'ongoing' | 'finished';
  image: string;
  location: string;
  reward: string;
  participants: number;
  maxParticipants: number;
  startDate: string;
  organizer: string;
  lat: number;
  lng: number;
  teams: TournamentTeam[];
  matches: TournamentMatch[];
  followedBy?: string[];
  ranking?: any[];
}

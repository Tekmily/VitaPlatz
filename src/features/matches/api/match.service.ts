import { Match } from '@/types';
import { apiClient } from '@/api';

export const MatchService = {
  getMatches: async (): Promise<Match[]> => {
    // In production: return apiClient.get('/matches');
    await new Promise(resolve => setTimeout(resolve, 1500));
    return [
      {
        id: 'm1',
        sport: 'Football',
        status: 'live',
        teamA: { name: 'Real Madrid', logo: '⚽', score: 2 },
        teamB: { name: 'Barcelona', logo: '⚽', score: 1 },
        timestamp: 'Bugün 22:00',
        minute: 74,
        channel: 'beIN Sports',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'm2',
        sport: 'Basketball',
        status: 'upcoming',
        teamA: { name: 'Lakers', logo: '🏀', score: 0 },
        teamB: { name: 'Warriors', logo: '🏀', score: 0 },
        timestamp: 'Yarın 04:00',
        channel: 'NBA TV'
      },
    ];
  }
};

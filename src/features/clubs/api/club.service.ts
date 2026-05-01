import { apiClient } from '@/api';
import { Club } from '@/types';

export const ClubService = {
  getClubs: async (): Promise<Club[]> => {
    // Gerçek API entegrasyonu: return apiClient.get('/clubs');
    await new Promise(resolve => setTimeout(resolve, 1200)); // Simüle gecikme
    return [
      { id: '1', name: 'Elite Football Academy', logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=club1', members: 156, branch: 'Football', wins: 45, points: 135, xp: 5000, bio: 'Elite football training.' },
      { id: '2', name: 'City Basket Club', logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=club2', members: 89, branch: 'Basketball', wins: 22, points: 66, xp: 2000, bio: 'Community basketball.' },
      { id: '3', name: 'Tennis Masters', logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=club3', members: 42, branch: 'Tennis', wins: 15, points: 45, xp: 1500, bio: 'Tennis masters community.' },
    ];
  }
};

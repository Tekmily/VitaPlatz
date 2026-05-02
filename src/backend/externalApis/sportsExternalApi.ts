// src/backend/externalApis/sportsExternalApi.ts
import { API_KEYS } from '@/config/apiKeys';

export interface Team {
  id: string;
  name: string;
  logo: string;
  league: string;
  sport: string;
  country: string;
}

export const sportsExternalApi = {
  getTeams: async (league: string = 'Bundesliga'): Promise<Team[]> => {
    // Using simple fetch simulation if actual API call fails
    try {
      const response = await fetch(`https://www.thesportsdb.com/api/v1/json/${API_KEYS.SPORTS}/search_all_teams.php?l=${league}`);
      const data = await response.json();
      
      return (data.teams || []).map((t: any) => ({
        id: t.idTeam,
        name: t.strTeam,
        logo: t.strTeamBadge,
        league: t.strLeague,
        sport: t.strSport,
        country: t.strCountry
      }));
    } catch (e) {
      return [];
    }
  }
};

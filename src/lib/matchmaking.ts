import { User, SportBranch } from '@/types';
import { SPORT_ROLES } from '@/constants/roles';

export interface MatchScore {
  userId: string;
  score: number; // 0 to 1
  reason: string;
}

/**
 * Basic matchmaking algorithm based on Sport and Roles
 */
export const calculateMatchScore = (userA: User, userB: User): MatchScore => {
  let score = 0;
  let reason = '';

  const sportA = userA.preferredSport || userA.branch;
  const sportB = userB.preferredSport || userB.branch;

  // 1. Same Sport (Essential for a good match)
  if (sportA === sportB && sportA) {
    score += 0.5;
    reason = `${sportA} tutkunu`;
    
    // 2. Complementary Roles
    // Example: Football Striker matches with Football Goalkeeper or Defender
    if (userA.sportRole && userB.sportRole) {
      if (sportA === 'Football') {
        const roleA = userA.sportRole;
        const roleB = userB.sportRole;
        
        // Define complementary logic
        if ((roleA === 'Forvet' && (roleB === 'Kaleci' || roleB === 'Defans')) ||
            (roleA === 'Kaleci' && roleB === 'Forvet') ||
            (roleA === 'Orta Saha' && (roleB === 'Forvet' || roleB === 'Defans'))) {
          score += 0.4;
          reason = `Aranan ${roleB} bulundu`;
        } else if (roleA === roleB) {
          score += 0.1; // Still okay to play with same role
          reason = `Aynı pozisyon partneri`;
        }
      } else if (sportA === 'Tennis') {
        // In tennis, same branch is good for partners
        score += 0.3;
        reason = `Tenis partneri`;
      }
      // Add more sports logic as needed
    }
  }

  // 3. Level Matching
  if (userA.level === userB.level && userA.level) {
    score += 0.1;
  }

  return {
    userId: userB.id,
    score: Math.min(score, 1),
    reason
  };
};

export const getSuggestedMatches = (currentUser: User, allUsers: User[], limit: number = 5): (User & { matchScore: number, matchReason: string })[] => {
  if (!currentUser) return [];

  return allUsers
    .filter(u => u.id !== currentUser.id)
    .map(u => {
      const match = calculateMatchScore(currentUser, u);
      return {
        ...u,
        matchScore: Math.round(match.score * 100),
        matchReason: match.reason
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit);
};

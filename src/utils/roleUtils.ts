
import { User } from '@/types';
import { ACCOUNT_ROLES } from '@/constants/roles';

/**
 * Checks if the user has a management/administrator role.
 * These roles should NOT have access to player-specific features like Tactic Board.
 */
export const isUserManagement = (user: User | null): boolean => {
  if (!user) return false;

  // Check explicit role property if it matches any dangerous role
  const managementRoles = ['admin', 'owner', 'facility_manager', 'superadmin'];
  if (user.role && managementRoles.includes(user.role)) return true;

  // Check accountRole which usually holds the localized name from ACCOUNT_ROLES
  if (user.accountRole) {
    const commercialRoles = ACCOUNT_ROLES.commercial.roles.map(r => r.name);
    if (commercialRoles.includes(user.accountRole)) return true;
    
    // Specifically check for club managers if they are in other groups (though likely in commercial)
    if (user.accountRole.includes('Yönetici') || user.accountRole.includes('Operasyon')) {
      return true;
    }
  }

  return false;
};

/**
 * Checks if the user is a player/athlete.
 */
export const isPlayer = (user: User | null): boolean => {
  if (!user) return false;
  if (isUserManagement(user)) return false;
  
  // If accountRole is explicitly "Sporcu (Athlete)" or similar
  if (user.accountRole === 'Sporcu (Athlete)') return true;
  
  // Default to true for standard users if not explicitly management
  return true;
};

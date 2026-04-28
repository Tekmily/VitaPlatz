/**
 * PURPOSE:
 * Uygulama için sanal bir kullanıcı veritabanı ve kimlik doğrulama servisi sağlar.
 * 
 * WHY:
 * Gerçek bir backend olmadığı durumlarda test ve demo için güvenilir bir veri kaynağı sunar.
 */

export const VIRTUAL_DB = {
  users: [
    { email: 'superadmin@vita.com', password: 'vita123', role: 'superadmin', name: 'Yusuf Tekmil', appRole: 'SuperAdmin' },
    { email: 'scout@vita.com', password: 'vita123', role: 'user', name: 'Scout Pro', appRole: 'Scout' },
    { email: 'coach@vita.com', password: 'vita123', role: 'user', name: 'Coach Alex', appRole: 'Coach' },
    { email: 'referee@vita.com', password: 'vita123', role: 'user', name: 'Test Referee', appRole: 'Referee' },
    { email: 'doctor@vita.com', password: 'vita123', role: 'user', name: 'Dr. Health', appRole: 'Doctor' },
    { email: 'club@vita.com', password: 'vita123', role: 'owner', name: 'Club Owner', appRole: 'ClubManager' },
    { email: 'facility@vita.com', password: 'vita123', role: 'owner', name: 'Facility Manager', appRole: 'FacilityManager' },
    { email: 'event@vita.com', password: 'vita123', role: 'owner', name: 'Event Planner', appRole: 'EventManager' },
    { email: 'sponsor@vita.com', password: 'vita123', role: 'sponsor', name: 'Global Sponsor', appRole: 'Sponsor' },
    { email: 'media@vita.com', password: 'vita123', role: 'user', name: 'Media Pro', appRole: 'Commentator' },
    { email: 'user@vita.com', password: 'vita123', role: 'user', name: 'Standard Athlete', appRole: 'Athlete' }
  ]
};

export const virtualAuthService = {
  login: async (email: string, password: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user = VIRTUAL_DB.users.find(u => u.email === email && u.password === password);
    if (user) {
      return {
        id: user.appRole || 'user',
        email: user.email,
        name: user.name,
        role: user.role
      };
    }
    throw new Error('Geçersiz e-posta veya şifre.');
  }
};

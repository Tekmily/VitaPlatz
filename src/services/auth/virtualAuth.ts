/**
 * PURPOSE:
 * Uygulama için sanal bir kullanıcı veritabanı ve kimlik doğrulama servisi sağlar.
 * 
 * WHY:
 * Gerçek bir backend olmadığı durumlarda test ve demo için güvenilir bir veri kaynağı sunar.
 */

export const VIRTUAL_DB = {
  users: [
    { email: 'yusuftekmil.YT@gmail.com', username: 'yusuftekmil', password: 'vita123', role: 'superadmin', name: 'Yusuf Tekmil', appRole: 'SuperAdmin' },
    { email: 'scout@vita.com', username: 'scout_pro', password: 'vita123', role: 'user', name: 'Scout Pro', appRole: 'Scout' },
    { email: 'coach@vita.com', username: 'coach_alex', password: 'vita123', role: 'user', name: 'Coach Alex', appRole: 'Coach' },
    { email: 'referee@vita.com', username: 'referee_master', password: 'vita123', role: 'user', name: 'Test Referee', appRole: 'Referee' },
    { email: 'doctor@vita.com', username: 'dr_health', password: 'vita123', role: 'user', name: 'Dr. Health', appRole: 'Doctor' },
    { email: 'club@vita.com', username: 'club_owner', password: 'vita123', role: 'owner', name: 'Club Owner', appRole: 'ClubManager' },
    { email: 'facility@vita.com', username: 'facility_mgr', password: 'vita123', role: 'owner', name: 'Facility Manager', appRole: 'FacilityManager' },
    { email: 'event@vita.com', username: 'event_pro', password: 'vita123', role: 'owner', name: 'Event Planner', appRole: 'EventManager' },
    { email: 'sponsor@vita.com', username: 'sponsor_brand', password: 'vita123', role: 'sponsor', name: 'Global Sponsor', appRole: 'Sponsor' },
    { email: 'media@vita.com', username: 'spiker', password: 'vita123', role: 'user', name: 'Media Pro', appRole: 'Commentator' },
    { email: 'user@vita.com', username: 'standard_user', password: 'vita123', role: 'user', name: 'Standard Athlete', appRole: 'Athlete' },
    { email: 'free@test.com', username: 'free_user', password: 'vita123', role: 'user', name: 'Ücretsiz Kullanıcı', appRole: 'Free Athlete' },
    { email: 'pro@test.com', username: 'pro_user', password: 'vita123', role: 'user', name: 'Profesyonel Kullanıcı', appRole: 'Pro Athlete' },
    { email: 'elit@test.com', username: 'elit_user', password: 'vita123', role: 'user', name: 'Elit Kullanıcı', appRole: 'Elite Athlete' }
  ]
};

export const virtualAuthService = {
  login: async (identifier: string, password: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user = VIRTUAL_DB.users.find(u => 
      (u.email === identifier || u.username === identifier) && u.password === password
    );
    if (user) {
      return {
        id: user.appRole || 'user',
        email: user.email,
        username: user.username,
        name: user.name,
        role: user.role
      };
    }
    throw new Error('Geçersiz e-posta, kullanıcı adı veya şifre.');
  }
};

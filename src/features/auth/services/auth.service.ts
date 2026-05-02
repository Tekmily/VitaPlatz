/**
 * AuthService: Kimlik doğrulama işlemlerini yönetir.
 */

export const VIRTUAL_DB = {
  users: [
    { email: 'superadmin@vita.com', phone: '+905550000001', password: 'vita123', role: 'superadmin', name: 'Yusuf Tekmil', appRole: 'SuperAdmin' },
    { email: 'scout@vita.com', phone: '+905550000002', password: 'vita123', role: 'user', name: 'Scout Pro', appRole: 'Scout' },
    { email: 'coach@vita.com', phone: '+905550000003', password: 'vita123', role: 'user', name: 'Coach Alex', appRole: 'Coach' },
    { email: 'referee@vita.com', phone: '+905550000004', password: 'vita123', role: 'user', name: 'Test Referee', appRole: 'Referee' },
    { email: 'doctor@vita.com', phone: '+905550000005', password: 'vita123', role: 'user', name: 'Dr. Health', appRole: 'Doctor' },
    { email: 'club@vita.com', phone: '+905550000006', password: 'vita123', role: 'owner', name: 'Club Owner', appRole: 'ClubManager' },
    { email: 'facility@vita.com', phone: '+905550000007', password: 'vita123', role: 'owner', name: 'Facility Manager', appRole: 'FacilityManager' },
    { email: 'event@vita.com', phone: '+905550000008', password: 'vita123', role: 'owner', name: 'Event Planner', appRole: 'EventManager' },
    { email: 'sponsor@vita.com', phone: '+905550000009', password: 'vita123', role: 'sponsor', name: 'Global Sponsor', appRole: 'Sponsor' },
    { email: 'media@vita.com', phone: '+905550000010', password: 'vita123', role: 'user', name: 'Media Pro', appRole: 'Commentator' },
    { email: 'user@vita.com', phone: '+905550000011', password: 'vita123', role: 'user', name: 'Standard Athlete', appRole: 'Athlete' },
    { email: 'free@test.com', phone: '+905550000012', password: 'vita123', role: 'user', name: 'Ücretsiz Kullanıcı', appRole: 'FreeUser' },
    { email: 'pro@test.com', phone: '+905550000013', password: 'vita123', role: 'user', name: 'Profesyonel Kullanıcı', appRole: 'ProUser' },
    { email: 'elit@test.com', phone: '+905550000014', password: 'vita123', role: 'user', name: 'Elit Kullanıcı', appRole: 'ElitUser' }
  ]
};

export const authService = {
  login: async (identifier: string, password?: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Login with identifier (email or phone) and password, or only phone (for OTP simulated login later)
    const normalizedIdentifier = identifier.trim().toLowerCase();
    
    const user = VIRTUAL_DB.users.find(u => 
      (u.email.toLowerCase() === normalizedIdentifier || u.phone === normalizedIdentifier) && 
      (!password || u.password === password)
    );
    
    if (user) {
      return {
        id: user.appRole || 'user',
        email: user.email,
        phone: user.phone,
        name: user.name,
        role: user.role
      };
    }
    throw new Error('Geçersiz kullanıcı adı, telefon veya şifre.');
  },
  
  register: async (data: { email?: string, phone?: string, password?: string, name: string }) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      id: 'NewUser',
      email: data.email || '',
      phone: data.phone || '',
      name: data.name,
      role: 'user'
    };
  },

  resetPassword: async (identifier: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const normalizedIdentifier = identifier.trim().toLowerCase();
    const user = VIRTUAL_DB.users.find(u => 
      u.email.toLowerCase() === normalizedIdentifier || u.phone === normalizedIdentifier
    );
    
    if (user) {
      return true; // Sent
    }
    throw new Error('Bu bilgilere ait kullanıcı bulunamadı.');
  },

  logout: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return true;
  }
};

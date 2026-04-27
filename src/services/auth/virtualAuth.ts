/**
 * PURPOSE:
 * Uygulama için sanal bir kullanıcı veritabanı ve kimlik doğrulama servisi sağlar.
 * 
 * WHY:
 * Gerçek bir backend olmadığı durumlarda test ve demo için güvenilir bir veri kaynağı sunar.
 */

export const VIRTUAL_DB = {
  users: [
    { email: 'user@vitaplatz.com', password: 'user123', role: 'user', name: 'Standart Kullanıcı' },
    { email: 'admin@vitaplatz.com', password: 'admin123', role: 'admin', name: 'Yönetici' },
    { email: 'owner@vitaplatz.com', password: 'owner123', role: 'owner', name: 'Kulüp Yöneticisi' },
    { email: 'facility@vitaplatz.com', password: 'facility123', role: 'facility_manager', name: 'Tesis Yöneticisi' },
    { email: 'event@vitaplatz.com', password: 'event123', role: 'event_manager', name: 'Etkinlik Yöneticisi' },
    { email: 'sponsor@vitaplatz.com', password: 'sponsor123', role: 'sponsor', name: 'Sponsor' },
    { email: 'yusuftekmil@vitaplatz.com', password: 'vita123', role: 'superadmin', name: 'Yusuf Tekmil' },
    { email: 'superadmin@test.com', password: '123456', role: 'superadmin', name: 'Test Super' }
  ]
};

export const virtualAuthService = {
  login: async (email: string, password: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user = VIRTUAL_DB.users.find(u => u.email === email && u.password === password);
    if (user) {
      return {
        id: user.role === 'superadmin' ? '1' : user.role === 'admin' ? '2' : user.role === 'owner' ? '3' : user.role === 'facility_manager' ? '4' : user.role === 'event_manager' ? '5' : user.role === 'sponsor' ? '6' : '7',
        email: user.email,
        name: user.name,
        role: user.role
      };
    }
    throw new Error('Geçersiz e-posta veya şifre.');
  }
};

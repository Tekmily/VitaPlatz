import { useAuthStore } from '../store/useAuthStore';
import { authService } from '../services/auth.service';

/**
 * useAuthActions: Kimlik doğrulama iş mantığı (Logic Layer).
 */
export const useAuthActions = () => {
  const { setUser, setToken, logout: clearStore } = useAuthStore();

  const login = async (identifier: string, pass?: string) => {
    try {
      // Servis katmanından gelen veriyi kontrol et
      const user = await authService.login(identifier, pass);
      
      // State güncelle
      setUser({
        id: user.id,
        email: user.email,
        phone: user.phone,
        name: user.name,
        role: user.role,
        avatar: (user as any).avatar
      });
      
      const fakeToken = 'v-jwt-' + Math.random().toString(36).substring(7);
      setToken(fakeToken);
      localStorage.setItem('vita_token', fakeToken);
      
      return user;
    } catch (error) {
      throw error;
    }
  };

  const register = async (data: { email?: string, phone?: string, password?: string, name: string }) => {
    try {
      const user = await authService.register(data);
      
      setUser({
        id: user.id,
        email: user.email,
        phone: user.phone,
        name: user.name,
        role: user.role
      });
      
      const fakeToken = 'v-jwt-' + Math.random().toString(36).substring(7);
      setToken(fakeToken);
      localStorage.setItem('vita_token', fakeToken);
      
      return user;
    } catch (error) {
      throw error;
    }
  };

  const resetPassword = async (identifier: string) => {
    return authService.resetPassword(identifier);
  };

  const logout = async () => {
    await authService.logout();
    localStorage.removeItem('vita_token');
    clearStore();
  };

  return { login, register, resetPassword, logout };
};

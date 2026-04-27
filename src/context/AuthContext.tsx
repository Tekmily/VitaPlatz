// © Yusuf Tekmil - All Rights Reserved
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { User, PresenceStatus } from '@/types';
import { DataRepository } from '@/services/api/repository';

interface AuthContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  currentUser: User;
  setCurrentUser: React.Dispatch<React.SetStateAction<User>>;
  updateCurrentUser: (data: Partial<User>) => void;
  updatePresence: (status: PresenceStatus) => void;
  login: (email: string) => Promise<void>;
  logout: () => void;
  authTrigger: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authTrigger, setAuthTrigger] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem('vita_token'));
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('vita_user');
    return saved ? JSON.parse(saved) : { id: '0', name: 'Guest', username: 'guest', avatar: '', location: '', bio: '', followers: [], following: [] };
  });

  const login = useCallback(async (email: string) => {
    try {
      const { token, user } = await DataRepository.auth.login(email);
      localStorage.setItem('vita_token', token);
      localStorage.setItem('vita_user', JSON.stringify(user));
      setCurrentUser(user);
      setIsAuthenticated(true);
      setAuthTrigger(prev => prev + 1);
    } catch (e) {
      console.error("Login failed:", e);
      throw e;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('vita_token');
    localStorage.removeItem('vita_user');
    setIsAuthenticated(false);
    setAuthTrigger(prev => prev + 1);
  }, []);

  useEffect(() => {
    // Sync with localStorage
    if (currentUser) {
      localStorage.setItem('vita_user', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  const updateCurrentUser = useCallback((data: Partial<User>) => {
    setCurrentUser(prev => ({ ...prev, ...data }));
  }, []);

  const updatePresence = useCallback((status: PresenceStatus) => {
    setCurrentUser(prev => ({ ...prev, presence: status }));
  }, []);

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      setIsAuthenticated, 
      currentUser, 
      setCurrentUser, 
      updateCurrentUser,
      updatePresence,
      login,
      logout,
      authTrigger
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

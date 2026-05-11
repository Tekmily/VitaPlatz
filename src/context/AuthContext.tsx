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
  login: (identifier: string, password?: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  resetPassword: (identifier: string) => Promise<void>;
  logout: () => void;
  authTrigger: number;
  isAppLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const GUEST_USER: User = { 
  id: '0', 
  name: 'Guest', 
  username: 'guest', 
  avatar: '', 
  location: '', 
  bio: '', 
  followers: [], 
  following: [] 
} as any;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authTrigger, setAuthTrigger] = useState(0);
  const [currentUser, setCurrentUser] = useState<User>(() => {
    if (typeof window === 'undefined') return GUEST_USER;
    const saved = localStorage.getItem('v_user');
    return saved ? JSON.parse(saved) : GUEST_USER;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('v_token');
  });
  const [isAppLoading, setIsAppLoading] = useState(false);

  const login = useCallback(async (identifier: string, password?: string) => {
    try {
      const { token, user } = await DataRepository.auth.login(identifier, password);
      localStorage.setItem('v_token', token);
      localStorage.setItem('v_user', JSON.stringify(user));
      setCurrentUser(user);
      setIsAuthenticated(true);
      setAuthTrigger(prev => prev + 1);
    } catch (e) {
      console.error("Login failed:", e);
      throw e;
    }
  }, []);

  const register = useCallback(async (data: any) => {
    try {
      const { token, user } = await DataRepository.auth.register(data);
      localStorage.setItem('v_token', token);
      localStorage.setItem('v_user', JSON.stringify(user));
      setCurrentUser(user);
      setIsAuthenticated(true);
      setAuthTrigger(prev => prev + 1);
    } catch (e) {
      console.error("Register failed:", e);
      throw e;
    }
  }, []);

  const resetPassword = useCallback(async (identifier: string) => {
    try {
      await DataRepository.auth.resetPassword(identifier);
    } catch (e) {
      console.error("Reset password failed:", e);
      throw e;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('v_token');
    localStorage.removeItem('v_user');
    setCurrentUser(GUEST_USER);
    setIsAuthenticated(false);
    setAuthTrigger(prev => prev + 1);
  }, []);

  const updateCurrentUser = useCallback((data: Partial<User>) => {
    setCurrentUser(prev => {
      const updated = { ...prev, ...data };
      localStorage.setItem('v_user', JSON.stringify(updated));
      return updated;
    });
    if (currentUser.id && currentUser.id !== '0') {
      DataRepository.patchUser(currentUser.id, data).catch(console.error);
    }
  }, [currentUser.id]);

  const updatePresence = useCallback((status: PresenceStatus) => {
    setCurrentUser(prev => ({ ...prev, presence: status }));
  }, []);

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      setIsAuthenticated, 
      isAppLoading,
      currentUser, 
      setCurrentUser, 
      updateCurrentUser,
      updatePresence,
      login,
      register,
      resetPassword,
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


import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Club, Match, Court, Tournament } from '../types';
import { DEMO_USERS, DEMO_CLUBS, DEMO_COURTS } from '@common/demoData';

interface AppContextType {
  isAuthenticated: boolean;
  currentUser: User | null;
  isAppLoading: boolean;
  users: User[];
  clubs: Club[];
  matches: Match[];
  courts: Court[];
  tournaments: Tournament[];
  login: (email: string) => Promise<void>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Default to logged in for testing
  const [currentUser, setCurrentUser] = useState<User | null>(DEMO_USERS[0]);
  const [isAppLoading, setIsAppLoading] = useState(false);

  const login = async (email: string) => {
    setIsAppLoading(true);
    // Mock login
    const user = DEMO_USERS.find(u => u.email === email) || DEMO_USERS[0];
    setCurrentUser(user);
    setIsAuthenticated(true);
    setIsAppLoading(false);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  return (
    <AppContext.Provider value={{
      isAuthenticated,
      currentUser,
      isAppLoading,
      users: DEMO_USERS,
      clubs: DEMO_CLUBS,
      matches: [],
      courts: DEMO_COURTS,
      tournaments: [],
      login,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAuth must be used within AppProvider');
  return {
    isAuthenticated: context.isAuthenticated,
    currentUser: context.currentUser,
    isAppLoading: context.isAppLoading,
    login: context.login,
    logout: context.logout
  };
};

export const useData = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useData must be used within AppProvider');
  return {
    users: context.users,
    clubs: context.clubs,
    matches: context.matches,
    courts: context.courts,
    tournaments: context.tournaments
  };
};

export const useUI = () => ({
  activeOverlay: null,
  closeOverlays: () => {}
});

export const useSettings = () => ({
  language: 'tr',
  theme: 'dark'
});

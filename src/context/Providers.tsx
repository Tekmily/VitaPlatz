import React from 'react';
import { AuthProvider } from './AuthContext';
import { SettingsProvider } from './SettingsContext';
import { UIProvider } from './UIContext';
import { DataProvider } from './DataContext';
import { SocialProvider } from './SocialContext';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <SettingsProvider>
      <AuthProvider>
        <DataProvider>
          <UIProvider>
            <SocialProvider>
              {children}
            </SocialProvider>
          </UIProvider>
        </DataProvider>
      </AuthProvider>
    </SettingsProvider>
  );
};

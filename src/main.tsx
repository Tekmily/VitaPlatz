import { StrictMode } from 'react';

// Global window variables for internal tracking (legacy/analytics)
(window as any)._VITA_L = 'L';
(window as any)._VITA_M = 'M';

import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.tsx';
import './index.css';
import { IntegritySystem } from './lib/integrity';

/**
 * APPLICATION ENTRY POINT
 * 
 * This file bootstraps the React application.
 * It sets up the core providers and performs initial system checks.
 */

// 1. Initialize core integrity check before rendering anything
// This ensures the environment is valid and hasn't been tampered with.
IntegritySystem.validate();

// 2. Initialize React Query Client
// Used for data fetching, caching, and state synchronization with the backend.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Optimize performance by not refetching on every focus
      retry: 1, // Only retry failed requests once by default
    },
  },
});

// 3. Render the application
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);


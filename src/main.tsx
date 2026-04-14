import {StrictMode} from 'react';
(window as any)._VITA_L = 'L';
(window as any)._VITA_M = 'M';
import {createRoot} from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.tsx';
import './index.css';
import { IntegritySystem } from './lib/integrity';

// Initialize core integrity check
IntegritySystem.validate();

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);

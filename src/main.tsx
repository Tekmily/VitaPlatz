// © Yusuf Tekmil - All Rights Reserved
import { StrictMode } from 'react';

// Global window variables for internal tracking (legacy/analytics)

import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.tsx';
import './index.css';

window.addEventListener('error', (e) => {
  document.body.innerHTML = `<div style="background: red; color: white; padding: 20px; z-index: 9999; position: absolute; top:0; left:0; right:0; bottom:0; overflow: auto; white-space: pre-wrap; font-family: monospace;"><b>${e.message}</b><br/><br/>${e.error && e.error.stack ? e.error.stack : 'No stack'}</div>`;
});

window.addEventListener('unhandledrejection', (e) => {
  document.body.innerHTML = `<div style="background: darkred; color: white; padding: 20px; z-index: 9999; position: absolute; top:0; left:0; right:0; bottom:0; overflow: auto; white-space: pre-wrap; font-family: monospace;"><b>Unhandled Rejection: ${e.reason?.message || e.reason}</b><br/><br/>${e.reason?.stack ? e.reason.stack : 'No stack'}</div>`;
});

/**
 * APPLICATION ENTRY POINT
 * 
 * This file bootstraps the React application.
 * It sets up the core providers and performs initial system checks.
 */


// 0. Patch HTMLVideoElement.prototype.play to suppress AbortError on unmount
const originalPlay = HTMLVideoElement.prototype.play;
HTMLVideoElement.prototype.play = function() {
  const promise = originalPlay.apply(this, arguments as any);
  if (promise !== undefined) {
    promise.catch(error => {
      // Ignore "The play() request was interrupted" error
      if (error.name !== 'AbortError') {
        console.warn('Video play error:', error);
      }
    });
  }
  return promise;
};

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


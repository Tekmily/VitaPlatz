import { DataRepository } from "../api/repository";

export const handleOAuthConnect = async (provider: string, onSuccess: (code: string) => void, onError: (err: any) => void) => {
  try {
    // 1. Fetch the OAuth URL from your server
    const redirectUri = `${window.location.origin}/auth/callback`;
    const response = await fetch(`/api/v1/auth/${provider}/url?redirect_uri=${encodeURIComponent(redirectUri)}`);
    if (!response.ok) {
      throw new Error('Failed to get auth URL');
    }
    const { url } = await response.json();

    // 2. Open the OAuth PROVIDER's URL directly in popup
    const authWindow = window.open(
      url, 
      'oauth_popup',
      'width=600,height=700'
    );

    if (!authWindow) {
      onError(new Error('Please allow popups for this site to connect your account.'));
      return;
    }

    // 3. Listen for success message from popup
    const handleMessage = (event: MessageEvent) => {
      // Validate origin is from AI Studio preview or localhost
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        window.removeEventListener('message', handleMessage);
        onSuccess(event.data.code);
      }
    };
    
    window.addEventListener('message', handleMessage);
  } catch (error) {
    console.error('OAuth error:', error);
    onError(error);
  }
};

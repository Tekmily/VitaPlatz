// src/config/securityConfig.ts
import { env } from './envResolver';

const isDev = (import.meta as any).env.MODE === 'development';

export const securityConfig = {
  isSecurityEnabled: !isDev,
  
  // JWT Configuration
  getJwtSecret: () => isDev ? 'dev-insecure-secret-please-replace' : env.JwtSecret(),
  
  // API Signing Key Configuration
  getApiSigningKey: () => isDev ? 'dev-insecure-key-please-replace' : env.ApiSigningKey(),
  
  // CORS Configuration
  getAllowedOrigins: () => isDev ? ['*'] : env.AllowedOrigins(),
  
  // Helper to bypass checks in dev
  shouldBypassSecurity: () => isDev,
};

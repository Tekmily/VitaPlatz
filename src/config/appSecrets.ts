// src/config/virtualSecrets.ts
import { securityConfig } from './securityConfig';

export const appSecrets = {
  JWT_SECRET: securityConfig.getJwtSecret(),
  API_SIGNING_KEY: securityConfig.getApiSigningKey(),
  ALLOWED_ORIGINS: securityConfig.getAllowedOrigins(),
};

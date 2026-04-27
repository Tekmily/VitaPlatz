// src/config/envResolver.ts
// Safe access for both client (import.meta.env) and server (process.env)

export const getEnv = (key: string, defaultValue: string = ''): string => {
  // @ts-ignore
  const val = typeof process !== 'undefined' ? process.env[key] : (import.meta as any).env[key];
  return val || defaultValue;
};

export const env = {
   PexelsKey: () => getEnv('VITE_PEXELS_API_KEY', "vm17B5v2LvF9Q5n24LolqhbLx8nAOzpZoMeDesqcwgNGOn48YqwknBwN"),
   PixabayKey: () => getEnv('VITE_PIXABAY_API_KEY', "48619609-af38b3f146887737c64c49670"),
   UnsplashKey: () => getEnv('VITE_UNSPLASH_ACCESS_KEY', 'UNSPLASH_ACCESS_KEY'),
   JwtSecret: () => getEnv('JWT_SECRET', 'dev-secret-key-1234567890'),
   ApiSigningKey: () => getEnv('API_SIGNING_KEY', 'api-signing-key-1234567890'),
   AllowedOrigins: () => getEnv('ALLOWED_ORIGINS', 'http://localhost:3000').split(','),
};

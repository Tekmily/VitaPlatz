import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './frontend'),
        '@assets': path.resolve(__dirname, './frontend/assets'),
        '@components': path.resolve(__dirname, './frontend/components'),
        '@features': path.resolve(__dirname, './frontend/features'),
        '@hooks': path.resolve(__dirname, './frontend/hooks'),
        '@pages': path.resolve(__dirname, './frontend/pages'),
        '@services': path.resolve(__dirname, './frontend/services'),
        '@utils': path.resolve(__dirname, './frontend/utils'),
        '@store': path.resolve(__dirname, './frontend/store'),
        '@context': path.resolve(__dirname, './frontend/context'),
        '@layout': path.resolve(__dirname, './frontend/layout'),
        '@common': path.resolve(__dirname, './common'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});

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
        '@': path.resolve(__dirname, './frontend/src'),
        '@assets': path.resolve(__dirname, './frontend/src/assets'),
        '@components': path.resolve(__dirname, './frontend/src/components'),
        '@features': path.resolve(__dirname, './frontend/src/features'),
        '@hooks': path.resolve(__dirname, './frontend/src/hooks'),
        '@pages': path.resolve(__dirname, './frontend/src/pages'),
        '@services': path.resolve(__dirname, './frontend/src/services'),
        '@utils': path.resolve(__dirname, './frontend/src/utils'),
        '@store': path.resolve(__dirname, './frontend/src/store'),
        '@context': path.resolve(__dirname, './frontend/src/context'),
        '@layout': path.resolve(__dirname, './frontend/src/layout'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Supports both custom domain (base: '/') and GitHub Pages project URL (base: '/<repo>/')
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});

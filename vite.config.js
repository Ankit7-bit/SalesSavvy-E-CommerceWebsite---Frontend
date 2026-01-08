import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // REQUIRED for GitHub Pages
  base: "/SalesSavvy-Shopping-Website---Frontend/",

  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:9090', // backend (local dev only)
        changeOrigin: true,
      },
    },
  },
});

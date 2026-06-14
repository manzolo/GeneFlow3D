import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Base relativo: funziona sia in locale sia su GitHub Pages (subpath /repo/).
  base: process.env.VITE_BASE ?? '/',
  server: {
    host: '0.0.0.0',
    port: 5173,
    // Necessario per l'hot-reload quando si gira dentro Docker su alcuni FS.
    watch: { usePolling: true },
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
});

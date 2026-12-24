import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// All study content (data/*.json, quiz exhibit images, legacy markdown) is bundled
// at build time via import.meta.glob, so the app makes zero runtime API calls.
export default defineConfig({
  base: './',
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 2500,
  },
});

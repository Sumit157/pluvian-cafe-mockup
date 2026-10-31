import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The Pluvian — Vite configuration.
// Single-page marketing site; no base path configured (assumed root-domain deploy).
export default defineConfig({
  plugins: [react()],
});

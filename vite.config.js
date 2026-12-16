import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://MaartenQHuijser.github.io/robofriends/
export default defineConfig({
  base: '/robofriends/',
  plugins: [react()],
  css: {
    // tachyons still ships old IE hacks like `*zoom: 1`; drop them instead of failing the build
    lightningcss: { errorRecovery: true },
  },
  build: {
    // Keep CRA's output folder so `npm run deploy` (gh-pages -d build) is unchanged
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});

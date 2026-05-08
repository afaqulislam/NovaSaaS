import { defineConfig } from 'vite';

export default defineConfig({
  // Root directory of the project
  root: './',
  // Base public path when served in development or production
  base: './',
  build: {
    // Output directory for the build
    outDir: 'dist',
    // Assets directory inside outDir
    assetsDir: 'assets',
    // Ensure all assets are processed through Vite
    rollupOptions: {
      input: {
        main: './index.html',
      },
    },
  },
  // Ensure the dev server works correctly in AI Studio
  server: {
    port: 3000,
    host: '0.0.0.0',
    strictPort: true,
  }
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Security notes (see SECURITY.md):
// - envPrefix: only variables starting with PUBLIC_SAFE_ could ever reach the browser bundle.
//   None exist. BREVO_API_KEY and friends are read only by api/contact.js on the server.
// - sourcemap: false — no original source shipped to production.
// - modulePreload polyfill off — no inline script is needed, so the CSP can stay script-src 'self'.
export default defineConfig({
  plugins: [react()],
  publicDir: 'static',
  envPrefix: 'PUBLIC_SAFE_',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    modulePreload: { polyfill: false },
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacy: resolve(import.meta.dirname, 'confidentialite.html'),
        legal: resolve(import.meta.dirname, 'mentions-legales.html'),
        notFound: resolve(import.meta.dirname, '404.html')
      }
    }
  }
});

import path from 'path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Static site generation: `vite build` produces the client bundle, a second
// `vite build --ssr` produces the renderer, and scripts/prerender.mjs writes a
// real HTML file for every route so content is in the initial HTML.
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: { port: 3000 },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  build: {
    manifest: true,
    target: 'es2020',
    assetsInlineLimit: 2048,
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: o site funciona em qualquer nome de repositório no GitHub Pages
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsDir: 'static', chunkSizeWarningLimit: 700 },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',                   // относительные пути, чтобы работало на GitHub Pages в подпапке
  build: { outDir: 'build' },   // собираем в build/ (dist/ у нас в .gitignore)
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',                   // относительные пути, иначе на Pages будет белый экран
  build: { outDir: 'build' },   // собираем в build/, потому что dist/ в .gitignore
})
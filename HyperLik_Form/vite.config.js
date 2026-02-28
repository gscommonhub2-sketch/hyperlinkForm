import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',       // Ensure output folder is 'dist' for Vercel
  },
  base: './',             // Use relative paths — important for correct asset loading
})
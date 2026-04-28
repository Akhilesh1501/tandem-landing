import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/tandem-landing/',
  build: {
    chunkSizeWarningLimit: 100000000,
  },
})

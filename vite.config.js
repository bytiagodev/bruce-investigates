import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The same path in dev, preview and on GitHub Pages.
  base: '/bruce-investigates/',
})

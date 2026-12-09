import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages project sites are served from /<repository-name>/.
// Keep local development at / while generating correct production asset URLs.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/userdashboard/' : '/',
  plugins: [react(), tailwindcss()],
}))

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const SITE_URL = process.env.VITE_SITE_URL || 'https://tour-guide-website2.vercel.app'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'html-transform',
      transformIndexHtml(html) {
        return html.replace(/__SITE_URL__/g, SITE_URL)
      },
    },
  ],
  server: {
    host: true,
    port: 3002,
    strictPort: true
  }
})

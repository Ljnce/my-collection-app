import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/my-collection-app/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'my-collection-app',
        short_name: 'MNC',
        theme_color: '#ffffff',
        background_color: 'rgba(255, 255, 255, 0.5)',
        display: 'standalone',
        scope: '/my-collection-app/',
        start_url: '/my-collection-app/',
        icons: [
          { 
            src: 'pwa-192x192.png', 
            sizes: '192x192', 
            type: 'image/png' 
          },
          { 
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png' 
          },
          { 
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
})

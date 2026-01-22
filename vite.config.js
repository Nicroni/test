
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  root: '.',        // Энэ байж болно, default нь ч '.'
  publicDir: 'public',
  server: { port: 5173, open: true }
})

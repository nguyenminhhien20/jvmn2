// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Khi bạn gọi /api, Vite sẽ chuyển hướng sang Gateway
      '/api': {
        target: 'http://localhost:8900',
        changeOrigin: true,
        secure: false,
        // Nếu API thực tế không có tiền tố /api, bạn dùng rewrite:
        // rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
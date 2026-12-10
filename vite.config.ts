import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rolldownOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ceremony: resolve(__dirname, 'ceremony.html'),
      }
    }
  }
})

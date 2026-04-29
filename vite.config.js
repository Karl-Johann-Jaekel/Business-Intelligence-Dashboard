import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite-Konfiguration – startet den Entwicklungsserver mit React-Support
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})

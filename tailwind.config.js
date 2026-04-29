/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Fintech dark palette
        bg: {
          DEFAULT: '#0b0f17',
          soft: '#111826',
          card: '#161f2e',
          hover: '#1b2638'
        },
        border: {
          DEFAULT: '#243047',
          subtle: '#1b2638'
        },
        brand: {
          DEFAULT: '#3b82f6',
          soft: '#1e40af',
          glow: '#60a5fa'
        },
        up: {
          DEFAULT: '#22c55e',
          soft: '#14532d'
        },
        down: {
          DEFAULT: '#ef4444',
          soft: '#7f1d1d'
        },
        warn: {
          DEFAULT: '#f59e0b',
          soft: '#78350f'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(0,0,0,0.3), 0 0 0 1px rgba(36,48,71,0.5)',
        glow: '0 0 20px rgba(59,130,246,0.15)'
      }
    }
  },
  plugins: []
}

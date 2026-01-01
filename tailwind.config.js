/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        retro: ['"VT323"', 'monospace'],
      },
      colors: {
        'retro-green': '#39ff14',
        'retro-cyan': '#00ffff',
        'retro-magenta': '#ff00ff',
        'retro-yellow': '#ffff00',
        'retro-orange': '#ff6600',
        'retro-purple': '#9d00ff',
        'retro-dark': '#0a0a0a',
        'retro-darker': '#050505',
      },
      boxShadow: {
        'retro': '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
        'retro-sm': '0 0 5px currentColor, 0 0 10px currentColor',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.8', filter: 'brightness(1.2)' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
}


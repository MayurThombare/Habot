/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"Sora"', 'sans-serif'],
      },
      colors: {
        forest: {
          50:  '#eef4f0',
          100: '#d5e8db',
          200: '#acd1bc',
          300: '#79b494',
          400: '#4d9470',
          500: '#2d7550',
          600: '#1e5c3d',
          700: '#1a4a32',
          800: '#163d29',
          900: '#0f2b1c',
        },
        gold: {
          50:  '#fdf9ed',
          100: '#faf0d0',
          200: '#f5e0a0',
          300: '#eecb63',
          400: '#e6b535',
          500: '#c8941f',
          600: '#a87318',
          700: '#875513',
          800: '#6a3f10',
          900: '#4d2c0c',
        },
      },
      animation: {
        'fade-slide-in': 'fadeSlideIn 0.35s ease forwards',
        'pop-in': 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'spin-slow': 'spin 0.8s linear infinite',
      },
      keyframes: {
        fadeSlideIn: {
          '0%':   { opacity: '0', transform: 'translateX(16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        popIn: {
          '0%':   { opacity: '0', transform: 'scale(0.5)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      boxShadow: {
        card: '0 4px 32px rgba(0,0,0,0.08), 0 1px 0 rgba(0,0,0,0.04)',
        btn:  '0 4px 14px rgba(26,74,50,0.28)',
      },
    },
  },
  plugins: [],
}

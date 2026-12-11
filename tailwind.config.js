/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#071912', 800: '#0C241A', 700: '#123326', 600: '#1B4634' },
        obsidian: '#0A0A0A',
        champagne: { DEFAULT: '#D4AF37', light: '#EBD58A', dark: '#A8861F' },
        ivory: '#F7F1E3',
        crimson: { DEFAULT: '#8E1B2E', light: '#C23A50' },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: { glow: '0 0 40px -10px rgba(212,175,55,0.45)' },
    },
  },
  plugins: [],
};

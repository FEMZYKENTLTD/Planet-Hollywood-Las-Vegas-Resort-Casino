import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './{stay,resort,photos,visit}/index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171316',
        merlot: '#742432',
        brass: '#c7a779',
        paper: '#f5f1ea',
        linen: '#ece5da',
      },
      fontFamily: {
        sans: ['DM Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#9945FF',
          green: '#14F195',
          dark: '#0E0E1A',
          card: '#1A1A2E',
          border: '#2A2A4A',
        },
      },
    },
  },
  plugins: [],
};

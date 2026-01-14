/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000000',
          light: '#1a1a1a',
        },
        accent: {
          DEFAULT: '#F8B100',
          light: '#FFC933',
          dark: '#D99A00',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          light: '#EEF2F7',
        },
      },
    },
  },
  plugins: [],
};

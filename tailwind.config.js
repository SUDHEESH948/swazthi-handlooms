
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#541B27',
          dark: '#3A1019',
          light: '#6E2434',
        },
        gold: {
          DEFAULT: '#C5A15A',
          light: '#E8D7A7',
          dark: '#A17F35',
        },
        ivory: {
          DEFAULT: '#F8F3E9',
          light: '#FAF6EE',
        },
        deepbrown: '#30221D',
        mutedbeige: '#E9DDC9',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        serifElegant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        royal: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
};


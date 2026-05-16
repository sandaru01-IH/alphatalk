/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#F5C518',
        dark: '#0A0A0A',
        surface: '#141414',
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'cursive'],
        syne: ['Syne', 'sans-serif'],
        dm: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

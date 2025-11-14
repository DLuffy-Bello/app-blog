/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'bebaskai': ['bebaskai', 'sans-serif']
      },
      colors: {
        'primary-violet': '#C9A0F2',
        yellow: {
          primary: '#F2EEB6',
          light: '#FFFBC3',
        },
      }
    },
  },
  plugins: [],
}
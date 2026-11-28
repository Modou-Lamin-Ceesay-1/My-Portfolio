/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: '#e10600', dark: '#b80500', soft: '#fdecec' }, ink: '#0b0f19' },
      fontFamily: { sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'], script: ['Caveat', 'cursive'] },
      boxShadow: { card: '0 10px 30px -12px rgba(15,23,42,.15)' },
    },
  },
  plugins: [],
}

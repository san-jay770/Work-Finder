/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EAF7EE',
          100: '#D1FAE5',
          500: '#16A34A',
          700: '#166534',
        }
      }
    },
  },
  plugins: [],
}

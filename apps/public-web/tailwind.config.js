/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        jobnest: {
          primary: '#008C52',
          dark: '#006B40',
          secondary: '#13A66A',
          light: '#E7F6EE',
          pale: '#F1FAF5',
          bg: '#F7FAF8',
          text: '#17231D',
          muted: '#718078',
          border: '#E1EAE5',
          success: '#159A5B',
          warning: '#E6A23C',
          error: '#DC4C4C',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        input: '10px',
        btn: '12px',
      },
      boxShadow: {
        subtle: '0 2px 8px rgba(20, 50, 35, 0.04)',
        card: '0 4px 16px rgba(20, 50, 35, 0.06)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        dark: {
          50: '#f0f0f0',
          100: '#e1e1e1',
          200: '#c3c3c3',
          300: '#a5a5a5',
          400: '#878787',
          500: '#696969',
          600: '#4b4b4b',
          700: '#2d2d2d',
          800: '#1a1a1a',
          900: '#0f0f0f',
        },
        primary: '#0066ff',
        secondary: '#00d9ff',
      },
      borderRadius: {
        '3xl': '20px',
      },
      spacing: {
        '18': '4.5rem',
        '20': '5rem',
      },
      maxWidth: {
        container: '1280px',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}


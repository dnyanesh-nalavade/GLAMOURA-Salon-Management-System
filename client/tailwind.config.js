/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          400: '#F3C06B',
          500: '#D4AF37',
          600: '#AA820A',
        },
        rose: {
          400: '#E8A0A8',
          500: '#C58882',
          600: '#9E5B55',
        },
        dark: {
          900: '#0F0F12',
          800: '#18181F',
          700: '#23232E',
          600: '#2E2E3D',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

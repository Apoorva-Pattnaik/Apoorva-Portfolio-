/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cocoa: {
          50: '#FDFBF7',
          100: '#FAF4EB',
          200: '#F3E5D4',
          300: '#E6CFB5',
          400: '#CFA782',
          500: '#B88254',
          600: '#9E653A',
          700: '#7F4C28',
          800: '#5C341A',
          900: '#3D200F',
          950: '#231107',
        },
        chocolate: {
          accent: '#C05621',
          bronze: '#D97706',
          cream: '#F7EFE5',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

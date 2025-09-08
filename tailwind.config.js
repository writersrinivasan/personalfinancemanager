/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eefbff',
          100: '#d7f4ff',
          200: '#b5eaff',
          300: '#83ddff',
          400: '#48c4fe',
          500: '#1fa4fc',
          600: '#0884f0',
          700: '#0b6bd7',
          800: '#1058ae',
          900: '#124d8a',
          950: '#0e3259',
        },
        expense: {
          light: '#fee2e2',
          DEFAULT: '#ef4444',
          dark: '#b91c1c',
        },
        income: {
          light: '#dcfce7',
          DEFAULT: '#22c55e',
          dark: '#15803d',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}

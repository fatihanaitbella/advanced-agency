export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        lime: {
          DEFAULT: '#84cc16',
          dark: '#65a30d'
        }
      },
      keyframes: {
        'scroll-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-25%)' }
        }
      },
      animation: {
        'scroll-left': 'scroll-left 25s linear infinite'
      }
    }
  },
  plugins: [],
}

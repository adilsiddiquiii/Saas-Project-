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
        primary: {
          pink: '#EC4899',
          purple: '#A855F7',
        },
        dark: {
          bg: '#111827',
          card: '#1F2937',
          lighter: '#374151',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #EC4899 0%, #A855F7 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}

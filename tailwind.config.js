/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bsa: {
          primary: '#991B1B',
          navy: '#991B1B',
          'navy-dark': '#6B1010',
          'navy-light': '#C62828',
          secondary: '#D97706',
          accent: '#F4AC1F',
          yellow: '#F4AC1F',
          'yellow-hover': '#DF9612',
          green: '#C62828',
          'green-hover': '#A31B1B',
          red: '#DC2626',
          gold: '#E09619',
          'bg-light': '#FFF6EA',
          'bg-neutral': '#FFFDF9',
          warmwhite: '#FFFDF9',
          softgray: '#FDF1E2',
          darktext: '#2B0909',
          muted: '#6E4242'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        'bsa-subtle': '0 4px 20px -2px rgba(153, 27, 27, 0.08)',
        'bsa-card': '0 8px 30px -4px rgba(153, 27, 27, 0.12)',
        'bsa-elevated': '0 12px 40px -8px rgba(153, 27, 27, 0.16)',
        'bsa-soft': '0 6px 24px -4px rgba(153, 27, 27, 0.10)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      }
    },
  },
  plugins: [],
}

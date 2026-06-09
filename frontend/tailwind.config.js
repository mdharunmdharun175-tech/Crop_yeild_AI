/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#f6f3ee',
          100: '#e8e0d0',
          200: '#d0bc9c',
          300: '#b89868',
          400: '#a07c4a',
          500: '#8a6535',
          600: '#72502a',
          700: '#5a3e22',
          800: '#42301a',
          900: '#2a1e10',
        },
        leaf: {
          50: '#f0f9f1',
          100: '#dcf0de',
          200: '#b5e0ba',
          300: '#7ec986',
          400: '#4aad55',
          500: '#2d8f3a',
          600: '#22722e',
          700: '#1b5a25',
          800: '#15451c',
          900: '#0e2e12',
        },
        sky: {
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        }
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        body: ['system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-green': 'pulseGreen 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        pulseGreen: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(45,143,58,0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(45,143,58,0)' },
        }
      }
    },
  },
  plugins: [],
};

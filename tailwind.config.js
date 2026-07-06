/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dbe6fe',
          200: '#bfd4fe',
          300: '#93b6fd',
          400: '#5f8ff9',
          500: '#3766f2',
          600: '#2247e6',
          700: '#1c37c9',
          800: '#1c30a2',
          900: '#1c2d7f',
          950: '#141c4d',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(28, 45, 127, 0.08), 0 8px 24px -8px rgba(28, 45, 127, 0.12)',
        card: '0 4px 16px -4px rgba(28, 45, 127, 0.10), 0 12px 32px -12px rgba(28, 45, 127, 0.16)',
        glow: '0 8px 30px -6px rgba(55, 102, 242, 0.35)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(120deg, rgba(20,28,77,0.85) 0%, rgba(28,45,127,0.55) 45%, rgba(55,102,242,0.35) 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.4s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}

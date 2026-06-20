/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#EEF3EE',
          100: '#D7E4D9',
          200: '#B0C9B4',
          300: '#83A989',
          400: '#5C8A64',
          500: '#3F6B47',
          600: '#2D5234',
          700: '#1B4332',
          800: '#15332A',
          900: '#0F2620',
        },
        sage: {
          400: '#9CBBA1',
          500: '#74A57F',
          600: '#5A8865',
        },
        clay: {
          400: '#D99572',
          500: '#C97B5C',
          600: '#AD6347',
        },
        cream: {
          50: '#FBFAF6',
          100: '#F7F5EF',
          200: '#EFEBDF',
        },
        charcoal: {
          800: '#262B27',
          900: '#1F2421',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 12px rgba(27, 67, 50, 0.08)',
        card: '0 4px 24px rgba(27, 67, 50, 0.12)',
        lift: '0 12px 32px rgba(27, 67, 50, 0.18)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        leafSpin: {
          '0%': { strokeDashoffset: '283' },
          '100%': { strokeDashoffset: 'var(--target-offset)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease-out forwards',
        shimmer: 'shimmer 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

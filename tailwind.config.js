/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'mo-blue': '#004b93',
        'mo-blue-dark': '#00356b',
        'mo-cyan': '#009fe3',
        'mo-gray-bar': '#6e7174',
        'mo-bg': '#f4f6f8',
        'mo-border': '#d8dde3',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'pulse-fast': 'pulse 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
};

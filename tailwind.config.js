/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'mo-blue': '#004b93',
        'mo-blue-dark': '#00356b',
        'mo-navy': '#002855',
        'mo-cyan': '#0072bc',
        'mo-gray-bar': '#6e6e6e',
        'mo-bg': '#efefef',
        'mo-surface': '#f7f7f7',
        'mo-border': '#cccccc',
        'mo-border-strong': '#767676',
        'mo-green': '#008a3e',
        'mo-green-dark': '#00682e',
        'mo-green-bg': '#edf6ef',
        'mo-green-border': '#8ec09c',
        'mo-ribbon-green': '#009900',
        'mo-lime': '#92d430',
        'mo-red': '#c8102e',
        'mo-red-dark': '#990b22',
        'mo-red-bg': '#fdf1f2',
        'mo-red-border': '#e0a3ab',
        'mo-amber': '#e68a00',
        'mo-amber-bg': '#fff3c4',
        'mo-amber-border': '#e6a825',
      },
      fontFamily: {
        sans: ['"Open Sans"', 'Tahoma', 'Arial', 'sans-serif'],
        mono: ['"Roboto Mono"', 'Consolas', '"Courier New"', 'monospace'],
        'gov-serif': ['Georgia', '"Times New Roman"', 'serif'],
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

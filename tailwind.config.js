/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'mo-blue': '#1d3f5e',
        'mo-blue-dark': '#132b42',
        'mo-navy': '#18222c',
        'mo-cyan': '#2a5c84',
        'mo-gray-bar': '#1e221d',
        'mo-bg': '#e6decb',
        'mo-surface': '#efe8d8',
        'mo-border': '#c4b79c',
        'mo-border-strong': '#7a6e58',
        'mo-green': '#265c3b',
        'mo-green-dark': '#1a422a',
        'mo-green-bg': '#e5efe6',
        'mo-green-border': '#94b59b',
        'mo-ribbon-green': '#265c3b',
        'mo-lime': '#d8c9a3',
        'mo-red': '#a82420',
        'mo-red-dark': '#7f1916',
        'mo-red-bg': '#f7e6e2',
        'mo-red-border': '#cfa098',
        'mo-amber': '#9e5a10',
        'mo-amber-bg': '#f6ead0',
        'mo-amber-border': '#cca562',
        'paper': '#faf6ec',
        'paper-warm': '#f3ecda',
        'paper-manila': '#dfd3b8',
        'desk-mat': '#262a23',
        'ink': '#1e1b16',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'Tahoma', 'Arial', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'Consolas', '"Courier New"', 'monospace'],
        display: ['"Bitter"', 'Georgia', 'serif'],
        'gov-serif': ['"Bitter"', 'Georgia', 'serif'],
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

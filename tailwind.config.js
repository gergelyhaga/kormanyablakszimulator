/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'mo-blue': '#004b93',
        'mo-blue-dark': '#00356b',
        'mo-navy': '#002855',
        'mo-cyan': '#0066b3',
        'mo-gray-bar': '#6e7174',
        'mo-bg': '#f2f3f5',
        'mo-surface': '#f7f8fa',
        'mo-border': '#c8cdd4',
        'mo-border-strong': '#9aa2ac',
        'mo-green': '#236b32',
        'mo-green-dark': '#1a5226',
        'mo-green-bg': '#edf5ef',
        'mo-green-border': '#9ec2a5',
        'mo-red': '#b71c2b',
        'mo-red-dark': '#8e1420',
        'mo-red-bg': '#fdf0f1',
        'mo-red-border': '#d99ca2',
        'mo-amber': '#b4690e',
        'mo-amber-bg': '#fff6d6',
        'mo-amber-border': '#d8a328',
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'Tahoma', 'Verdana', 'Arial', '"Liberation Sans"', 'sans-serif'],
        mono: ['"Courier New"', 'Consolas', '"Liberation Mono"', '"DejaVu Sans Mono"', 'monospace'],
      },
      animation: {
        'pulse-fast': 'pulse 1s steps(2, start) infinite',
      },
    },
  },
  plugins: [],
};

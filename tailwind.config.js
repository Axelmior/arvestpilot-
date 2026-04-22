/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf9f0',
          100: '#faf1db',
          200: '#f3e0b3',
          300: '#eacb83',
          400: '#dab361',
          500: '#C6A75E',
          600: '#B8963F',
          700: '#8B7235',
          800: '#6d592c',
          900: '#4a3c1e',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

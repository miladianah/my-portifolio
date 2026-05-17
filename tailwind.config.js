/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#7c3aed',
          DEFAULT: '#5b21b6',
          dark: '#3b0d77'
        }
      },
      boxShadow: {
        glow: '0 25px 50px rgba(123, 40, 236, 0.18)'
      }
    }
  },
  plugins: [],
};

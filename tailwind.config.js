/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class', // dark mode ni class asosida ishlatish
  theme: {
    extend: {
      colors: {
        'glass-bg': 'rgba(255, 255, 255, 0.1)',
        'dark-glass-bg': 'rgba(0, 0, 0, 0.2)',
        'primary-blue': '#4F46E5',
        'secondary-purple': '#A855F7',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'dark-glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
      },
      backdropBlur: {
        'md': '12px',
      },
    },
  },
  plugins: [],
}

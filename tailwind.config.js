/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff4ff',
          100: '#dbe7ff',
          500: '#4f6af6',
          600: '#3556f3',
          700: '#213fcb',
          900: '#111c3c',
        },
      },
      boxShadow: {
        soft: '0 12px 40px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        xl2: '20px',
      },
    },
  },
  plugins: [],
};

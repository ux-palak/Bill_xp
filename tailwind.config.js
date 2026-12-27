/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        ink: '#111111',
        canvas: '#F2F3F5',
        tile: '#F5F6F8',
        line: '#EAECEF',
        muted: '#6B7280',
        soft: '#9CA3AF',
        mint: '#10B981',
        'mint-soft': '#ECFDF5',
        amberbar: '#F59E0B',
        lavender: '#7C83FD',
        'lavender-soft': '#EEF0FF',
        sattika: '#B91C1C',
      },
    },
  },
  plugins: [],
};

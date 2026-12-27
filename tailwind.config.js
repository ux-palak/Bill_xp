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
        canvas: '#F5F6F7',
        surface: '#FFFFFF',
        subtle: '#F8F8F8',
        muted: '#F0F1F2',
        border: '#E7E8EA',
        'border-strong': '#D9DBDE',
        'text-primary': '#191A1C',
        'text-secondary': '#70747A',
        'text-tertiary': '#969BA1',
        primary: '#2874C8',
        'primary-soft': '#EAF2FB',
        success: '#268B68',
        'success-soft': '#EAF5F0',
        warning: '#C8873E',
        'warning-soft': '#FBF1E4',
        danger: '#C64E4E',
        'danger-soft': '#FBECEC',
        sattika: '#B91C1C',
      },
    },
  },
  plugins: [],
};

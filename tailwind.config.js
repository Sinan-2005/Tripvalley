/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '420px',
      },
      colors: {
        dusk: {
          navy: '#011547',
          mist: '#F4F7F8',
          forest: '#1F6B55',
          amber: '#F4A62A',
          amberHover: '#E0941C',
          ink: '#1C2333',
          muted: '#556070',
          border: '#E1E7EA',
        },
      },
      fontFamily: {
        heading: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"Figtree"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'minimal': '0 2px 10px rgba(1, 21, 71, 0.05)',
        'card': '0 4px 16px rgba(1, 21, 71, 0.06)',
        'card-hover': '0 10px 24px rgba(1, 21, 71, 0.10)',
      },
    },
  },
  plugins: [],
};

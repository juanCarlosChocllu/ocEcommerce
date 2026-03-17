/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'saira': ['Saira', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
        'now': ['Now', 'sans-serif'],
        'now-bold': ['Now-Bold', 'sans-serif'],
        'now-thin': ['Now-Thin', 'sans-serif']
      },
      animation: {
        'carousel': 'carousel 10s linear infinite',
      },
      letterSpacing: {
        'extra-wide': '0.4em',
      },
      keyframes: {
        'carousel': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
}


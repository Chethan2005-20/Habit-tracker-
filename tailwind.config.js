/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#43c6ac",
        secondary: "#191654",
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}

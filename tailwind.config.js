/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        primary:{
          DEFAULT: "#16a34a", // green-600
          hover: "#15803d",   // green-700
          light: "#22c55e",   // green-500
        },
        danger: {
          DEFAULT: "#dc2626", // red-600
          hover: "#b91c1c",   // red-700
        }
      }
    },
  },
  plugins: [],
}


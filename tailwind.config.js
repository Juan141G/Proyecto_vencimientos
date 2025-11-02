/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <<-- OBLIGATORIO para usar "dark:" por clase
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};


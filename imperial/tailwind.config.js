/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", // For App Router pages
    "./components/**/*.{js,ts,jsx,tsx}", // For components like Navbar
    "./pages/**/*.{js,ts,jsx,tsx}", // For Pages Router (if used)
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
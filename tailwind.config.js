/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This tells Tailwind to look at all files in src
  ],
  theme: {
    extend: {
      colors: {
        // You can add Pharmacity-specific colors here
        brandBlue: '#0065b3',
        brandGreen: '#00a651',
      }
    },
  },
  plugins: [],
}
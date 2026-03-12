/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: "#1C1C1E",
        primary: "#0A84FF",
        secondary: "#5E5E62",
        accent: "#30D158",
        border: "#2C2C2E",
      },
      borderRadius: {
        'apple': '12px',
      },
    },
  },
  plugins: [],
}

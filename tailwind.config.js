/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#528FF0",
        surface: "#F9FAFB",
        border: "#E5E7EB",
        danger: "#ef4444",
        warning: "#f97316",
        info: "#3b82f6",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

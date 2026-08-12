/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          light: "#ffffff",
          dark: "#0f1115",
        },
        panel: {
          light: "#f8fafc",
          dark: "#171a21",
        },
        border: {
          light: "#e2e8f0",
          dark: "#262a33",
        },
      },
    },
  },
  plugins: [],
};

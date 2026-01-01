/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        xl: "1280px",
      },
    },
    extend: {
  colors: {
    ivory: "#FBF7F2",
    sand: "#EFE4D6",
    maroon: "#7B1E2B",
    gold: "#C9A24D",
    teal: "#1F6F78",
    charcoal: "#2A1E1B",
  },
  fontFamily: {
    serif: ["Playfair Display", "serif"],
    sans: ["Inter", "sans-serif"],
  },
},
  },
  plugins: [],
};

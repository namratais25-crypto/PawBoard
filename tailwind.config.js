/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./context/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#176B4D",
        mint: "#EAF6EF",
        ink: "#18352B"
      },
      boxShadow: {
        soft: "0 12px 35px rgba(23, 66, 48, 0.08)"
      }
    },
  },
  plugins: [],
};

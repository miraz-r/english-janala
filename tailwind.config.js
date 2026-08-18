/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        hind: ["'Hind Siliguri'", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
};

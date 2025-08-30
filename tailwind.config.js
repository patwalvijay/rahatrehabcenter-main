/** @type {import('tailwindcss').Config} */

const withMT = require("@material-tailwind/react/utils/withMT");
export default withMT({
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'primary': '#ffd25a',
        'secondary': '#FFFFFF',
        'ternory': '#2D00A9',
        'btn': '#ffd25a'
      },
      fontFamily: {
        'primary': '"Prompt", sans-serif',
        'secondry': '"PT Sans", sans-serif',
      }
    },
  },
  plugins: [],
});

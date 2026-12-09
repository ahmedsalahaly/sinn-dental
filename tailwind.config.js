/** @type {import('tailwindcss').Config} */
const c = (n) => `rgb(var(--c-${n}) / <alpha-value>)`;

// Colors come from CSS variables (see src/index.css), so dark mode switches them all at once.
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pearl: c("pearl"), ink: c("ink"), card: c("card"), lilac: c("lilac"),
        mint: c("mint"), line: c("line"), coral: c("coral"),
        deep: c("deep"), ondeep: c("ondeep"),
        night: "#1B1530", // always-dark text for use on coral
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

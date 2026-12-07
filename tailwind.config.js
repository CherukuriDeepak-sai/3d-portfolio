/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        panel: "#1c1c1f",
        accent: "#2f7bf5",
        heat: "#e11d48",
      },
      fontFamily: {
        sans: ["Outfit", "system-ui", "sans-serif"],
        mono: ['"Space Mono"', "ui-monospace", "monospace"],
        script: ['"Mrs Saint Delafield"', "cursive"],
      },
    },
  },
  plugins: [],
};

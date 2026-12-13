/** @type {import('tailwindcss').Config} */
export default {
  // Hover styles only apply on devices that can hover, so taps on an iPad don't leave them stuck on.
  future: { hoverOnlyWhenSupported: true },
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        panel: "#1c1c1f",
        accent: "#2f7bf5",
        heat: "#e11d48",
        // Elias author hero tokens (values live in the component's own CSS variables). Declaring them
        // here makes Tailwind emit these utilities unlayered, so they beat Preflight's `a { color: inherit }`.
        "ea-page": "var(--color-ea-page)",
        "ea-accent": "var(--color-ea-accent)",
        "ea-ink": "var(--color-ea-ink)",
        "ea-muted": "var(--color-ea-muted)",
        "ea-paper": "var(--color-ea-paper)",
      },
      spacing: {
        19: "4.75rem", // Tailwind 4's h-19, used by the Elias splash
      },
      fontFamily: {
        sans: ["Outfit", "system-ui", "sans-serif"],
        mono: ['"Space Mono"', "ui-monospace", "monospace"],
        script: ['"Mrs Saint Delafield"', "cursive"],
        "ea-display": "var(--font-ea-display)",
        "ea-sans": "var(--font-ea-sans)",
        "ea-mono": "var(--font-ea-mono)",
      },
    },
  },
  plugins: [],
};

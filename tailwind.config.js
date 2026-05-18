/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "primary": "#d2bbff",
        "on-primary": "#3f008e",
        "primary-container": "#7c3aed",
        "on-primary-container": "#ede0ff",
        "secondary": "#b4c5ff",
        "secondary-container": "#0053db",
        "on-secondary-container": "#cdd7ff",
        "surface": "#131318",
        "surface-container": "#1f1f25",
        "surface-container-low": "#1b1b20",
        "surface-container-high": "#2a292f",
        "surface-container-highest": "#35343a",
        "surface-container-lowest": "#0e0e13",
        "on-surface": "#e4e1e9",
        "on-surface-variant": "#ccc3d8",
        "outline-variant": "#4a4455",
        "outline": "#958da1",
        "error": "#ffb4ab",
        "background": "#131318",
        "tertiary": "#ffb784",
        "tertiary-container": "#a15100",
        "inverse-surface": "#e4e1e9",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Geist", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      spacing: {
        "xs": "4px",
        "sm": "12px",
        "md": "24px",
        "lg": "48px",
        "xl": "80px",
        "gutter": "24px",
        "container-max": "1200px",
        "base": "8px",
      }
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0D0D0F",
        surface: "#16161A",
        elevated: "#1E1E24",
        border: "#2A2A33",
        muted: "#52525E",
        soft: "#A1A1AA",
        gold: "#C9A84C",
        goldlt: "#E8C97A",
        danger: "#E05252",
        success: "#4ADE80",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      }
    },
  },
  plugins: [],
}


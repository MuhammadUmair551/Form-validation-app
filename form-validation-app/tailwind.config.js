/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep charcoal palette
        base:    "#0D0D0F",   // darkest background
        surface: "#16161A",   // card background
        elevated:"#1E1E24",   // input background
        border:  "#2A2A33",   // subtle borders
        muted:   "#52525E",   // placeholder / muted text
        soft:    "#A1A1AA",   // secondary text
        // Gold accent
        gold:    "#C9A84C",   // primary accent
        goldlt:  "#E8C97A",   // lighter gold for hover
        // Status colors
        danger:  "#E05252",
        success: "#4ADE80",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body:    ["'DM Sans'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
      "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          200: "#fde68a", // light gold
          400: "#fbbf24", // medium gold
          500: "#f59e0b", // base gold
          600: "#d97706", // dark gold
        },
        border: "#e5e7eb", // neutral border color
        ring: "#6366f1",   // focus ring (indigo as example)
        background: "#ffffff", // white background token
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"], // modern font
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 0.8s ease-out",
      },
    },
  },
  plugins: [],
};

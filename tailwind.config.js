/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      colors: {
        charcoal: {
          950: "#0c0c0d",
          900: "#131315",
          800: "#1a1a1d",
          700: "#232326",
          600: "#2e2e32",
        },
        gold: {
          50: "#fdf6e3",
          100: "#f0c14b",
          200: "#dba934",
          300: "#b8860b",
        },
      },
      gridTemplateColumns: {
        14: "repeat(14, minmax(0, 1fr))",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(240, 193, 75, 0.3)",
        premium: "0 8px 30px rgba(0, 0, 0, 0.6)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
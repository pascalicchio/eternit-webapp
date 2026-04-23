import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f7f7f6",
          100: "#eeeeeb",
          200: "#d9d8d2",
          300: "#b7b5ab",
          400: "#8d8b7e",
          500: "#6a6858",
          600: "#4f4d42",
          700: "#3a3931",
          800: "#232320",
          900: "#141413",
        },
        brick: {
          50: "#fbf2ef",
          100: "#f4dbd3",
          200: "#e7b09e",
          300: "#d88067",
          400: "#c65a3d",
          500: "#a2472e",
          600: "#7e3623",
          700: "#5c271a",
          800: "#3d1a12",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "sans-serif",
        ],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
} satisfies Config;

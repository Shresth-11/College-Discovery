import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0a0a0a",
        paper: "#fafaf7",
        moss: {
          50: "#f3f6f1",
          100: "#e3ebdc",
          200: "#c6d8b9",
          400: "#7d9c63",
          600: "#4a6938",
          700: "#3a5429",
          900: "#1f2d16",
        },
        clay: {
          50: "#fbf7f1",
          100: "#f3eadb",
          200: "#e5d3b3",
          400: "#c89968",
          600: "#9c6f3a",
        },
      },
    },
  },
  plugins: [],
};
export default config;

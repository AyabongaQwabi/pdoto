import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        deep: "#0B0B0A",
        soft: "#181816",
        charcoal: "#302F2C",
        stone: "#6F6D67",
        silver: "#B3B0A9",
        offwhite: "#F1EFE8",
        paper: "#F8F6EF"
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

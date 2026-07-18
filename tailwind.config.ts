import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        deep: "#0A0A0A",
        soft: "#171716",
        charcoal: "#2E2D2B",
        stone: "#6B6966",
        silver: "#A8A6A2",
        offwhite: "#F5F4F0",
        paper: "#FFFFFF"
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

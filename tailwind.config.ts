import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F2EA",
        ink: "#171412",
        stone: "#6F6A63",
        vermilion: "#A83232",
        champagne: "#C6A15B",
        garden: "#263A2E",
        warm: "#FFFDF8",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 60px rgba(23, 20, 18, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;

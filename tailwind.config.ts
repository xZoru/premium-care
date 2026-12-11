import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#34528B", deep: "#223760" },
        sky: { DEFAULT: "#18AEE6", soft: "#DCF1FA" },
        sun: "#FFD700",
        mist: "#F1F6F9",
        ink: "#16233B",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

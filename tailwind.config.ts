import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet NEXORA MOTION
        black: "#000000",
        charcoal: {
          DEFAULT: "#121316",
          light: "#1a1c21",
          line: "#2a2d34",
        },
        bone: "#f3f2ee",
        mute: "#8b8f98",
        volt: {
          DEFAULT: "#2b6bff",
          soft: "#6f9bff",
        },
      },
      fontFamily: {
        sans: ["var(--font-sora)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

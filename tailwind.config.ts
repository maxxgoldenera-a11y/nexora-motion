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
        // Palet NEXORA MOTION (Cinematic Automotive Luxury)
        black: "#08090B", // Obsidian Black
        charcoal: {
          DEFAULT: "#17191F", // Deep Charcoal
          light: "#1f222a",
          line: "#2b2e37",
        },
        bone: "#F3F3F0", // Soft Ivory
        mute: "#858791", // Muted Gray
        volt: {
          DEFAULT: "#367BFF", // Electric Blue
          soft: "#7aa4ff",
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

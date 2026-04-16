import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0f0f1a",
          800: "#14141f",
          700: "#1a1a2e",
          600: "#242438",
        },
        paper: {
          50: "#f0f0f0",
          100: "#e0e0e5",
          200: "#a0a0b0",
        },
        accent: {
          indigo: "#7c83ff",
          rose: "#ff7a9c",
          amber: "#ffc857",
          teal: "#6ce5c8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 400ms cubic-bezier(0.22, 1, 0.36, 1)",
        "slide-up": "slideUp 500ms cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)"
      },
      boxShadow: {
        glow: "0 0 60px rgba(45, 212, 191, 0.16)"
      },
      backgroundImage: {
        "mesh-radial":
          "radial-gradient(circle at top, rgba(34, 211, 238, 0.18), transparent 32%), radial-gradient(circle at 75% 18%, rgba(96, 165, 250, 0.12), transparent 25%), radial-gradient(circle at 18% 80%, rgba(244, 114, 182, 0.09), transparent 28%)"
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)"],
        sans: ["var(--font-instrument-sans)"],
        mono: ["var(--font-jetbrains-mono)"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;

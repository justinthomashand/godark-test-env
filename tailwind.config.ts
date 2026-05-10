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
        canvas: "#030303",
        ink: {
          950: "#0a0a0a",
          900: "#111111",
          850: "#161616",
          800: "#1c1c1c",
          700: "#262626",
          600: "#333333",
        },
        bone: {
          50: "#f5f5f5",
          100: "#e8e8e8",
          200: "#c8c8c9",
          300: "#9a9a9a",
          400: "#6b6b6b",
          500: "#4a4a4a",
        },
        blood: {
          300: "#ff1a33",
          400: "#e6001a",
          500: "#cc0014",
          600: "#a30010",
          700: "#80000c",
          800: "#5c0008",
          900: "#3d0005",
        },
        stage: {
          prologue: "#3a3a3e",
          setup: "#4a5a7a",
          glimpse: "#c8a050",
          committed: "#c43838",
          pursuit: "#8a2828",
          survived: "#3a9a3a",
        },
        intensity: {
          1: "#4a4a4a",
          2: "#b9a766",
          3: "#e08d3c",
          4: "#d44a2a",
          5: "#c43838",
        },
        path: {
          survival: "#3a9a3a",
          death: "#cc0014",
          converges: "#6b6b6b",
        },
      },
      fontFamily: {
        display: ["Nunito", "system-ui", "sans-serif"],
        sans: ["Nunito", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
      },
      boxShadow: {
        "glow-blood": "0 0 18px rgba(204, 0, 20, 0.45)",
        "glow-blood-sm": "0 0 10px rgba(204, 0, 20, 0.35)",
        "glow-survived": "0 0 32px rgba(58, 154, 58, 0.18)",
        "glow-died": "0 0 32px rgba(204, 0, 20, 0.18)",
      },
      keyframes: {
        "survival-pulse": {
          "0%, 100%": {
            strokeOpacity: "1",
            filter: "drop-shadow(0 0 2px rgba(58,154,58,.6))",
          },
          "50%": {
            strokeOpacity: "0.7",
            filter: "drop-shadow(0 0 8px rgba(58,154,58,.9))",
          },
        },
      },
      animation: {
        "survival-pulse": "survival-pulse 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

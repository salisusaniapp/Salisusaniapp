import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0B0C0E",
          elevated: "#111215",
          card: "#0F1012",
        },
        ink: {
          DEFAULT: "#F2F1ED",
          muted: "#9C9CA1",
          faint: "#5C5D62",
        },
        line: "rgba(242,241,237,0.08)",
        "line-strong": "rgba(242,241,237,0.14)",
        signal: {
          DEFAULT: "#4D6BFE",
          dim: "rgba(77,107,254,0.12)",
          soft: "rgba(77,107,254,0.28)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        wideish: "0.08em",
        widest: "0.22em",
      },
      maxWidth: {
        content: "1180px",
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(242,241,237,0.045) 1px, transparent 0)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-soft": "pulse-soft 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

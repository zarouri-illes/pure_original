import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090909",
        charcoal: "#151515",
        surface: "#202020",
        chalk: "#F2F0E9",
        muted: "#A7A7A2",
        mustard: "#F5B900",
        deepyellow: "#D99A00",
        paper: "#E9E7E0",
        line: "#383838",
        danger: "#D94A45",
        success: "#5F9C70",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      maxWidth: {
        site: "1400px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px) rotate(var(--fade-rotate, 0deg))" },
          "100%": { opacity: "1", transform: "translateY(0) rotate(0deg)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "draw-line": {
          "0%": { strokeDashoffset: "400" },
          "100%": { strokeDashoffset: "0" },
        },
        "tape-in": {
          "0%": { opacity: "0", transform: "translateY(-26px) rotate(-12deg) scale(0.9)" },
          "100%": { opacity: "1", transform: "translateY(0) rotate(0deg) scale(1)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.85)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "spin-chalk": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "float-slow": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.6s ease-out both",
        "draw-line": "draw-line 1s ease-out both",
        "tape-in": "tape-in 0.5s cubic-bezier(.2,.8,.2,1) both",
        "pop-in": "pop-in 0.35s ease-out both",
        "slide-in-right": "slide-in-right 0.35s cubic-bezier(.2,.8,.2,1) both",
        "spin-chalk": "spin-chalk 0.9s linear infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

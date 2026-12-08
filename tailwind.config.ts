import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "2rem",
        xl: "2.5rem"
      }
    },
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      colors: {
        hc: {
          bg: "#000000",
          text: "#FAFAFA",
          muted: "#D9D9D9",
          yellow: "#F1BF00",
          red: "#AA151B"
        }
      },
      borderRadius: {
        "hc-md": "0.75rem",
        "hc-lg": "1rem"
      },
      boxShadow: {
        "hc-card": "0 18px 50px rgba(0, 0, 0, 0.35)",
        "hc-glow": "0 10px 40px -10px rgba(241, 191, 0, 0.55)",
        "hc-glow-red": "0 10px 40px -10px rgba(170, 21, 27, 0.7)"
      },
      transitionTimingFunction: {
        "hc-out": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translate3d(0, 24px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" }
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" }
        },
        "slow-zoom": {
          from: { transform: "scale(1.08)" },
          to: { transform: "scale(1)" }
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.6)", opacity: "0" }
        },
        "pop-in": {
          from: { opacity: "0", transform: "translate3d(0, 12px, 0) scale(0.97)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0) scale(1)" }
        },
        "scroll-dot": {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "70%": { transform: "translateY(14px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "0" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.6s ease-out both",
        "slow-zoom": "slow-zoom 2.4s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        "pop-in": "pop-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        "scroll-dot": "scroll-dot 1.8s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;

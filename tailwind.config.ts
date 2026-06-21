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
        cream: "#F4F1EA",
        sand: "#FBF9F4",
        mist: "#ECF0EF",
        ink: "#17150F",
        charcoal: "#3A372F",
        stone: "#5F5A4E",
        whisper: "#C9C2B4",
        navy: { DEFAULT: "#15324B", deep: "#0E2438", soft: "#2C5572" },
        vermilion: { DEFAULT: "#C5462C", soft: "#E06B4E" },
        sencha: "#5C7349",
        brass: "#A98545",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "var(--font-sans-jp)",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "var(--font-display-jp)",
          "Georgia",
          "serif",
        ],
      },
      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "14px",
        lg: "24px",
        xl: "40px",
        pill: "999px",
      },
      maxWidth: {
        content: "1200px",
        wide: "1320px",
      },
      boxShadow: {
        lift: "0 4px 24px rgba(17,21,11,0.05)",
        media: "0 18px 48px rgba(17,21,11,0.08)",
        feature: "0 30px 80px rgba(14,36,56,0.18)",
      },
      letterSpacing: {
        tightest: "-0.015em",
        eyebrow: "0.06em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;

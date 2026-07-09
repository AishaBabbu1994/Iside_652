import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forja: {
          950: "#141215", // hierro casi negro
          900: "#1C1A1D", // fondo principal
          800: "#28252A", // paneles
          700: "#3A363D", // bordes
          600: "#57525A",
          ivory: "#F1ECE1", // texto principal
          muted: "#B9B2A9", // texto secundario
        },
        ascua: {
          DEFAULT: "#E1552B", // ascua / ember, acento primario
          soft: "#8A3A22",
          glow: "#FF7A42",
        },
        laton: {
          DEFAULT: "#B8922F", // latón / brass, acento secundario
          soft: "#8C6F26",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grano": "radial-gradient(circle at 1px 1px, rgba(241,236,225,0.035) 1px, transparent 0)",
      },
      keyframes: {
        strike: {
          "0%": { transform: "rotate(-18deg) translateY(-6px)" },
          "35%": { transform: "rotate(6deg) translateY(2px)" },
          "45%": { transform: "rotate(-2deg) translateY(0px)" },
          "100%": { transform: "rotate(-18deg) translateY(-6px)" },
        },
        spark: {
          "0%": { opacity: "0", transform: "translate(0,0) scale(0.4)" },
          "20%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translate(var(--tx), var(--ty)) scale(1)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        strike: "strike 0.6s ease-in-out infinite",
        spark: "spark 0.7s ease-out forwards",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;

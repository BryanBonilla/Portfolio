import type { Config } from "tailwindcss";

// Every color below resolves through a CSS variable defined in
// globals.css (":root" for dark, "[data-theme=light]" for light),
// so the same utility classes (bg-ink, text-gold, etc.) repaint
// automatically when the theme switches — no component changes needed.
function themed(varName: string) {
  return `rgb(var(${varName}) / <alpha-value>)`;
}

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: themed("--color-ink"), // page base
          2: themed("--color-ink-2"), // card / surface
          3: themed("--color-ink-3"), // borders / raised surface
        },
        parchment: {
          DEFAULT: themed("--color-parchment"), // accent surface
          dim: themed("--color-parchment-dim"),
        },
        gold: {
          DEFAULT: themed("--color-gold"), // primary accent
          bright: themed("--color-gold-bright"),
          dim: themed("--color-gold-dim"),
        },
        seal: {
          DEFAULT: themed("--color-seal"), // secondary accent, used sparingly
          bright: themed("--color-seal-bright"),
        },
        flag: themed("--color-flag"), // one-off flourish (sun icon, etc.)
        "poster-ink": themed("--color-poster-ink"), // text printed on paper (Wanted posters)
        foam: themed("--color-foam"), // heading text
        mist: themed("--color-mist"), // body text
        deepink: themed("--color-deepink"), // text placed on top of accent-filled elements
      },
      fontFamily: {
        display: ["Cinzel", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        flipText: {
          "0%, 38%": { opacity: "1", transform: "translateY(0)" },
          "50%, 88%": { opacity: "0", transform: "translateY(-5px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        flipIcon: {
          "0%, 38%": { opacity: "0", transform: "translateY(5px) scale(0.85)" },
          "50%, 88%": { opacity: "1", transform: "translateY(0) scale(1)" },
          "100%": { opacity: "0", transform: "translateY(5px) scale(0.85)" },
        },
      },
      animation: {
        drift: "drift 6s ease-in-out infinite",
        "flip-text": "flipText 4.5s ease-in-out infinite",
        "flip-icon": "flipIcon 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;

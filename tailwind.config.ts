import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F4F4F0",
          raised: "#EBE9E3",
          muted: "#DEDCD5",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          soft: "#0A0A0A",
          muted: "#0A0A0A",
        },
        accent: {
          DEFAULT: "#1A56DB",
          hover: "#1648BA",
          light: "#DBE4F5",
        },
        alert: {
          DEFAULT: "#E61919",
          hover: "#CC0000",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "1280px",
      },
      borderRadius: {
        none: "0",
        full: "0",
        DEFAULT: "0",
      },
    },
  },
} satisfies Config;

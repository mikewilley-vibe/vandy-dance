import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1e3a54",
          soft: "#2d4f6e",
          deep: "#152536",
        },
        blush: {
          DEFAULT: "#b8777a",
          soft: "#e8d4d4",
          light: "#f3e9e8",
        },
        paper: "#f6f4f2",
        mist: "#ebe7e4",
        ink: "#1a2836",
        muted: "#5c6975",
        // Keep primary/secondary aliases so existing classnames stay coherent
        primary: "#1e3a54",
        secondary: "#b8777a",
        dark: "#152536",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(30, 58, 84, 0.08)",
        lift: "0 16px 40px rgba(30, 58, 84, 0.12)",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
}
export default config

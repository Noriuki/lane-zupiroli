import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        line: "var(--line)",
        text: "var(--text)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        "tone-violet": "var(--tone-violet)",
        "tone-blue": "var(--tone-blue)",
        "tone-pink": "var(--tone-pink)",
        "tone-amber": "var(--tone-amber)",
        "tone-emerald": "var(--tone-emerald)",
        "tone-cyan": "var(--tone-cyan)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "76rem",
      },
    },
  },
  plugins: [],
};
export default config;

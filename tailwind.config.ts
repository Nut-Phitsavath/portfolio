import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        border: "var(--border)",
        accent: "var(--accent)",
        "accent-foreground": "var(--accent-foreground)",
        alert: "var(--alert)",
        signal: "var(--signal)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "var(--font-lao)", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "var(--font-lao)", "sans-serif"],
        mono: ["var(--font-mono)", "var(--font-lao)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#111827",
        surface: "#1F2937",
        accent: "#22D3EE",
        text: "#F9FAFB",
        success: "#22C55E",
        warning: "#F59E0B",
        // Error indicators, icons and borders
        danger: "#EF4444",
        // Error text, for readability on dark backgrounds
        "danger-text": "#F87171",
      },
    },
  },
  plugins: [],
};

export default config;

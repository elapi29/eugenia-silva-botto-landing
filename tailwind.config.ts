import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        display: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "Times New Roman", "serif"]
      },
      colors: {
        sand: {
          50: "#f9f2e6",
          100: "#f3e6d0",
          200: "#e7cfa3",
          300: "#dcb67c",
          400: "#cb9150",
          500: "#b3743d",
          600: "#8f5c32",
          700: "#6f4729",
          800: "#4f3420",
          900: "#2e1f14"
        },
        ink: "#0e1627",
        bronze: "#b8864f",
        taupe: "#95806a",
        parchment: "#f8f0e3"
      },
      boxShadow: {
        soft: "0 24px 60px rgba(14, 22, 39, 0.12)"
      },
      backgroundImage: {
        "desert-glow": "radial-gradient(circle at top, rgba(255,255,255,0.35), transparent 45%), linear-gradient(135deg, #f9f2e6 0%, #e7cfa3 48%, #b3743d 100%)"
      }
    }
  },
  plugins: []
};

export default config;

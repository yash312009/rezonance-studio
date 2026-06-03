import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050B14",
        charcoal: "#0B1220",
        neonBlue: "#00E5FF",
        neonAmber: "#38BDF8",
        cloud: "#FFFFFF"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        neon: "0 0 15px rgba(0,229,255,0.4)",
        amber: "0 0 20px rgba(56,189,248,0.35)",
        glass: "0 8px 32px rgba(0,0,0,0.5)"
      }
    }
  },
  plugins: []
};

export default config;

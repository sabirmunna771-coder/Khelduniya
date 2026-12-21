import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#061633",
        surface: "#0B2149",
        surface2: "#10295c",
        violet2: "#6D28D9",
        cyan2: "#06B6D4",
        gold: "#FFB81C",
        coral: "#FF5A4E",
        lime2: "#7ED321",
        muted: "#A8B8D8"
      },
      fontFamily: {
        heading: ["Nunito", "ui-rounded", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 10px 40px rgba(6,182,212,0.25)",
        card: "0 8px 30px rgba(0,0,0,0.35)"
      }
    }
  },
  plugins: []
};
export default config;

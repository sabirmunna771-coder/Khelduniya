import type { Config } from "tailwindcss";

/** Flat CrazyGames-style tokens: charcoal surfaces, plain Inter, no glow. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111116",
        surface: "#1c1c22",
        surface2: "#23232b",
        violet2: "#6d28d9",
        gold: "#f5b301",
        coral: "#ff5a4e",
        lime2: "#84e33d",
        muted: "#a1a1aa"
      },
      fontFamily: {
        body: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};
export default config;

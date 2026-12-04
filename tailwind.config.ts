import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF8",
        ink: "#202124",
        muted: "#62666d",
        line: "#E6E4DE",
        accent: { DEFAULT: "#2F5D46", dark: "#244a37", soft: "#EDF2EE" },
      },
      fontFamily: { sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"] },
      maxWidth: { content: "68rem", prose: "40rem" },
    },
  },
  plugins: [],
};
export default config;

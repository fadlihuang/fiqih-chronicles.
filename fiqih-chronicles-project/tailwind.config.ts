import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { forest: "#14251D", jungle: "#263C30", moss: "#819477", fossil: "#D5B77A", paper: "#EAE6D9", ink: "#18231D" },
    fontFamily: { sans: ["Arial", "sans-serif"], display: ["Georgia", "serif"] },
    boxShadow: { glow: "0 0 60px rgba(213,183,122,.12)" }
  }},
  plugins: []
};
export default config;
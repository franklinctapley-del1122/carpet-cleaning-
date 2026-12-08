import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14251f",
        forest: "#176b52",
        mint: "#e9f4ef",
        sand: "#f7f7f2",
        accent: "#f4a340",
      },
      boxShadow: {
        soft: "0 18px 55px rgba(20, 37, 31, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#0B0B0D",
          raised: "#121216",
        },
        bone: {
          DEFAULT: "#F4F1EC",
          muted: "#BDB6AE",
        },
        burgundy: {
          DEFAULT: "#801416",
          hover: "#B01E22",
          deep: "#5C0E10",
        },
        rose: "#E8B4B5",
        ink: "#121212",
        stone: "#57514C",
      },
      fontFamily: {
        display: [
          "Barlow Condensed",
          "Arial Narrow",
          "Helvetica Neue",
          "sans-serif",
        ],
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "90rem",
      },
      letterSpacing: {
        index: "0.14em",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(11, 11, 13, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;

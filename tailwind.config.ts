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
        primary: "#000000",
        muted: "#464646",
        border: "#E6E6E6",
        surface: "#F8F8F8",
        "muted-light": "#D8D8D8",
        // Keep admin colors available
        navy: {
          DEFAULT: "#0B1928",
          light: "#162A42",
          deep: "#060E18",
          border: "#1E3350",
        },
        gold: {
          DEFAULT: "#C8A55A",
          light: "#DFC07A",
          dark: "#A8892F",
          muted: "#8B6914",
        },
        cream: {
          DEFAULT: "#F5F0E8",
          muted: "#D6CFC0",
          dark: "#B8AFA0",
        },
        teal: {
          DEFAULT: "#2DD4BF",
          dark: "#14B8A6",
          muted: "#0D9488",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

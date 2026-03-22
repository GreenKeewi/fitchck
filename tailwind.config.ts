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
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#3d6600",
        "primary-container": "#a9ee57",
        "on-primary-fixed": "#254100",
        secondary: "#a200a9",
        "secondary-container": "#ffbcf7",
        "on-secondary-container": "#810086",
        tertiary: "#625e00",
        "tertiary-container": "#fef660",
        "on-tertiary-container": "#605c00",
        outline: "#787676",
        "outline-variant": "#afacac",
        surface: "#f9f6f5",
        "surface-container": "#ebe7e7",
        "surface-container-low": "#f3f0ef",
        "surface-container-lowest": "#ffffff",
      },
      fontFamily: {
        headline: ["var(--font-epilogue)"],
        body: ["var(--font-be-vietnam-pro)"],
      },
    },
  },
  plugins: [],
};
export default config;

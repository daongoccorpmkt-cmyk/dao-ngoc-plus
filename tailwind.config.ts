import type { Config } from "tailwindcss";

export default {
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
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        jade: {
          DEFAULT: "rgb(var(--jade-rgb) / <alpha-value>)",
          deep: "rgb(var(--jade-deep-rgb) / <alpha-value>)",
        },
        mist: "rgb(var(--mist-rgb) / <alpha-value>)",
        foam: "rgb(var(--foam-rgb) / <alpha-value>)",
        brass: "rgb(var(--brass-rgb) / <alpha-value>)",
        paper: "rgb(var(--paper-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "ui-rounded", "system-ui", "sans-serif"],
        display: ["var(--font-nunito)", "ui-rounded", "system-ui", "sans-serif"],
        serif: ["var(--font-nunito)", "ui-rounded", "system-ui", "sans-serif"],
      },
      transitionDuration: {
        "400": "400ms",
      },
    },
  },
  plugins: [],
} satisfies Config;

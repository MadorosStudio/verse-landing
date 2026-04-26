import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        ink: {
          DEFAULT: "hsl(var(--foreground))",
          secondary: "hsl(var(--secondary-text))",
          tertiary: "hsl(var(--tertiary-text))",
        },
      },
      fontFamily: {
        display: ['"EB Garamond"', "Georgia", "serif"],
        meta: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;

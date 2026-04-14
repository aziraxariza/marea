import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      fontFamily: {
        heading: ["Cormorant Garamond", "serif"],
        display: ["Syne", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },

      colors: {
        /* base */
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        /* primary */
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },

        /* secondary */
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },

        /* muted (IMPORTANT FIX) */
        muted: {
          DEFAULT: "hsl(330 10% 90%)",
          foreground: "hsl(280 10% 40%)",
        },

        /* accent */
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--foreground))",
        },

        /* custom brand colors */
        marea: {
          pink: "hsl(var(--marea-pink))",
          "pink-light": "hsl(var(--marea-pink-light))",
          lavender: "hsl(var(--marea-lavender))",
          "lavender-light": "hsl(var(--marea-lavender-light))",
          yellow: "hsl(var(--marea-yellow))",
          "yellow-light": "hsl(var(--marea-yellow-light))",
          teal: "hsl(var(--marea-teal))",
          "teal-light": "hsl(var(--marea-teal-light))",
        },
      },

      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "6px",
      },

      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "float-slow": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-30px)" },
        },
        drift: {
          "0%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(20px)" },
          "100%": { transform: "translateX(0)" },
        },
        twinkle: {
          "0%,100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.3)" },
        },
      },

      animation: {
        marquee: "marquee 20s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 10s ease-in-out infinite",
        drift: "drift 10s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/styles/**/*.{js,ts,jsx,tsx,mdx,css}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          DEFAULT: "var(--color-mint)",
          hover: "var(--color-mint-hover)",
        },
        sage: {
          DEFAULT: "var(--color-sage)",
          border: "var(--color-sage-border)",
        },
        emerald: {
          DEFAULT: "var(--color-emerald)",
          hover: "var(--color-emerald-hover)",
          active: "var(--color-emerald-active)",
          glow: "var(--shadow-emerald-glow)",
        },
        deepGreen: {
          DEFAULT: "var(--color-deep-green)",
        },
        forest: {
          DEFAULT: "var(--color-deep-green)",
          dark: "#09090B",
          light: "#27272A",
        },
        darkEmerald: {
          DEFAULT: "var(--color-deep-green)",
          hover: "var(--color-emerald)",
        },
        primaryGreen: {
          DEFAULT: "var(--color-emerald)",
          hover: "var(--color-emerald-hover)",
          light: "#E11D48",
        },
        brightEmerald: {
          DEFAULT: "var(--color-emerald)",
          glow: "rgba(195, 10, 15, 0.25)",
        },
        paleMint: {
          DEFAULT: "var(--color-mint)",
          darker: "var(--color-sage)",
        },
        lightGreen: {
          DEFAULT: "var(--color-mint)",
          hover: "var(--color-mint-hover)",
        },
        softGrey: {
          DEFAULT: "var(--background-main)",
          border: "var(--border-color)",
        },
        bodyText: {
          DEFAULT: "var(--text-secondary)",
          muted: "var(--text-muted)",
        },
        backgroundMain: "var(--background-main)",
        textPrimary: "var(--text-primary)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-plus-jakarta)", "sans-serif"],
        heading: ["var(--font-plus-jakarta)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        card: "var(--card-radius)",
        button: "var(--button-radius)",
        input: "var(--input-radius)",
      },
      boxShadow: {
        subtle: "var(--shadow-subtle)",
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        mega: "0 24px 64px -12px rgba(6, 63, 48, 0.12)",
        glow: "var(--shadow-emerald-glow)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      animation: {
        "pulse-subtle": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-gentle": "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

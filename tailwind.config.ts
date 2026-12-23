import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        // Default stacks serve en/ja/fr (no Noto Sans SC, so no
        // simplified-Chinese glyph mixing). Chinese pages override
        // these in src/index.css via html[lang="zh-CN"] rules:
        // display/body -> Hana Rounded CN (Resource Han Rounded subset).
        sans: ['"Noto Sans JP"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Sans JP"', 'system-ui', 'sans-serif'],
        display: ['"M PLUS Rounded 1c"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-sakura': 'var(--gradient-sakura)',
        'gradient-warm': 'var(--gradient-warm)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        card: 'var(--shadow-card)',
        'pop-sm': '4px 4px 0 #121212',
        pop: '6px 6px 0 #121212',
        'pop-lg': '10px 10px 0 #121212',
        'pop-pink': '8px 8px 0 #FF5D8F',
        'pop-blue': '8px 8px 0 #4DB2FF',
        'pop-yellow': '8px 8px 0 #FFD800',
      },
      colors: {
        sumi: "hsl(var(--sumi))",
        sakura: "hsl(var(--sakura))",
        ink: "#121212",
        "pop-yellow": "#FFD800",
        "pop-pink": "#FF5D8F",
        "pop-blue": "#4DB2FF",
        kinari: "hsl(var(--kinari))",
        washi: "hsl(var(--washi))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        "fade-in": { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "fade-in-slow": { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        "petal-fall": {
          "0%": { transform: "translateY(-10vh) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "0.7" },
          "100%": { transform: "translateY(110vh) rotate(360deg)", opacity: "0" },
        },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.4) rotate(-6deg)" },
          "70%": { opacity: "1", transform: "scale(1.08) rotate(2deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(0deg)" },
        },
        wiggle: { "0%, 100%": { transform: "rotate(-2.5deg)" }, "50%": { transform: "rotate(2.5deg)" } },
        "float-y": { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.7s ease-out forwards",
        "fade-in-slow": "fade-in-slow 1.2s ease-out forwards",
        "petal-fall": "petal-fall linear infinite",
        marquee: "marquee 26s linear infinite",
        "pop-in": "pop-in 0.55s cubic-bezier(0.2, 1.4, 0.4, 1) forwards",
        wiggle: "wiggle 2.4s ease-in-out infinite",
        "float-y": "float-y 5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

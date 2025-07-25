// tailwind.config.ts
import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  prefix: "", // Ensure this is empty if you don't want a prefix for Tailwind classes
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
        // Assuming these are defined in your _app.tsx or similar
        sans: ["var(--font-inter)"],
        mono: ["var(--font-space-grotesk)"],
      },
      colors: {
        // Environmental theme
        'env-primary': '#22c55e',  // Vibrant green
        'env-secondary': '#0ea5e9', // Sky blue
        'env-accent': '#10b981',    // Emerald

        // Financial theme
        'fin-primary': '#8b5cf6',   // Violet
        'fin-secondary': '#6366f1',  // Indigo
        'fin-accent': '#a855f7',     // Purple

        // Community theme
        'com-primary': '#f97316',    // Orange
        'com-secondary': '#f43f5e',  // Rose
        'com-accent': '#ec4899',     // Pink

        // Impact theme
        'imp-primary': '#0284c7',    // Light blue
        'imp-secondary': '#06b6d4',  // Cyan
        'imp-accent': '#0ea5e9',     // Sky

        // Standard Shadcn/UI colors (using HSL variables from CSS)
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
      },
      backgroundImage: {
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-shimmer': 'linear-gradient(to right, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
        // --- NEW GRID BACKGROUNDS ---
        'grid-light': 'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)', // slate-100
        'grid-dark': 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',   // slate-700
      },
      backgroundSize: {
        'grid-pattern': '40px 40px', // Adjust grid cell size as needed
      },
      boxShadow: {
        'glow-sm': '0 0 10px var(--tw-shadow-color)',
        'glow-md': '0 0 20px var(--tw-shadow-color)',
        'glow-lg': '0 0 30px var(--tw-shadow-color)',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "bg-scroll": {
          to: { backgroundPosition: "100% 100%" },
        },
        "float": { // Base float, used by float-delay-1 and float-delay-2 keyframes
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        // Your existing float-delay-1 and float-delay-2 keyframes
        "float-delay-1": { // Ghost card's specific float with rotation
            "0%": { transform: "translatey(0px) rotate(-4deg)" },
            "50%": { transform: "translatey(-20px) rotate(-4deg)" },
            "100%": { transform: "translatey(0px) rotate(-4deg)" },
        },
        "float-delay-2": { // Main card's specific float
            "0%": { transform: "translatey(0px)" },
            "50%": { transform: "translatey(-20px)" },
            "100%": { transform: "translatey(0px)" },
        },
        "gradient-cycle": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "shimmer": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        "shine": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        "rotate-gradient": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        "pulse-glow": {
          "0%, 100%": {
            opacity: "1",
            transform: "scale(1)",
          },
          "50%": {
            opacity: "0.5",
            transform: "scale(1.1)",
          }
        },
        // --- NEW KEYFRAME FOR POP-IN EFFECT ---
        "pop-in": {
          "0%": {
            opacity: "0",
            transform: "scale(0.95) translateY(10px)", // Start slightly smaller and lower
          },
          "100%": {
            opacity: "1",
            transform: "scale(1) translateY(0px)", // End at normal size and position
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // Your existing float animations (using their specific keyframes)
        "float-delay-1": "float-delay-1 8s ease-in-out infinite", // Ghost card's animation
        "float-delay-2": "float-delay-2 6s ease-in-out infinite", // Main card's existing float
        "gradient-cycle": "gradient-cycle 3s ease infinite",
        "shimmer": "shimmer 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shine": "shine 1.5s ease-in-out infinite",
        "rotate-gradient": "rotate-gradient 8s linear infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        // --- NEW ANIMATION COMBINATION FOR MAIN CARD ---
        // This will make the card pop in first, then start its floating animation
        "card-entry-float": "pop-in 0.6s ease-out forwards, float-delay-2 6s ease-in-out infinite 0.6s",
        // Explanation:
        // - pop-in 0.6s ease-out forwards: Makes the card appear smoothly in 0.6 seconds. "forwards" ensures it stays visible at the end of this animation.
        // - float-delay-2 6s ease-in-out infinite 0.6s: Your existing float-delay-2 animation, but it starts AFTER the pop-in finishes (0.6s delay).
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config; // This line ensures type safety

export default config;
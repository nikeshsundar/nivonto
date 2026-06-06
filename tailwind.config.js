/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#ffffff",
        surface: "#f7faf7",
        card: "#f2f7f2",
        "card-hi": "#edf4ed",
        line: "#dbe7db",
        "line-hi": "#b7cdb7",
        fg: "#0f1210",
        muted: "#4d5e4d",
        dim: "#7a8e7a",
        accent: {
          DEFAULT: "#17a34a",
          50: "#ebf9f0",
          100: "#d7f3e1",
          400: "#43c46f",
          500: "#17a34a",
          600: "#11853b",
          700: "#0d692f",
        },
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#ef4444",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3.25rem, 8vw, 7rem)", { lineHeight: "0.95", letterSpacing: "-0.045em" }],
        "display-lg": ["clamp(2.5rem, 5.5vw, 5rem)", { lineHeight: "0.98", letterSpacing: "-0.04em" }],
        "display-md": ["clamp(1.875rem, 3.5vw, 3rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "display-sm": ["clamp(1.375rem, 2.2vw, 2rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      borderColor: {
        DEFAULT: "#1c1c22",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-expo": "cubic-bezier(0.87, 0, 0.13, 1)",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        blink: "blink 1.4s ease-in-out infinite",
        rise: "rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "drift-slow": "drift 22s ease-in-out infinite",
        "drift-slower": "drift 30s ease-in-out infinite reverse",
        "beam-x": "beam-x 8s ease-in-out infinite",
        "beam-y": "beam-y 12s ease-in-out infinite",
        "scan": "scan 6s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(40px, -30px) scale(1.06)" },
        },
        "beam-x": {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(60px)" },
        },
        "beam-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-40px)" },
        },
        scan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  plugins: [],
};

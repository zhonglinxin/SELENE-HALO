import type { Config } from "tailwindcss";

// 配色与字体对齐高保真原型：暖白底 + 炭黑文字 + 极细浅灰分隔线，衬线标题。
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pearl: "#FAF8F5",
        alabaster: "#F3EFEA",
        charcoal: "#1C1917",
        taupe: "#78716C",
        hairline: "#E5DFD7",
        forest: "#2F5233",
        ambermuted: "#9A6324",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif SC"', '"Songti SC"', "Georgia", "serif"],
        sans: ['"Inter"', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      boxShadow: {
        soft: "0 24px 60px -24px rgba(28, 25, 23, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "translateY(10px) scale(.985)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s ease-out both",
        "pop-in": "pop-in .25s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;

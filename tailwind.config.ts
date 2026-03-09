import type { Config } from "tailwindcss";

const config: Config = {
content: [
  "./src/**/*.{js,ts,jsx,tsx,mdx}", // src 폴더 안의 모든 파일을 감시하라는 뜻
],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
      },
    },
  },
  plugins: [],
};
export default config;
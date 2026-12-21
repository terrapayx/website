import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#020817',
        surface: '#0D1426',
        border: '#1C2E4A',
        text: '#E2EBF8',
        muted: '#94A3B8',
        accent: '#38BDF8',
        secondary: '#2DD4BF',
      },
      fontFamily: {
        // Inter, self-hosted by next/font in layout.tsx (--font-inter); no third-party font host.
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;

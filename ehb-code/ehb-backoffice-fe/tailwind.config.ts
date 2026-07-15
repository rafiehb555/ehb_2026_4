import type { Config } from 'tailwindcss';

/** Shared EHB design tokens — same blue primary as the PSS admin panel. */
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,0,0,.06), 0 1px 2px -1px rgba(0,0,0,.04)',
        soft: '0 2px 8px -2px rgba(15,23,42,.08), 0 8px 24px -8px rgba(15,23,42,.10)',
        lift: '0 12px 32px -10px rgba(15,23,42,.18)',
      },
    },
  },
  plugins: [],
};

export default config;

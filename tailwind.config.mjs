/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: '#06080f',
        bg2: '#0c1120',
        bg3: '#111827',
        cyan: '#22d3ee',
        amber: '#fbbf24',
        green: '#4ade80',
        red: '#f87171',
        violet: '#a78bfa',
        orange: '#fb923c',
        text: '#e2e8f0',
        'text-muted': '#94a3b8',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

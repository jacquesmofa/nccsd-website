import type { Config } from 'tailwindcss';

// NCCSD design tokens: "Matchday". See brand-dna.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0F0C', // floodlit night: dominant dark
        pitch: { DEFAULT: '#087D40', deep: '#06622F', glow: '#2BD47D' }, // Super Eagles green
        flare: '#FF5A1F', // Kick Out Hunger / calls to action (text on it is ink)
        chalk: '#F3F1E9', // line paint / page background
        line: '#D9D5C7',
        smoke: '#5B635D',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'Impact', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '78rem' },
      letterSpacing: { tag: '0.18em' },
    },
  },
  plugins: [],
} satisfies Config;

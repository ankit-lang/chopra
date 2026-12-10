import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1B2B5E',
          accent: '#D4AF37',
          bg: '#F7F8FC',
          text: '#1A1A1A',
          navy: '#0F1F4B',
        },
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'var(--font-source-serif)', 'Georgia', 'serif'],
        vibes: ['var(--font-great-vibes)', 'cursive'],
        body: ['var(--font-playfair)', 'var(--font-source-serif)', 'Georgia', 'serif'],
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '1', filter: 'brightness(1.15)' },
          '50%': { opacity: '0.35', filter: 'brightness(0.7)' },
        },
        // Rider goes edge to edge: left and translateX together fit any width
        // Starts at the right edge, rides left, turns around and rides back
        'santa-ride': {
          '0%, 100%': { left: '100%', transform: 'translateX(-100%)' },
          '50%': { left: '0%', transform: 'translateX(0)' },
        },
        'santa-face-right': {
          '0%, 49.9%': { opacity: '0' },
          '50%, 100%': { opacity: '1' },
        },
        'santa-face-left': {
          '0%, 49.9%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'santa-bob': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-3px) rotate(-1.5deg)' },
        },
      },
      animation: {
        twinkle: 'twinkle 1.8s ease-in-out infinite',
        'santa-ride': 'santa-ride 24s ease-in-out infinite',
        'santa-face-right': 'santa-face-right 24s linear infinite',
        'santa-face-left': 'santa-face-left 24s linear infinite',
        'santa-bob': 'santa-bob 0.7s ease-in-out infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config

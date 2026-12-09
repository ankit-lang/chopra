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
      },
      animation: {
        twinkle: 'twinkle 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config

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
        'xmi-pink': '#EC4899',
        'xmi-fuchsia': '#D946EF',
        'xmi-dark': '#0D0015',
        'xmi-dark-2': '#1A0A2E',
        'xmi-dark-3': '#16082A',
      },
      backgroundImage: {
        'gradient-xmi': 'linear-gradient(135deg, #EC4899, #D946EF)',
        'gradient-xmi-hover': 'linear-gradient(135deg, #D946EF, #EC4899)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px #EC4899' },
          to: { boxShadow: '0 0 40px #D946EF' },
        },
        slideUp: {
          from: { transform: 'translateY(30px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dana-gold': '#D4AF37',
        'dana-beige': '#F5E6D3',
        'dana-dark': '#0F0F0F',
        'dana-gray': '#1A1A1A',
        'dana-card': '#242424',

        /* === Global Dark Theme Palette === */
        'bg-primary'   : '#111827',
        'bg-primary-2' : '#121212',
        'bg-secondary' : '#1f2937',

        // text
        'text-body'    : '#d1d5db',
        'text-body-2'  : '#9ca3af',
        'text-heading' : '#ffffff',
        'link'         : '#d1d5db',
        'link-hover'   : '#D4AF37',

        // CTA
        'cta'          : '#D4AF37',
        'cta-hover'    : '#F5E6D3',
        'cta-border'   : '#D4AF37',

        // Accent group
        'accent-purple'  : '#a855f7',
        'accent-purple2' : '#c084fc',
        'accent-gold'    : '#D4AF37',
        'accent-gold-hover' : '#F5E6D3',
        'accent-teal'    : '#2dd4bf',
        'accent-green'   : '#4ade80',
        'accent-green2'  : '#22c55e',
        'accent-gray'    : '#6b7280',

        // Dividers / surfaces
        'divider-light' : '#374151',

        // States
        'state-warning' : '#78350f80', // 50% opacity
        'state-warning-fg' : '#fde68a',
        'state-success' : '#14532d80',
        'state-success-fg' : '#bbf7d0',
        'state-error'   : '#7f1d1d80',
        'state-error-fg': '#fecaca',
      },
      backgroundImage: {
        'spotify-gradient': 'linear-gradient(to right, #111827, rgb(20 83 45 / 0.3))',
        'featured-gradient': 'linear-gradient(to right, #111827, #D4AF37)',
        'featured-overlay': 'linear-gradient(to top, #000000, rgb(0 0 0 / 0.8), transparent)',
        'modal-header': 'linear-gradient(to right, #D4AF37, #F5E6D3)',
      },
      boxShadow: {
        'btn-cta': '0 0 0 2px #D4AF37',
        'card-accent': '0 4px 10px 0 rgb(212 175 55 / 0.15)',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'scroll': 'scroll 20s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}

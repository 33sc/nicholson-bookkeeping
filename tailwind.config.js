/** @type {import('tailwindcss').Config} */
// Nicholson Bookkeeping Solutions: design tokens.
// Brand palette from the redesign brief; tints derived for UI states.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      // In em, so the layout also adapts when a visitor sets a larger default text size
      // (identical to 400/640/768/1024/1280/1536px at the standard 16px)
      xs: '25em',
      sm: '40em',
      md: '48em',
      lg: '64em',
      xl: '80em',
      '2xl': '96em',
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: '#10243D', // Midnight Navy
          950: '#0B1A2E',
          900: '#10243D',
          800: '#192F4D', // Deep Navy
          700: '#243F63',
          600: '#3A5578',
          300: '#A9B6C8',
        },
        teal: {
          DEFAULT: '#2AA79B', // Signature Teal (decorative / on navy)
          200: '#A8E0D8',
          300: '#7FD0C6', // accessible teal text on navy
          400: '#2AA79B',
          700: '#0F766E', // Deep Teal (buttons, links on light)
          800: '#0B5E58',
          900: '#084A45',
        },
        mint: { DEFAULT: '#E5F4F1', deep: '#D3ECE6' },
        ivory: { DEFAULT: '#FAF9F6', deep: '#F3F1EB' },
        slate: { DEFAULT: '#475569', 700: '#334155', 500: '#64748B' },
        line: { DEFAULT: '#DFE7E6', strong: '#C9D6D4' },
        danger: { DEFAULT: '#B42318', soft: '#FDF1F0' },
      },
      fontFamily: {
        serif: ['Newsreader', 'Newsreader Fallback', 'Georgia', 'Cambria', 'serif'],
        sans: ['DM Sans', 'DM Sans Fallback', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      fontSize: {
        // Fluid editorial scale (min @ 320px, max @ ~1440px)
        display: ['clamp(2.55rem, 1.55rem + 4.3vw, 4.875rem)', { lineHeight: '1.02', letterSpacing: '-0.022em' }],
        h1: ['clamp(2.3rem, 1.55rem + 3.1vw, 4.25rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        h2: ['clamp(2rem, 1.45rem + 2.25vw, 3.375rem)', { lineHeight: '1.08', letterSpacing: '-0.018em' }],
        h3: ['clamp(1.45rem, 1.25rem + 0.8vw, 1.875rem)', { lineHeight: '1.18', letterSpacing: '-0.01em' }],
        h4: ['clamp(1.2rem, 1.12rem + 0.35vw, 1.375rem)', { lineHeight: '1.3', letterSpacing: '-0.005em' }],
        lead: ['clamp(1.125rem, 1.04rem + 0.36vw, 1.3125rem)', { lineHeight: '1.6' }],
        body: ['clamp(1.0625rem, 1.03rem + 0.12vw, 1.125rem)', { lineHeight: '1.7' }],
        small: ['0.9375rem', { lineHeight: '1.6' }],
        label: ['0.78125rem', { lineHeight: '1.2', letterSpacing: '0.16em' }],
      },
      maxWidth: {
        site: '80rem',
        prose: '38rem',
        measure: '34rem',
      },
      spacing: {
        gutter: 'var(--gutter)',
        section: 'var(--section-y)',
        header: 'var(--header-h)',
      },
      borderRadius: {
        none: '0',
        xs: '2px',
        sm: '3px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,36,61,0.04), 0 8px 24px -12px rgba(16,36,61,0.12)',
        lift: '0 2px 4px rgba(16,36,61,0.05), 0 24px 48px -24px rgba(16,36,61,0.28)',
        panel: '0 30px 60px -30px rgba(11,26,46,0.45)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      transitionDuration: {
        250: '250ms',
        400: '400ms',
        600: '600ms',
        800: '800ms',
      },
    },
  },
  plugins: [
    // narrow: the screen is less than about 20 characters of body text wide. With the standard
    // text size that is only below 320px; with 150% or 200% text it covers most phones. Rows of
    // icon + text + arrow stack and headings come down a size so whole words fit on a line.
    function ({ addVariant }) {
      addVariant('narrow', '@media (max-width: 19.9375em)')
    },
  ],
}

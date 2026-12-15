/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F3EFE6',
        sand: '#E6DFD0',
        ink: '#15120F',
        graphite: '#2A2622',
        ember: '#FF4D1C',
        lime: '#D4FF3A',
        cobalt: '#2E4BFF',
        muted: '#7A7268',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['Manrope Variable', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        block: '6px 6px 0 0 #15120F',
        'block-sm': '3px 3px 0 0 #15120F',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        layer: { '0%': { transform: 'scaleX(0)', opacity: 0 }, '100%': { transform: 'scaleX(1)', opacity: 1 } },
        nozzle: { '0%,100%': { transform: 'translateX(-60px)' }, '50%': { transform: 'translateX(60px)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        fadeup: { '0%': { opacity: 0, transform: 'translateY(12px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        nozzle: 'nozzle 1.6s ease-in-out infinite',
        floaty: 'floaty 5s ease-in-out infinite',
        fadeup: 'fadeup .5s ease-out both',
      },
    },
  },
  plugins: [],
}

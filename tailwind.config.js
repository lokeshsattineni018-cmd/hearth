/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal:     '#0B0D10',
        'charcoal-2': '#13151A',
        parchment:    '#FAF5EC',
        ember:        '#E85A35',
        sage:         '#8BA87A',
        brass:        '#D4A853',
        smoke:        '#9A9389',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body:    ['Inter', 'sans-serif'],
        mono:    ['IBM Plex Mono', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 40px rgba(232,90,53,0.3)' },
          '50%':      { boxShadow: '0 0 70px rgba(232,90,53,0.5)' },
        },
      },
    },
  },
  plugins: [],
}

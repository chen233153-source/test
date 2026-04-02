/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#E8327A',
        'primary-dark': '#C41F62',
        'primary-light': '#FCBAEC',
        background: '#FAF8F5',
        dark: '#23232A',
        'dark-surface': '#1A1A20',
        muted: '#B8B8BD',
      },
      fontFamily: {
        heading: ['Heebo', 'sans-serif'],
        drama: ['"Playfair Display"', 'serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

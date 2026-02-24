/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'jet-black': '#0A0A0A',
        'charcoal': '#2C2C2C',
        'pure-white': '#FFFFFF',
        'metallic-gold': '#D4AF37',
        'electric-fuchsia': '#FF10F0',
        'neon-cyan': '#00F0FF',
        'burgundy': '#800020',
        'wine-red': '#722F37',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

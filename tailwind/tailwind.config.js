/** Esam Electric — Tailwind design tokens ("Midnight & Brass") */
module.exports = {
  content: [
    '../*.html',
    '../js/*.js',
  ],
  darkMode: ['class', '.ee-dark-theme'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        navy: { DEFAULT: '#0F1B2D', 700: '#1F3350', 800: '#16263D', 900: '#0F1B2D', 950: '#0A1322' },
        brass: { DEFAULT: '#D4A017', light: '#F2B705', dark: '#9A7400' },
        champagne: '#FFF6DC',
        ink: '#1E2430',
        sand: '#ECE6D3',
        paper: '#FAFAF7',
        wa: { DEFAULT: '#25D366', dark: '#128C4A' },
      },
      fontFamily: {
        sans: ['Cairo', 'Segoe UI', 'Tahoma', 'sans-serif'],
        en: ['Poppins', 'Cairo', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15,27,45,.08)',
        lift: '0 22px 50px rgba(15,27,45,.16)',
        glow: '0 10px 30px rgba(242,183,5,.35)',
      },
      borderRadius: { '4xl': '2rem' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pulseRing: { '0%': { boxShadow: '0 0 0 0 rgba(37,211,102,.5)' }, '100%': { boxShadow: '0 0 0 16px rgba(37,211,102,0)' } },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        floaty: 'floaty 5s ease-in-out infinite',
        ring: 'pulseRing 2s ease-out infinite',
      },
    },
  },
  plugins: [],
};

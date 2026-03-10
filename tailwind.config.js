/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: 'var(--primary)',
        accent: 'var(--accent)',
        'accent-glow': 'var(--accent-glow)',
        cyan: 'var(--cyan)',
        'text-dark': 'var(--text-dark)'
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        'instrument-serif': ['Instrument Serif', 'serif'],
        'fira-code': ['Fira Code', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(91, 124, 255, 0.4)',
        'neon-strong': '0 0 40px rgba(138, 46, 255, 0.6)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        slate: 'var(--slate)',
        haze: 'var(--haze)',
        lilac: 'var(--lilac)',
        pistachio: 'var(--pistachio)',
        apricot: 'var(--apricot)',
        rose: 'var(--rose)',
        line: 'var(--line)',
        focus: 'var(--focus)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'sans-serif'],
        body: ['"Onest Variable"', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '6px',
        md: '14px',
        xl: '28px',
        full: '999px',
      },
      boxShadow: {
        app: '0 25px 50px -12px rgba(35, 42, 61, 0.1)',
      }
    },
  },
  plugins: [],
}

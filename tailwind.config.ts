/**
 * Tailwind CSS Configuration
 * ============================================================
 * Extends Tailwind with custom India-themed color palette.
 * 
 * @type {import('tailwindcss').Config}
 */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        turmeric: '#D4A017',
        leaf: '#2E7D32',
        indigo: '#1B2559',
        cream: '#FFF7E9',
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-noto-serif-devanagari)', 'ui-serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#221A4D', muted: '#4A4370' },
        link: '#4C2FB3',
        line: '#D9D5EA',
        sky: '#C9EFFA',
        blush: '#FFD9EC',
        mint: '#D8F3D4',
        sun: '#FFBE3D',
      },
      fontFamily: {
        sans: ['"Atkinson Hyperlegible Next Variable"', '"Atkinson Hyperlegible"', 'Verdana', 'sans-serif'],
      },
      maxWidth: { prose: '68ch' },
    },
  },
  plugins: [],
};

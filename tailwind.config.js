/** @type {import('tailwindcss').Config} */
// Palette: #270D20 plum, #7B2857 deep rose, #D95B96 pink, #F3ADC9 light pink, #FFF0F6 blush white.
// The default blue / indigo / violet / gray scales are remapped to this palette, so classes like
// text-blue-300 or bg-blue-500 in the code render in pink and plum.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        space: { 950: '#1c0817', 900: '#270D20', 800: '#3a1230' },
        accent: { DEFAULT: '#D95B96', light: '#F3ADC9', glow: '#E5659F' },
        blue: {
          100: '#FFE4EF', 200: '#F9CBDD', 300: '#F3ADC9', 400: '#E57BA8', 500: '#D95B96',
          600: '#BC4780', 700: '#7B2857', 800: '#5C1E42', 900: '#3E1431', 950: '#270D20',
        },
        indigo: {
          300: '#F3ADC9', 400: '#E58AB4', 500: '#D95B96', 600: '#BC4780', 700: '#7B2857',
          800: '#5C1E42', 900: '#3E1431',
        },
        violet: {
          200: '#F8D0E1', 300: '#EDA0C4', 400: '#DE7DAA', 500: '#C4508F', 600: '#9C3A72',
          700: '#7B2857', 900: '#3E1431',
        },
        gray: {
          200: '#f1dde7', 300: '#e3cfd9', 400: '#bca3b2', 500: '#947a8b', 600: '#6f566c',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 30px -4px rgba(217, 91, 150, 0.5)',
      },
    },
  },
  plugins: [],
}

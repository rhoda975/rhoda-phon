/** @type {import('tailwindcss').Config} */
// Holiday palette: #0DA35E ribbon green, #EDDBC3 sugar, #F29294 candy pink, #D82E30 cane red, #9F0216 christmas red.
// The default blue / indigo / violet / gray scales are remapped to this palette, so classes like
// text-blue-300 or bg-blue-500 in the code render in candy pink and ribbon green.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        space: { 950: '#3F000A', 900: '#9F0216', 800: '#7A0112' },
        accent: { DEFAULT: '#0DA35E', light: '#EDDBC3', glow: '#12B86B' },
        blue: {
          100: '#FFF6EA', 200: '#EDDBC3', 300: '#F5B1B2', 400: '#F29294', 500: '#0DA35E',
          600: '#0B8A4F', 700: '#076B3D', 800: '#7A0112', 900: '#5E010E', 950: '#3F000A',
        },
        indigo: {
          300: '#F5B1B2', 400: '#F29294', 500: '#E0494B', 600: '#D82E30', 700: '#B3202A',
          800: '#7A0112', 900: '#5E010E',
        },
        violet: {
          200: '#F7D6C9', 300: '#F5B1B2', 400: '#F29294', 500: '#D82E30', 600: '#B3202A',
          700: '#9F0216', 900: '#5E010E',
        },
        emerald: {
          300: '#7FE0AE', 400: '#2FC17C', 500: '#0DA35E',
        },
        gray: {
          200: '#FBF1E3', 300: '#EDDBC3', 400: '#E8C9C4', 500: '#DDB0B1', 600: '#C98A90',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glow: '0 10px 30px -8px rgba(13, 163, 94, 0.55)',
      },
    },
  },
  plugins: [],
}

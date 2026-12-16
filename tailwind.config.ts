import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,js,ts}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Theme-aware: values live in assets/css/main.css
        page: 'rgb(var(--page) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        mango: {
          red: '#E63946',
          orange: '#F77F00',
          yellow: '#FCBF49',
          green: '#2A9D8F',
          dark: '#1A1A2E',
        },
      },
      backgroundImage: {
        'mango-gradient': 'linear-gradient(135deg, #E63946 0%, #F77F00 35%, #FCBF49 65%, #2A9D8F 100%)',
        'mango-sunrise': 'linear-gradient(100deg, #F99226 0%, #FCBF49 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config

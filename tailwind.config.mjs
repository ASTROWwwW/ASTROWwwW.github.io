/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0710',
        surface: '#14101f',
        'surface-2': '#1b1530',
        border: '#2a2142',
        ink: '#ECEAF3',
        muted: '#a79cbf',
        brand: {
          DEFAULT: '#8b5cf6',
          light: '#a78bfa',
          dark: '#6d28d9'
        }
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif'
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'Liberation Mono',
          'monospace'
        ]
      },
      maxWidth: {
        content: '72rem'
      }
    }
  },
  plugins: []
};

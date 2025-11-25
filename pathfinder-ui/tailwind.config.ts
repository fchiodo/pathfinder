import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#ffffff',
      primary: '#45FFB4',
      secondary: '#6AE1FF',
      'background-dark': '#050A0F',
      'surface-dark': '#0E1720',
      'text-primary': '#E1E3E6',
      'text-secondary': '#9abcae',
      'background-light': '#ffffff',
      'surface-light': '#F5F5F5',
      'text-primary-light': '#1a1a1a',
      'text-secondary-light': '#666666',
    },
    fontFamily: {
      display: ['Inter', 'sans-serif'],
    },
    borderRadius: {
      DEFAULT: '0.75rem',
      lg: '1rem',
      xl: '1.5rem',
      full: '9999px',
      md: '0.5rem',
    },
    extend: {},
  },
  plugins: [],
}

export default config

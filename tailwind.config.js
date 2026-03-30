/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Navy palette - for dark mode backgrounds and light mode headers
        navy: {
          50: '#e7edf4',
          100: '#c4d1e3',
          200: '#9db4d1',
          300: '#7697be',
          400: '#5981b0',
          500: '#3c6ba2',
          600: '#355e93',
          700: '#2d4f7f',
          800: '#112240',  // Component background (dark)
          900: '#0a192f',  // Main dark background
          950: '#061022',
        },
        // Orange accent - for buttons, highlights, CTAs
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',  // Primary accent
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        // Primary (kept for backwards compatibility)
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundColor: {
        'light': '#ffffff',
        'light-secondary': '#f8fafc',
        'dark': '#0a192f',
        'dark-secondary': '#112240',
      },
      textColor: {
        'light-primary': '#1e293b',
        'light-secondary': '#475569',
        'dark-primary': '#e2e8f0',
        'dark-secondary': '#94a3b8',
      },
    },
  },
  plugins: [],
}

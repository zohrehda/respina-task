const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: token('primary'), dark: token('primary-dark') },
        error: token('error'),
        success: token('success'),
        warning: token('warning'),
      },
    },
  },
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    '*.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        'artistic': ['Alex Brush', 'cursive'],
        // Tailwind 3.3 default; since 3.4 the default is shorter and relies on system-ui
        'sans': ['ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', '"Noto Sans"', 'sans-serif', '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"']
      }
    },
  },
  plugins: [],
}
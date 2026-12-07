/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warna utama toko. Ubah di sini untuk mengganti tema seluruh website.
        primary: {
          DEFAULT: '#3b3fb5',
          dark: '#2f3294',
          soft: '#eef0ff',
        },
        accent: '#d9a93f',
        // Warna panel admin (back office)
        bo: {
          side: '#1e2a44',
          sideHover: '#2a3858',
          bg: '#f4f6fa',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

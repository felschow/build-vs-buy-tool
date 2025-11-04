/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'provectus-blue': '#0047AB',
        'provectus-navy': '#001F3F',
        'provectus-light-blue': '#4A90E2',
        'provectus-gray': '#6B7280',
        'provectus-light-gray': '#F3F4F6',
        'success-green': '#10B981',
        'warning-orange': '#F59E0B',
        'info-blue': '#3B82F6',
      },
    },
  },
  plugins: [],
}

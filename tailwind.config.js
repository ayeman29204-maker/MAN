/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gate: {
          900: '#070b14',
          800: '#0f172a',
          700: '#1e293b',
          accent: '#06b6d4',
          glow: '#22d3ee',
        },
      },
    },
  },
  plugins: [],
}
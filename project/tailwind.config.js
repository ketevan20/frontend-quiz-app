// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',  // ← This enables class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // Adjust based on your project structure
  ],
  theme: {
    extend: {
      // You can add custom styles here
      colors: {
        // Example custom color
        'custom-dark': '#1a1a2e',
      },
      spacing: {
        // Example custom spacing
        '290': '290px',
      }
    },
  },
  plugins: [],
}
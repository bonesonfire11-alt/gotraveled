/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Premium editorial travel palette
        ink: '#0C1B2A',           // deep ocean navy - text, dark sections
        primary: '#0F4C81',       // deep premium azure
        secondary: '#2E6DA4',     // softer azure
        accent: '#D98E32',        // warm amber gold
        cream: '#FAF8F4',         // ivory page background
        sand: '#F1EDE4',          // warm beige section background
        success: '#2E7D5B',
        warning: '#D98E32',
        info: '#2E6DA4',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #0F4C81 0%, #2E6DA4 100%)',
        'gradient-accent': 'linear-gradient(135deg, #0C1B2A 0%, #0F4C81 100%)',
      },
    },
  },
  plugins: [],
};

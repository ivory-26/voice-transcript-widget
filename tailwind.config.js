/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Stack Sans Notch"', 'sans-serif'],
        cursive: ['"Caveat"', 'cursive'],
      },
      colors: {
        border: "var(--border-color)",
        background: "var(--bg-color)",
        surface: "var(--surface-color)",
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        accent: "var(--accent-color)",
        "accent-glow": "rgba(34, 211, 238, 0.15)"
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
      }
    }
  },
  plugins: [],
}

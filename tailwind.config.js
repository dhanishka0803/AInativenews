/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        et: {
          red: "#E8001D",
          dark: "#0A0E1A",
          navy: "#0D1B2A",
          card: "#111827",
          border: "#1F2937",
          accent: "#F59E0B",
          green: "#10B981",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

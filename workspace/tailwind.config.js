/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        neon: {
          purple: "#B026FF",
          blue: "#00F0FF",
          pink: "#FF2A85",
        },
        dark: {
          DEFAULT: "#121212",
          card: "rgba(30, 30, 30, 0.6)",
        }
      },
      boxShadow: {
        'neon-purple': '0 0 10px #B026FF, 0 0 20px #B026FF',
        'neon-blue': '0 0 10px #00F0FF, 0 0 20px #00F0FF',
        'neon-pink': '0 0 10px #FF2A85, 0 0 20px #FF2A85',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 1.2s ease-in-out infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { height: '10px' },
          '50%': { height: '24px' },
        }
      }
    },
  },
  plugins: [],
};

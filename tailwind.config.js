/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#2563EB',
          secondary: '#1E3A8A',
        },
        dark: {
          bg: '#0B1120',
          card: '#111827',
          sidebar: '#0F172A',
          input: '#1E293B',
        },
        text: {
          main: '#E2E8F0',
          muted: '#94A3B8',
        },
        status: {
          available: '#10B981', // Green
          occupied: '#EF4444', // Red
          cleaning: '#EAB308', // Yellow
          maintenance: '#F97316', // Orange
          reserved: '#3B82F6', // Blue
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        'glow': '0 0 15px rgba(37, 99, 235, 0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}

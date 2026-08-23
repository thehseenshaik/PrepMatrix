/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          bg: '#F8FAFC',        // Clean cool-white background
          card: '#FFFFFF',      // White surfaces
          sidebar: '#F1F5F9',
          border: '#E2E8F0',    // Crisp border
          subtle: '#F1F5F9',
          hover: '#F8FAFC',
        },
        charcoal: {
          DEFAULT: '#0F172A',  // Deep charcoal (Slate 900)
          muted: '#334155',    // Body text (Slate 700)
          light: '#64748B',    // Subtext (Slate 500)
          faint: '#94A3B8',    // Muted detail (Slate 400)
        },
        skyAccent: {
          50: '#F0F9FF',
          100: '#E0F2FE',       // Sky atmospheric tint
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',       // Sky Blue Primary Accent
          500: '#0EA5E9',       // Interactive Sky Blue
          600: '#0284C7',
          700: '#0369A1',
        },
        indigoAccent: {
          50: '#EEF2FF',        // Soft Indigo/Lavender
          100: '#E0E7FF',
          200: '#C7D2FE',
          500: '#6366F1',       // Restrained Secondary Accent
          600: '#4F46E5',
        },
        emeraldAccent: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          500: '#10B981',
        }
      },
      fontFamily: {
        heading: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'soft': '0 4px 20px -4px rgba(15, 23, 42, 0.03), 0 2px 6px -2px rgba(14, 165, 233, 0.02)',
        'soft-hover': '0 12px 32px -8px rgba(15, 23, 42, 0.07), 0 4px 12px -3px rgba(14, 165, 233, 0.1)',
        'sky-glow': '0 0 16px rgba(56, 189, 248, 0.25)',
        'sky-pill': '0 2px 10px -2px rgba(14, 165, 233, 0.3)',
      },
      keyframes: {
        'draw-line': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' }
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(0.96)' }
        }
      },
      animation: {
        'draw': 'draw-line 3s ease-out forwards',
        'fade-up': 'fade-up 0.4s ease-out forwards',
        'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}

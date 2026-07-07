export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-bg)',
        surface: {
          DEFAULT: 'var(--color-surface)',
          muted: 'var(--color-surface-muted)',
          elevated: 'var(--color-surface-elevated)',
          inverse: 'var(--color-surface-inverse)',
          'inverse-card': 'var(--color-surface-inverse-card)',
        },
        foreground: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
          subtle: 'var(--color-text-subtle)',
          inverse: 'var(--color-text-on-inverse)',
          'inverse-muted': 'var(--color-text-on-inverse-muted)',
        },
        primary: {
          DEFAULT: 'var(--color-primary)',
          soft: 'var(--color-primary-soft)',
          bg: 'var(--color-primary-bg)',
          '50': '#edf9ff',
          '100': '#d6f0ff',
          '200': '#b5e7ff',
          '300': '#83d9ff',
          '400': '#48c2ff',
          '500': '#1ea1ff',
          '600': '#0682ff',
          '700': '#006eff',
          '800': '#0854c5',
          '900': '#0d4a9b',
          '950': '#0e2d5d',
        },
        accent: {
          success: 'var(--color-accent-success)',
        },
        link: {
          DEFAULT: 'var(--color-link)',
          hover: 'var(--color-link-hover)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
        },
        'nav-hover': 'var(--color-nav-hover)',
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      boxShadow: {
        'theme-sm': 'var(--shadow-sm)',
        'theme-md': 'var(--shadow-md)',
        'theme-xl': 'var(--shadow-xl)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

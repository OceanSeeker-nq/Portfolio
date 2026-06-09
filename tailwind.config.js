/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,vue,ts,mdx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        accent: 'var(--color-accent)',
        'accent-hover': 'var(--color-accent-hover)',
        'bg-secondary': 'var(--color-bg-secondary)',
        border: 'var(--color-border)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-tertiary': 'var(--color-text-tertiary)',
        success: 'var(--color-success)',
        error: 'var(--color-error)',
        warning: 'var(--color-warning)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        cjk: ['Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
      spacing: {
        4: 'var(--space-4)', 8: 'var(--space-8)', 12: 'var(--space-12)',
        16: 'var(--space-16)', 24: 'var(--space-24)', 32: 'var(--space-32)',
        48: 'var(--space-48)', 64: 'var(--space-64)', 80: 'var(--space-80)',
        96: 'var(--space-96)', 128: 'var(--space-128)', 192: 'var(--space-192)',
        256: 'var(--space-256)',
      },
      maxWidth: {
        content: 'var(--content-max)',
        text: 'var(--content-text)',
      },
    },
  },
  plugins: [],
};

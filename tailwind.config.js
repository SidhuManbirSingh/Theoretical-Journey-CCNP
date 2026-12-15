/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        surface: 'var(--surface)',
        code: 'var(--code)',
        line: 'var(--line)',
        ink: 'var(--ink)',
        prose: 'var(--prose)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        'accent-tint': 'var(--accent-tint)',
        highlight: 'var(--highlight)',
        'highlight-tint': 'var(--highlight-tint)',
        ok: 'var(--ok)',
        'ok-tint': 'var(--ok-tint)',
        bad: 'var(--bad)',
        'bad-tint': 'var(--bad-tint)',
        'syn-prompt': 'var(--syn-prompt)',
        'syn-kw': 'var(--syn-kw)',
        'syn-ip': 'var(--syn-ip)',
        'syn-comment': 'var(--syn-comment)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
    boxShadow: {
      none: 'none',
    },
  },
  plugins: [],
};

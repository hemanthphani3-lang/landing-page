import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        civic: {
          navy: '#123B69',
          'navy-deep': '#0A2544',
          blue: '#1769AA',
          'blue-soft': '#F0F6FC',
          'blue-border': '#D0E1F2',
          green: '#137A3F',
          'green-dark': '#0E5E2F',
          'green-soft': '#F1F8F2',
          'green-border': '#C8E6CE',
          ink: '#172B3A',
          muted: '#4B5B6D',
          line: '#DDE5EE',
          surface: '#F7F9FC',
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          '"Noto Sans Telugu"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        telugu: ['"Noto Sans Telugu"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        civic: '0 1px 3px rgba(18, 59, 105, 0.06), 0 10px 28px -12px rgba(18, 59, 105, 0.12)',
        'civic-hover':
          '0 4px 10px rgba(18, 59, 105, 0.08), 0 18px 36px -14px rgba(18, 59, 105, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;

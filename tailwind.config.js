/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#050810',
          900: '#0a0f1e',
          800: '#0f1629',
          700: '#151d35',
          600: '#1a2540',
        },
        glow: {
          blue: '#3b82f6',
          cyan: '#22d3ee',
          gold: '#fbbf24',
        },
        era: {
          dinosaurs: '#22c55e',
          humans: '#f97316',
          industrial: '#a855f7',
          space: '#3b82f6',
          future: '#06b6d4',
        },
      },
      fontFamily: {
        display: ['"Segoe UI"', 'system-ui', 'sans-serif'],
        body: ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        glow: '0 0 20px rgba(59, 130, 246, 0.3)',
        'glow-lg': '0 0 40px rgba(59, 130, 246, 0.4)',
        card: '0 4px 30px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};

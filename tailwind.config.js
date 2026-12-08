/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#172D29',
          light: '#315B4C',
          dark: '#0e1d1a',
        },
        sage: {
          DEFAULT: '#A9C9B2',
          light: '#c3dbca',
          dark: '#86a890',
        },
        mint: {
          DEFAULT: '#DCE9DD',
          light: '#edf4ee',
          dark: '#c4d7c6',
        },
        canvas: {
          DEFAULT: '#F5F3EB',
          dark: '#e8e5d8',
        },
        paper: '#FFFFFF',
        lilac: {
          DEFAULT: '#B8ADEA',
          light: '#d2caf4',
          dark: '#9d90d8',
        },
        peach: {
          DEFAULT: '#F1C8A8',
          light: '#f7dcbe',
          dark: '#e4b38d',
        },
        ink: {
          DEFAULT: '#25282A',
          muted: '#777E78',
        },
        clubBorder: 'rgba(23, 45, 41, 0.14)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.22, 1, .36, 1)',
        editorial: 'cubic-bezier(.2, .8, .2, 1)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.9', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
      },
    },
  },
  plugins: [],
}

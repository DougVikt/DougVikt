/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0d10',
          900: '#11141a',
          800: '#181c24',
          700: '#222835',
          600: '#2e3646',
        },
        brick: {
          red: '#e5484d',
          orange: '#f76b15',
          yellow: '#f5d90a',
          green: '#46a758',
          blue: '#0090ff',
          cyan: '#00bbc9',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        screen: ['Silkscreen', 'monospace'],
        pixelread: ['"Pixelify Sans"', 'monospace'],
        body: ['"Chakra Petch"', 'sans-serif'],
      },
      boxShadow: {
        brick: '4px 4px 0 0 #000000',
        'brick-sm': '2px 2px 0 0 #000000',
        'brick-lg': '8px 8px 0 0 #000000',
      },
      keyframes: {
        'drop-in': {
          '0%': { opacity: '0', transform: 'translateY(-48px)' },
          '60%': { opacity: '1', transform: 'translateY(6px)' },
          '80%': { transform: 'translateY(-2px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'drop-in': 'drop-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'float-slow': 'float-slow 5s ease-in-out infinite',
        blink: 'blink 1.1s step-end infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#00FF87',
          'green-dark': '#00C853',
          blue: '#00C2FF',
          'blue-dark': '#0077B6',
          black: '#080808',
          'gray-dark': '#111111',
          'gray-mid': '#1A1A1A',
          'gray-light': '#2A2A2A',
          white: '#F5F5F5',
        },
      },
      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '0.9' }],
        '9xl': ['8rem', { lineHeight: '0.9' }],
        '8xl': ['6rem', { lineHeight: '0.92' }],
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.4em',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #00FF87 0%, #00C2FF 100%)',
        'gradient-brand-r': 'linear-gradient(135deg, #00C2FF 0%, #00FF87 100%)',
        'gradient-dark': 'linear-gradient(180deg, #080808 0%, #111111 100%)',
      },
      animation: {
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'marquee': 'marquee 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

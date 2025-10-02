/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        text: 'hsl(0, 0%, 98%)',
        error: 'hsl(0, 84%, 60%)',
        accent: 'hsl(339, 82%, 58%)',
        border: 'hsl(240, 6%, 18%)',
        primary: 'hsl(262, 83%, 58%)',
        success: 'hsl(142, 76%, 46%)',
        surface: 'hsl(240, 8%, 8%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(240, 5%, 65%)',
        accentHover: 'hsl(339, 82%, 52%)',
        primaryHover: 'hsl(262, 83%, 52%)',
        surfaceElevated: 'hsl(240, 8%, 12%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240, 10%, 4%, 0.4)',
        'cardHover': '0 12px 32px hsla(240, 10%, 4%, 0.6)',
        'modal': '0 24px 64px hsla(240, 10%, 4%, 0.8)',
      },
      animation: {
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-10px) rotate(1deg)' },
          '66%': { transform: 'translateY(-5px) rotate(-1deg)' },
        },
      },
    },
  },
  plugins: [],
}
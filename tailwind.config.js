/** @type {import('tailwindcss').Config} */
// Palette values were sampled directly from docs/design.png.
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A5EE8',
          pressed: '#0A4BB8',
          tint: '#E8F0FE',
          foreground: '#FFFFFF',
        },
        heading: '#0B0B0F',
        body: '#3C3C43',
        muted: {
          DEFAULT: '#8A8A8E',
          foreground: '#6B6B70',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          sunken: '#F9F9F9',
          field: '#F2F3F5',
          chip: '#EFEFF1',
        },
        line: '#E8E8EC',
        online: '#22C55E',
        danger: '#FF3B30',
      },
      fontFamily: {
        inter: ['Inter_400Regular'],
        'inter-medium': ['Inter_500Medium'],
        'inter-semibold': ['Inter_600SemiBold'],
        'inter-bold': ['Inter_700Bold'],
      },
      borderRadius: {
        field: '14px',
        card: '20px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

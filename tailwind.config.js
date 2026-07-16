/** @type {import('tailwindcss').Config} */
// Apple system palette, per docs/updated-design.png.
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Accent is reserved for interactive elements only — never decoration.
        accent: {
          DEFAULT: '#007AFF',
          foreground: '#FFFFFF',
        },
        label: {
          DEFAULT: '#1D1D1F',
          secondary: '#6E6E73',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          grouped: '#F5F5F7',
        },
        separator: '#D2D2D7',
        success: '#34C759',
        error: '#FF3B30',
      },
      fontFamily: {
        inter: ['Inter_400Regular'],
        'inter-medium': ['Inter_500Medium'],
        'inter-semibold': ['Inter_600SemiBold'],
        'inter-bold': ['Inter_700Bold'],
      },
      // 8pt grid.
      borderRadius: {
        field: '10px',
        card: '16px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

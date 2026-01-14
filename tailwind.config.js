module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Trustworthy Calm
        primary: {
          DEFAULT: "#4A90A4", // custom teal
          50: "#EEF6F8", // lightest teal
          100: "#D4E9EF", // very light teal
          200: "#A9D3DF", // light teal
          300: "#7EBDCF", // medium-light teal
          400: "#64A9BE", // medium teal
          500: "#4A90A4", // base primary
          600: "#3B7383", // dark teal
          700: "#2C5662", // darker teal
          800: "#1E3A42", // very dark teal
          900: "#0F1D21", // darkest teal
        },
        // Secondary Colors - Nurturing Growth
        secondary: {
          DEFAULT: "#7BB3A0", // custom green
          50: "#F0F8F5", // lightest green
          100: "#D9EEE6", // very light green
          200: "#B3DDCD", // light green
          300: "#9DCBB9", // medium-light green
          400: "#8CC2AD", // medium green
          500: "#7BB3A0", // base secondary
          600: "#628F80", // dark green
          700: "#4A6B60", // darker green
          800: "#314840", // very dark green
          900: "#192420", // darkest green
        },
        // Accent Colors - Warm Encouragement
        accent: {
          DEFAULT: "#F4A261", // custom orange
          50: "#FEF6F0", // lightest orange
          100: "#FCE8D8", // very light orange
          200: "#F9D1B1", // light orange
          300: "#F7BA89", // medium-light orange
          400: "#F5AE75", // medium orange
          500: "#F4A261", // base accent
          600: "#C3824E", // dark orange
          700: "#92613A", // darker orange
          800: "#624127", // very dark orange
          900: "#312013", // darkest orange
        },
        // Background Colors
        background: "#FEFEFE", // near white
        surface: {
          DEFAULT: "#F8F9FA", // light gray
          hover: "#F1F3F5", // surface hover
        },
        // Text Colors
        text: {
          primary: "#2C3E50", // dark blue-gray
          secondary: "#6C757D", // medium gray
          tertiary: "#ADB5BD", // light gray
          inverse: "#FFFFFF", // white
        },
        // Semantic Colors
        success: {
          DEFAULT: "#52C41A", // green-500
          light: "#B7EB8F", // green-300
          dark: "#389E0D", // green-700
        },
        warning: {
          DEFAULT: "#FAAD14", // yellow-500
          light: "#FFE58F", // yellow-300
          dark: "#D48806", // yellow-700
        },
        error: {
          DEFAULT: "#FF4D4F", // red-500
          light: "#FFA39E", // red-300
          dark: "#CF1322", // red-700
        },
        // Border Colors
        border: {
          DEFAULT: "#E9ECEF", // gray-200
          light: "#F1F3F5", // very light
          dark: "#DEE2E6", // gray-300
        },
      },
      fontFamily: {
        headline: ['Crimson Text', 'serif'],
        body: ['Source Sans 3', 'sans-serif'],
        cta: ['Nunito Sans', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(74, 144, 164, 0.08)',
        medium: '0 6px 24px rgba(74, 144, 164, 0.10)',
        deep: '0 8px 32px rgba(74, 144, 164, 0.12)',
        hover: '0 12px 40px rgba(74, 144, 164, 0.15)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'out': 'ease-out',
      },
      animation: {
        'fade-in': 'fadeIn 400ms ease-out',
        'slide-up': 'slideUp 400ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
    },
  },
  plugins: [],
}
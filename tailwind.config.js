module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-in-out',
        'slide-down': 'slideDown 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      },
    },
  },
  plugins: [],
}


// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'float-bob-x': 'floatBobX 4s ease-in-out infinite',
        'float-bob-x-reverse': 'floatBobXReverse 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        floatBobX: {
          '0%': {
            transform: 'translateX(0) translateY(0)'
          },
          '50%': {
            transform: 'translateX(-10px) translateY(-10px)'
          },
          '100%': {
            transform: 'translateX(0) translateY(0)'
          }
        },
        floatBobXReverse: {
          '0%': {
            transform: 'translateX(0) translateY(0)'
          },
          '50%': {
            transform: 'translateX(10px) translateY(10px)'
          },
          '100%': {
            transform: 'translateX(0) translateY(0)'
          }
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
          },
          '50%': {
            boxShadow: '0 0 30px rgba(59, 130, 246, 0.8)'
          }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}

// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // You can define your theme colors here
        primary: '#2a2a2a', // Example theme color
        secondary: '#f5a623', // Example accent color
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      // Custom animation delays
      animationDelay: {
        '300': '0.3s',
        '500': '0.5s',
      },
    },
  },
  plugins: [
    // Plugin for animation delays
    function({ addUtilities, theme }) {
      const delays = theme('animationDelay');
      const utilities = Object.entries(delays).map(([key, value]) => ({
        [`.animation-delay-${key}`]: {
          'animation-delay': value,
        },
      }));
      addUtilities(utilities);
    },
  ],
}

// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6', // Blue
        secondary: '#10b981', // Green
        accent: '#0b3130', // Dark green/teal
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
        'float-bob-x': 'floatBobX 6s ease-in-out infinite',
        'progress': 'progressBar 2.6s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        floatBobX: {
          '0%, 100%': {
            transform: 'translateX(0)',
          },
          '50%': {
            transform: 'translateX(10px)',
          },
        },
        progressBar: {
          '0%': {
            width: '0%',
            opacity: '0',
          },
          '100%': {
            opacity: '1',
          },
        },
      },
      animationDelay: {
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s',
        '600': '0.6s',
        '800': '0.8s',
        '1000': '1s',
      },
    },
  },
  plugins: [
    function({ addUtilities, theme }) {
      const delays = theme('animationDelay');
      const utilities = Object.entries(delays).map(([key, value]) => ({
        [`.animation-delay-${key}`]: {
          'animation-delay': value,
        },
      }));
      addUtilities(utilities);
    },
  ],
}

// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: '1rem',
      },
    },
  },
  plugins: [],
}
import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A3D62',
          50: '#E8F1F7',
          100: '#D1E3EF',
          200: '#A3C7DF',
          300: '#75ABCF',
          400: '#478FBF',
          500: '#0A3D62',
          600: '#083152',
          700: '#062542',
          800: '#041932',
          900: '#020D22',
        },
        secondary: {
          DEFAULT: '#1B4F72',
          50: '#EDF3F8',
          100: '#DBE7F1',
          200: '#B7CFE3',
          300: '#93B7D5',
          400: '#6F9FC7',
          500: '#1B4F72',
          600: '#165A6D',
          700: '#114562',
          800: '#0C3157',
          900: '#071D4C',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config

import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#fff7ed', card: '#ffffff', card2: '#fff1e6',
        brand: { DEFAULT: '#e11d48', light: '#ff5a3c', dark: '#a4133c' },
        coral: { DEFAULT: '#ff5a3c', light: '#ff8a5c', dark: '#d9381e' },
        fiesta: { DEFAULT: '#a4133c', deep: '#7f1d2d', wine: '#5f1224' },
        sun: { DEFAULT: '#ffa51f', light: '#ffb703' },
        navy: { DEFAULT: '#7f1d2d', light: '#a4133c', deep: '#5f1224' },
        electric: { DEFAULT: '#e11d48', light: '#ff5a3c', dark: '#a4133c' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;

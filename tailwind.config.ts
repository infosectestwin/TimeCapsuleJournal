import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#f8f5f1',
        surface: '#ffffff',
        muted: '#7c7c8a',
        accent: '#7c6dff',
        accentSoft: '#e7e4ff'
      }
    }
  },
  plugins: []
};

export default config;

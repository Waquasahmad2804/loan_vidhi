/** PostCSS — required for Tailwind when using `next build --webpack` (e.g. Vercel). */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
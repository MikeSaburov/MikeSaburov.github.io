/**
 * Tailwind CSS 4 подключается к Next.js через PostCSS-плагин.
 * Отдельного tailwind.config.js больше не нужно: всё настраивается в globals.css.
 */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;

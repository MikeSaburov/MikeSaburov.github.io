import type { NextConfig } from "next";

/**
 * Сайт собирается в статику: `npm run build` кладёт готовые файлы в `out/`.
 * Это нужно для GitHub Pages — там нет Node.js, только раздача файлов.
 */
const nextConfig: NextConfig = {
  output: "export",
  // Статический экспорт не умеет оптимизировать картинки на лету.
  images: { unoptimized: true },
  // Каждая страница — папка со своим index.html: GitHub Pages отдаёт её
  // по адресу со слешем на конце (`/about/`), без этого ломаются прямые ссылки.
  trailingSlash: true,
};

export default nextConfig;

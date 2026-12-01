import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Страница не найдена",
  robots: { index: false, follow: false },
};

/**
 * Страница 404. При статическом экспорте Next.js собирает её в 404.html,
 * и GitHub Pages отдаёт её на любой несуществующий адрес.
 */
export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col items-start px-5 py-24 sm:px-6 sm:py-32">
        <p className="hud-label flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-accent-2" />
          ERR.NOT_FOUND // 404
        </p>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Такой страницы нет
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Адрес не найден. Возможно, ссылка устарела или в ней опечатка.
        </p>

        <pre className="mt-8 overflow-x-auto border border-line bg-term-bg px-4 py-3 font-mono text-[12px] text-term-fg">
          <span className="text-term-prompt">mike@ubuntu-node:~$ </span>
          <span className="text-term-cmd">curl -I /this-page</span>
          {"\n"}
          <span className="text-term-out">HTTP/1.1 404 Not Found</span>
        </pre>

        <Link href="/" className="btn-solid mt-8">
          На главную
        </Link>
      </main>
    </>
  );
}

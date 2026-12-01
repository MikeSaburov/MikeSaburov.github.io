"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/content";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Шапка: залипает сверху, подсвечивает текущий раздел через IntersectionObserver
 * и на узких экранах прячет навигацию в выпадающую панель.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#profile");

  // Подсветка активного раздела: следим, какой блок сейчас в середине экрана.
  useEffect(() => {
    const targets = nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      // Середина экрана: блок считается активным, когда пересекает центр
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6, 1] },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  // Закрытие мобильного меню по Escape
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        {/* Логотип в духе пути Linux.
            h-9 — минимальная область нажатия: ссылка не должна быть
            тоньше 24 px, иначе по ней трудно попасть пальцем. */}
        <a
          href="#profile"
          className="inline-flex h-9 items-center font-mono text-sm tracking-tight text-fg transition-colors hover:text-accent"
          aria-label="Михаил Сабуров — в начало страницы"
        >
          <span className="text-accent">~</span>/saburov
          <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-px animate-pulse bg-accent align-middle" />
        </a>

        {/* Навигация: только на широких экранах */}
        <nav aria-label="Разделы страницы" className="ml-auto hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-accent" : "text-muted hover:text-fg"
                }`}
              >
                {isActive && (
                  <span aria-hidden="true" className="mr-1.5 inline-block h-1 w-1 bg-accent align-middle" />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-3">
          <ThemeToggle />
          <a href="#contact" className="bracket-btn hidden sm:inline-flex">
            Связаться
          </a>

          {/* Кнопка мобильного меню */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Мобильная панель навигации */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Разделы страницы"
          className="border-t border-line bg-elev lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between border-b border-line py-3 font-mono text-xs uppercase tracking-[0.14em] last:border-0 ${
                    active === item.href ? "text-accent" : "text-muted"
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-[10px] opacity-50">
                    ↳
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

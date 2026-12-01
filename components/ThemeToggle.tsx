"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

/**
 * Переключатель темы.
 * Источник правды — атрибут data-theme на <html> (его выставляет скрипт
 * в <head> до отрисовки). Компонент только читает его при монтировании
 * и меняет по клику, сохраняя выбор в localStorage.
 *
 * Иконки обе отрендерены сразу, а видимостью управляет CSS по data-theme.
 * Так нет ни расхождения гидратации, ни мигания иконки.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // В приватном режиме localStorage может быть запрещён.
      // Тогда тема просто не сохранится до следующей загрузки — не критично.
    }
  }

  const label = theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
    >
      <Sun size={16} aria-hidden="true" className="theme-icon-sun" />
      <Moon size={16} aria-hidden="true" className="theme-icon-moon" />
    </button>
  );
}

"use client";

import { useEffect, useState } from "react";

/**
 * Отслеживает системную настройку «уменьшить движение».
 * Если она включена — анимации не запускаем, показываем готовый результат.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    function onChange(event: MediaQueryListEvent) {
      setReduced(event.matches);
    }

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

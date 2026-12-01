"use client";

import { useEffect, useRef } from "react";
import { parallaxMultiplier } from "@/lib/parallax";

/**
 * Фоновая координатная сетка, которая движется медленнее страницы.
 *
 * Это классический параллакс: контент прокручивается один к одному,
 * а сетка отстаёт примерно на треть. Такой слой не может ни с чем
 * столкнуться — он за контентом и не участвует в вёрстке.
 *
 * Движение — через transform на fixed-элементе, то есть на композиторе:
 * браузер не перерисовывает фон, а только сдвигает готовый слой.
 */
export function BackgroundGrid() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const multiplier = parallaxMultiplier();

    const update = () => {
      frame = 0;
      // Смещение берём по модулю шага сетки (64 px): рисунок повторяется,
      // поэтому шов не виден, а слой не уезжает на тысячи пикселей
      const shift = (window.scrollY * 0.28 * multiplier) % 64;
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="bg-grid">
      {/* Второй слой сетки — движется в обратную сторону для глубины */}
      <div className="grid-layer" />
    </div>
  );
}

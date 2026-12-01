"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { registerParallax } from "@/lib/parallax";

/**
 * Появление блока при прокрутке + параллакс.
 *
 * Два слоя, потому что два эффекта не должны делить один transform:
 *  - внешний div — параллакс (transform по прокрутке);
 *  - внутренний div — появление (opacity + подъём снизу).
 *
 * Движение при появлении взято по образцу js.wiki: 18 px вверх за 0,8 с
 * с плавным ускорением cubic-bezier(0.2, 0.7, 0.2, 1). Оно читается
 * как «блок встал на место», а не «блок проявился».
 *
 * Страховки:
 *  - по умолчанию блок видим, без JavaScript не пропадёт;
 *  - прячется только то, что при загрузке ниже экрана;
 *  - проверка идёт на каждом кадре прокрутки, работает и при якоре.
 *
 * Таймера-страховки здесь нет намеренно: раньше он показывал все блоки
 * через 4 секунды после загрузки, и всё, до чего пользователь доходил
 * позже, появлялось уже без анимации.
 */
export function Reveal({
  children,
  delay = 0,
  parallax = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  /** Скорость параллакса: 0 — выключен, 0.03 — еле заметно, 0.06 — ощутимо */
  parallax?: number;
  className?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  // Параллакс — на внешнем слое
  useEffect(() => {
    const el = outerRef.current;
    if (!el || !parallax) return;
    return registerParallax(el, parallax);
  }, [parallax]);

  // Появление — на внутреннем слое
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.classList.add("is-hidden");

    let done = false;
    let ticked = false;

    const show = () => {
      if (done) return;
      done = true;
      el.classList.remove("is-hidden");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", check);
    };

    const check = () => {
      if (done) return;
      if (el.getBoundingClientRect().top < window.innerHeight - 60) show();
    };

    function onScroll() {
      if (ticked) return;
      ticked = true;
      window.requestAnimationFrame(() => {
        ticked = false;
        check();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", check);

    // Проверяем сразу: если браузер восстановил прокрутку после перезагрузки,
    // блок может уже быть на экране
    check();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", check);
    };
  }, []);

  return (
    <div ref={outerRef} className={className}>
      <div
        ref={innerRef}
        data-reveal
        className="h-full"
        style={{ transitionDelay: delay ? `${delay}s` : undefined }}
      >
        {children}
      </div>
    </div>
  );
}

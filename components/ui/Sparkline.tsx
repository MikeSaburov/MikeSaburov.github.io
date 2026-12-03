"use client";

import { useEffect, useRef } from "react";

/**
 * График нагрузки на SVG.
 *
 * Анимация «прочерчивания» сделана на CSS-переходе stroke-dashoffset,
 * а не покадрово в JS. Переход считается по времени и всегда доходит
 * до конечного состояния, даже если браузер пропустил кадры.
 *
 * Как это устроено:
 *  1. По умолчанию (и без JavaScript) линия нарисована целиком.
 *  2. При монтировании, если график ещё ниже экрана, добавляется класс
 *     is-armed — линия прячется без анимации.
 *  3. Когда блок попадает в зону видимости, класс снимается: начинается
 *     переход к полной линии.
 *  4. Дальше линия перерисовывается бесконечно раз в 3 секунды: маска
 *     мгновенно закрывается и снова открывается переходом.
 */
export function Sparkline({
  series,
  min,
  max,
  unit,
  ariaLabel,
}: {
  series: readonly number[];
  min: number;
  max: number;
  unit: string;
  ariaLabel: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Системная настройка «уменьшить движение»: не прячем линию вовсе
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let loop = 0;

    // Раз в 3 секунды: маска закрывается мгновенно и открывается переходом
    const startLoop = () => {
      if (loop) return;
      loop = window.setInterval(() => {
        svg.classList.add("is-armed");
        // Принудительный пересчёт стилей, иначе браузер склеит два изменения
        void svg.getBoundingClientRect();
        svg.classList.remove("is-armed");
      }, 3000);
    };

    // Если график уже на экране при загрузке — сразу запускаем цикл,
    // без прятания, чтобы линия не мигнула
    if (svg.getBoundingClientRect().top < window.innerHeight) {
      startLoop();
      return () => {
        if (loop) window.clearInterval(loop);
      };
    }

    svg.classList.add("is-armed");

    const reveal = () => {
      svg.classList.remove("is-armed");
      observer.disconnect();
      startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal();
      },
      { threshold: 0.2 },
    );
    observer.observe(svg);

    const fallback = window.setTimeout(reveal, 4000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      if (loop) window.clearInterval(loop);
    };
  }, []);

  const W = 320;
  const H = 92;
  const padX = 1.5;
  const padY = 6;

  const step = (W - padX * 2) / (series.length - 1);
  const toX = (index: number) => padX + index * step;
  const toY = (value: number) =>
    H - padY - ((value - min) / (max - min)) * (H - padY * 2);

  const line = series
    .map((value, index) => {
      const command = index === 0 ? "M" : "L";
      return `${command}${toX(index).toFixed(1)},${toY(value).toFixed(1)}`;
    })
    .join(" ");

  const area = `${line} L${(W - padX).toFixed(1)},${H - padY} L${padX},${H - padY} Z`;

  const lastValue = series[series.length - 1];
  const lastX = toX(series.length - 1);
  const lastY = toY(lastValue);

  return (
    <div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height="92"
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel}
        className="chart overflow-visible"
      >
        <defs>
          <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Горизонтальная сетка */}
        {[0.25, 0.5, 0.75].map((fraction) => (
          <line
            key={fraction}
            x1={0}
            x2={W}
            y1={padY + (H - padY * 2) * fraction}
            y2={padY + (H - padY * 2) * fraction}
            stroke="var(--line)"
            strokeWidth="1"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/*
          Раскрытие слева направо делается клип-маской по группе.
          В конечном состоянии маска открыта целиком, поэтому линия
          физически не может остаться недорисованной — в отличие от
          расчёта длины штриха, который вёлся по-разному в браузерах.
        */}
        <g className="chart-reveal">
          <path className="chart-area" d={area} fill="url(#chart-fill)" />

          <path
            className="chart-line"
            d={line}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Последний замер */}
          <circle cx={lastX} cy={lastY} r="2.6" fill="var(--accent)" />
          <circle cx={lastX} cy={lastY} r="6.5" fill="var(--accent)" opacity="0.16" />
        </g>
      </svg>

      <div className="mt-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <span>-24 ч</span>
        <span className="text-fg">
          {lastValue}
          {unit}
        </span>
        <span>сейчас</span>
      </div>
    </div>
  );
}

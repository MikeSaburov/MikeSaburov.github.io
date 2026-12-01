"use client";

import { Reveal } from "./Reveal";

/**
 * Заголовок раздела: техническая метка, название и пояснение.
 * К заголовкам добавлен лёгкий параллакс — они плывут чуть быстрее
 * карточек, из-за чего раздел читается объёмнее.
 */
export function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal parallax={0.08} className="mb-12 max-w-2xl sm:mb-14">
      <p className="hud-label flex items-center gap-2">
        <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        {label}
      </p>
      <h2 className="mt-3 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
    </Reveal>
  );
}

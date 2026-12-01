import { stack } from "@/lib/content";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/**
 * Стек: четыре модуля, в каждом — короткое пояснение и набор тегов.
 * Теги моноширинные: так они читаются как конфигурация, а не как реклама.
 */
export function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
      <SectionHeading
        label={stack.label}
        title={stack.title}
        description={stack.description}
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:gap-7">
        {stack.modules.map((module, index) => (
          <Reveal key={module.id} delay={index * 0.05} parallax={0.05} className="h-full">
            <article className="hud h-full p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="hud-label">{module.id}</span>
                <span aria-hidden="true" className="font-mono text-[10px] text-line-strong">
                  0{index + 1}/04
                </span>
              </div>

              <h3 className="mt-2 text-base font-semibold text-fg sm:text-lg">
                {module.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{module.summary}</p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {module.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-wide text-fg/75"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

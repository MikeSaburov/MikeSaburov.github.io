import { experience } from "@/lib/content";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/**
 * Опыт работы в виде системного лога: слева — код записи и период,
 * справа — компания, роль и что делал. Годится и на телефоне:
 * левая колонка просто становится строкой над текстом.
 */
export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
      <SectionHeading
        label={experience.label}
        title={experience.title}
        description={experience.description}
      />

      <ol className="space-y-5 lg:space-y-6">
        {experience.items.map((job, index) => (
          <Reveal key={job.id} delay={index * 0.05} parallax={0.03}>
            <li>
              <article className="hud grid gap-4 p-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6 sm:p-6">
                {/* Левая колонка: код записи и период */}
                <div className="flex items-baseline gap-3 sm:block">
                  <p className="hud-label">{job.id}</p>
                  <p className="font-mono text-[11px] text-muted sm:mt-2">{job.period}</p>
                  <p className="font-mono text-[10px] text-muted/70 sm:mt-1">{job.duration}</p>

                  {job.current && (
                    <p className="flex items-center gap-1.5 sm:mt-2">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent-2">
                        текущее
                      </span>
                    </p>
                  )}
                </div>

                {/* Правая колонка: содержание */}
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-fg sm:text-lg">{job.company}</h3>
                  <p className="mt-0.5 text-[13px] font-medium text-accent">{job.role}</p>

                  <ul className="mt-3 space-y-1.5">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-[13px] leading-relaxed text-fg/85 sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.5em] h-1 w-1 shrink-0 bg-accent/70"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

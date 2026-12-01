import { projects } from "@/lib/content";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/**
 * Проекты: две крупные карточки. Схема цепочки внизу каждой карточки
 * показывает, что за «работает» стоит путь запроса, а не скриншот.
 */
export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
      <SectionHeading
        label={projects.label}
        title={projects.title}
        description={projects.description}
      />

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        {projects.items.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.07} parallax={0.06} className="h-full">
            <article className="hud flex h-full flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="hud-label">{project.id}</span>
                <span className="flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-2.5 py-1">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent-2">
                    {project.status}
                  </span>
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold text-fg sm:text-xl">{project.name}</h3>
              <p className="mt-0.5 font-mono text-[11px] text-accent">{project.host}</p>

              <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

              <ul className="mt-4 space-y-1.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-fg/85">
                    <span aria-hidden="true" className="mt-[0.45em] h-1 w-1 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                {/* Путь запроса: что происходит на самом деле */}
                <p className="border border-line bg-elev-2 px-3 py-2 font-mono text-[10px] leading-relaxed text-muted">
                  {project.chain}
                </p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-wide text-fg/75"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

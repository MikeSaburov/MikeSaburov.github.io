import { existsSync } from "node:fs";
import path from "node:path";
import { Download, Mail } from "lucide-react";
import { hero, site } from "@/lib/content";
import { AvatarFrame } from "./AvatarFrame";
import { Reveal } from "./ui/Reveal";
import { Terminal } from "./Terminal";
import { GithubIcon } from "./ui/GithubIcon";

/**
 * Первый экран: слева профиль и действия, справа — терминал.
 *
 * На телефоне колонки не ужимаются бок о бок: портрет уходит отдельной
 * строкой сверху, текст получает всю ширину, кнопки растягиваются
 * на всю ширину — по ним легко попасть пальцем.
 */
export function Hero() {
  const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

  return (
    <section id="profile" className="mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-6 sm:pt-10 lg:pt-16">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-start lg:gap-14">
        {/* Левая колонка */}
        <div>
          <div className="sm:flex sm:items-start sm:gap-6">
            <Reveal parallax={0.06} className="shrink-0">
              <div className="rise-in">
                <AvatarFrame />
              </div>
            </Reveal>

            <div className="mt-6 min-w-0 sm:mt-0 sm:pt-1">
              <p className="hud-label">SYS.ID // 01 — профиль</p>
              <h1 className="rise-in mt-3 text-[2.1rem] font-semibold leading-[1.03] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
                {site.name}
              </h1>
              <p className="rise-in mt-3 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] bg-clip-text font-mono text-[11px] leading-relaxed tracking-[0.06em] text-transparent uppercase sm:text-xs">
                {site.title}
              </p>
            </div>
          </div>

          <p className="rise-in mt-8 max-w-xl text-sm leading-relaxed text-muted sm:mt-7 sm:text-base" style={{ animationDelay: "0.12s" }}>
            {site.tagline}
          </p>

          <p className="rise-in mt-4 max-w-xl text-[0.95rem] leading-[1.7] text-fg/90 sm:text-lg sm:leading-relaxed" style={{ animationDelay: "0.18s" }}>
            {hero.offer}
          </p>

          <div className="rise-in mt-8 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center" style={{ animationDelay: "0.24s" }}>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Вакансия: инфраструктура / DevOps")}`}
              className="btn-solid w-full sm:w-auto"
            >
              <Mail size={16} aria-hidden="true" />
              Написать на почту
            </a>

            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full sm:w-auto"
            >
              <GithubIcon size={16} />
              GitHub
            </a>

            {hasResume && (
              <a href={site.resumeUrl} download className="btn-ghost w-full sm:w-auto">
                <Download size={16} aria-hidden="true" />
                Резюме (PDF)
              </a>
            )}
          </div>

          {/* Быстрые факты */}
          <dl className="rise-in mt-9 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-3" style={{ animationDelay: "0.3s" }}>
            {hero.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-mono text-xs text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Правая колонка */}
        <div className="lg:pt-1">
          <Reveal parallax={0.03}>
            <div className="rise-in" style={{ animationDelay: "0.16s" }}>
              <Terminal />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

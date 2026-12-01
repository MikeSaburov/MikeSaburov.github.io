import { existsSync } from "node:fs";
import path from "node:path";
import { Download, Mail } from "lucide-react";
import { contacts, site } from "@/lib/content";
import { CopyEmail } from "./CopyEmail";
import { GithubIcon } from "./ui/GithubIcon";
import { SectionHeading } from "./ui/SectionHeading";

/**
 * Контакты: основной канал — почта, рядом GitHub и резюме.
 * Кнопка PDF показывается только при наличии файла в public/.
 */
export function Contacts() {
  const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
      <SectionHeading
        label={contacts.label}
        title={contacts.title}
        description={contacts.description}
      />

      <div className="hud p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
          <div>
            <p className="hud-label">EMAIL</p>
            <CopyEmail email={site.email} />
          </div>

          <div className="sm:text-right">
            <p className="hud-label">GITHUB</p>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 font-mono text-sm text-fg transition-colors hover:text-accent"
            >
              <GithubIcon size={15} />
              {site.githubLabel}
            </a>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap sm:items-center">
          <a href={`mailto:${site.email}`} className="btn-solid w-full sm:w-auto">
            <Mail size={16} aria-hidden="true" />
            Написать
          </a>

          {hasResume && (
            <a href={site.resumeUrl} download className="btn-ghost w-full sm:w-auto">
              <Download size={16} aria-hidden="true" />
              Резюме в PDF
            </a>
          )}
        </div>

        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {contacts.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {fact.label}
              </dt>
              <dd className="mt-1 font-mono text-[11px] text-fg">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

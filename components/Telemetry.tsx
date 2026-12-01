import { telemetry } from "@/lib/content";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { Sparkline } from "./ui/Sparkline";

/**
 * Блок «Телеметрия»: карточки узлов и график нагрузки.
 * Значения статические — рядом стоит честная пометка «демо-данные».
 */
export function Telemetry() {
  return (
    <section id="telemetry" className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
      <SectionHeading
        label={telemetry.label}
        title={telemetry.title}
        description={telemetry.description}
      />

      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
        {/* Узлы */}
        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {telemetry.nodes.map((node, index) => (
            <Reveal key={node.id} delay={index * 0.06} parallax={0.04} className="h-full">
              <div className="hud h-full p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="hud-label">{node.id}</span>
                  <span className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent-2"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-2">
                      online
                    </span>
                  </span>
                </div>

                <p className="mt-3 text-sm font-medium text-fg">{node.name}</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">{node.detail}</p>
                <p className="mt-3 font-mono text-lg text-fg">{node.value}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* График и проверки */}
        <Reveal delay={0.1} parallax={0.04}>
          <div className="hud h-full p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="hud-label">{telemetry.chart.label}</p>
                <h3 className="mt-1 text-sm font-medium text-fg">{telemetry.chart.title}</h3>
              </div>
              <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {telemetry.demoNote}
              </span>
            </div>

            <div className="mt-4">
              <Sparkline
                series={telemetry.chart.series}
                min={telemetry.chart.min}
                max={telemetry.chart.max}
                unit={telemetry.chart.unit}
                ariaLabel={`График нагрузки узла за 24 часа, демонстрационные данные. Последнее значение ${telemetry.chart.series[telemetry.chart.series.length - 1]} процентов.`}
              />
            </div>

            <p className="mt-2 font-mono text-[10px] text-muted">{telemetry.chart.peakLabel}</p>

            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4">
              {telemetry.checks.map((check) => (
                <div key={check.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {check.label}
                  </dt>
                  <dd className="mt-1 font-mono text-[11px] text-fg">{check.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { ExternalLink, TrendingUp } from "lucide-react";
import { eur, num, rate } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { exampleHours, exampleTotal, INE_URL, roiExamples, roundHundreds, WEEKS_PER_YEAR, yearly } from "@/lib/roi";
import type { Messages } from "@/messages/es";

/** "¿Cuánto te puede ahorrar?": dos ejemplos con gráfico de barras y el cálculo a la vista. Solo ahorro del cliente. */
export function Roi({ t, lang }: { t: Messages["roi"]; lang: Lang }) {
  const maxHours = Math.max(...roiExamples.flatMap((e) => e.tasks.map((x) => x.hours)));
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-2">
        {roiExamples.map((ex) => {
          const hours = exampleHours(ex);
          const total = exampleTotal(ex);
          const sameRate = ex.tasks.every((x) => x.rate === ex.tasks[0].rate);
          return (
            <article key={ex.id} className="card flex flex-col p-6 md:p-7" data-reveal>
              <h4 className="text-lg font-semibold text-navy">{t.examples[ex.id]}</h4>

              <figure className="mt-5">
                <figcaption className="font-mono text-xs uppercase tracking-wide text-muted">{t.chartLabel}</figcaption>
                <ul className="mt-3 space-y-3">
                  {ex.tasks.map((task) => (
                    <li key={task.key}>
                      <div className="flex items-baseline justify-between gap-3 text-[0.95rem]">
                        <span>{t.tasks[task.key]}</span>
                        <span className="shrink-0 font-mono text-navy">
                          {task.hours} {t.hoursShort}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 rounded-sm bg-paper" aria-hidden="true">
                        <div className="h-full rounded-sm bg-navy" style={{ width: `${(task.hours / maxHours) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </figure>

              <dl className="mt-6 space-y-1.5 border-t border-line pt-4 font-mono text-[0.8rem] text-muted">
                {ex.tasks.map((task) => (
                  <div key={task.key} className="flex flex-wrap justify-between gap-x-3">
                    <dt className="sr-only">{t.tasks[task.key]}</dt>
                    <dd>
                      {task.hours} {t.hoursShort} × {rate(task.rate, lang)} × {WEEKS_PER_YEAR} {t.weeks}
                    </dd>
                    <dd className="text-ink">= {eur(yearly(task.hours, task.rate), lang)}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 rounded-md bg-navy-50 px-4 py-3 text-navy">
                <span className="font-semibold">{t.total}: </span>
                <span className="font-mono text-[0.95rem]">
                  {num(hours, lang)} {t.perWeek}
                  {sameRate && ` × ${rate(ex.tasks[0].rate, lang)} × ${WEEKS_PER_YEAR} ${t.weeks}`}
                  {" ≈ "}
                </span>
                <strong className="font-mono text-[1.05rem]">{eur(roundHundreds(total), lang)}</strong> {t.perYear}
              </p>

              <p className="mt-4 flex gap-2 text-[0.95rem] text-muted">
                <TrendingUp size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-copper" aria-hidden="true" />
                {t.payback}
              </p>
            </article>
          );
        })}
      </div>

      <ul className="mt-5 space-y-1 text-[0.8125rem] leading-relaxed text-muted">
        <li>
          {t.notes.ine}{" "}
          <a href={INE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-copper underline underline-offset-2">
            {t.notes.ineLink}
            <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </li>
        <li>{t.notes.management}</li>
        <li>{t.notes.orientative}</li>
      </ul>
    </div>
  );
}

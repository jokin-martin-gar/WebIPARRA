"use client";

import { ArrowRight, Briefcase, Check, ExternalLink, Factory, Minus, Plus, Stethoscope, UtensilsCrossed } from "lucide-react";
import { useId, useState } from "react";
import { eur, hrs, num, rateUnit } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import {
  DEFAULT_SECTOR,
  defaultTasks,
  estimate,
  HOURLY_COST,
  INE_URL,
  people as peopleLimits,
  rateLimits,
  roiExamples,
  sectors,
  taskHours,
  tasks,
  type RoiExample,
  type Sector,
  type TaskKey,
} from "@/lib/roi";
import type { Messages } from "@/messages/es";

const sectorIcons: Record<Sector, typeof Factory> = { industry: Factory, office: Briefcase, health: Stethoscope, hospitality: UtensilsCrossed };
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Calculadora de ahorro en tres pasos. Todo se calcula en el navegador: nada se guarda ni sale de la página. */
export function Calculator({ t, lang, contactHref }: { t: Messages["roi"]; lang: Lang; contactHref: string }) {
  const [peopleText, setPeopleText] = useState(String(peopleLimits.default));
  const [sector, setSector] = useState<Sector>(DEFAULT_SECTOR);
  const [selected, setSelected] = useState<TaskKey[]>(defaultTasks(DEFAULT_SECTOR));
  const [rateText, setRateText] = useState(String(HOURLY_COST));
  const [example, setExample] = useState<RoiExample["id"] | null>(null);
  const id = useId();

  const n = clamp(Math.round(Number(peopleText)) || peopleLimits.min, peopleLimits.min, peopleLimits.max);
  const rate = clamp(Number(rateText.replace(",", ".")) || HOURLY_COST, rateLimits.min, rateLimits.max);
  const r = estimate(n, selected, rate);
  const maxRow = Math.max(1, ...r.rows.map((x) => x.hours));

  const touch = () => setExample(null);
  const setPeople = (v: number) => {
    setPeopleText(String(clamp(v, peopleLimits.min, peopleLimits.max)));
    touch();
  };
  const chooseSector = (s: Sector) => {
    setSector(s);
    setSelected(defaultTasks(s));
    touch();
  };
  const toggleTask = (k: TaskKey) => {
    setSelected((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
    touch();
  };
  const loadExample = (ex: RoiExample) => {
    setPeopleText(String(ex.people));
    setSector(ex.sector);
    setSelected(ex.tasks);
    setRateText(String(HOURLY_COST));
    setExample(ex.id);
  };

  const Step = ({ n: k, label, htmlFor }: { n: number; label: string; htmlFor?: string }) => {
    const content = (
      <>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy font-mono text-xs text-white" aria-hidden="true">
          {k}
        </span>
        <span>
          <span className="sr-only">
            {t.step} {k}.{" "}
          </span>
          {label}
        </span>
      </>
    );
    const cls = "flex items-center gap-3 text-[1.0625rem] font-semibold text-navy";
    return htmlFor ? (
      <label htmlFor={htmlFor} className={cls}>
        {content}
      </label>
    ) : (
      <p className={cls}>{content}</p>
    );
  };

  const sentence = (key: "hours" | "days" | "money", value: string) => {
    const s = t.result[key];
    return (
      <p className="text-[1.0625rem] leading-snug text-ink">
        {s.pre}
        <strong className="font-mono text-[1.375rem] font-medium text-navy md:text-[1.5rem]">{s.strong.replace("{n}", value)}</strong>
        {s.post}
      </p>
    );
  };

  return (
    <div className="panel overflow-hidden">
      {/* Ejemplos */}
      <div className="border-b border-line bg-paper/60 p-5 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">{t.examplesTitle}</p>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {roiExamples.map((ex) => {
            const e = estimate(ex.people, ex.tasks, HOURLY_COST);
            const active = example === ex.id;
            return (
              <li key={ex.id} className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-white p-4 ${active ? "border-navy" : "border-line"}`}>
                <div>
                  <p className="font-semibold text-navy">{t.examples[ex.id].title}</p>
                  <p className="text-sm text-muted">
                    {t.examples[ex.id].tasks}:{" "}
                    <span className="font-mono text-ink">
                      {hrs(e.hours, lang)} {t.perWeek} ≈ {eur(e.euros, lang)}
                    </span>
                  </p>
                </div>
                <button type="button" onClick={() => loadExample(ex)} aria-pressed={active} className={active ? "btn-navy !min-h-[40px] !px-4" : "btn-outline !min-h-[40px] !px-4"}>
                  {active && <Check size={16} strokeWidth={2} aria-hidden="true" />}
                  {active ? t.exampleShown : t.exampleCta}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-12">
        {/* Pasos */}
        <div className="space-y-8 lg:col-span-7">
          {/* Paso 1 */}
          <div>
            <Step n={1} label={t.people.label} htmlFor={`${id}-n`} />
            <div className="mt-4 flex items-center gap-2">
              <button type="button" className="btn-outline !min-h-[44px] !w-11 !px-0" aria-label={t.people.minus} onClick={() => setPeople(n - 1)} disabled={n <= peopleLimits.min}>
                <Minus size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <input
                id={`${id}-n`}
                type="number"
                inputMode="numeric"
                min={peopleLimits.min}
                max={peopleLimits.max}
                value={peopleText}
                onChange={(e) => {
                  setPeopleText(e.target.value);
                  touch();
                }}
                onBlur={() => setPeopleText(String(n))}
                className="h-11 w-24 rounded-md border border-line bg-white text-center font-mono text-lg text-navy focus:border-navy"
              />
              <button type="button" className="btn-outline !min-h-[44px] !w-11 !px-0" aria-label={t.people.plus} onClick={() => setPeople(n + 1)} disabled={n >= peopleLimits.max}>
                <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <input
              type="range"
              className="range mt-3"
              aria-label={t.people.slider}
              min={peopleLimits.min}
              max={peopleLimits.max}
              value={n}
              onChange={(e) => setPeople(Number(e.target.value))}
              style={{ "--fill": `${((n - peopleLimits.min) / (peopleLimits.max - peopleLimits.min)) * 100}%` } as React.CSSProperties}
            />
            <div className="flex justify-between font-mono text-xs text-muted" aria-hidden="true">
              <span>{peopleLimits.min}</span>
              <span>{peopleLimits.max}</span>
            </div>
          </div>

          {/* Paso 2 */}
          <div>
            <Step n={2} label={t.sector.label} />
            <p className="mt-1 pl-10 text-sm text-muted">{t.sector.hint}</p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={t.sector.label}>
              {sectors.map((s) => {
                const Icon = sectorIcons[s];
                const on = sector === s;
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={on}
                    onClick={() => chooseSector(s)}
                    className={`flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-lg border px-2 py-3 text-center text-sm leading-tight transition-colors duration-150 ${
                      on ? "border-navy bg-navy text-white" : "border-line bg-white text-ink hover:border-navy/40"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                    {t.sector.items[s]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Paso 3 */}
          <fieldset>
            <legend>
              <Step n={3} label={t.tasksLabel} />
            </legend>
            <ul className="mt-4 space-y-2">
              {tasks.map((task) => {
                const on = selected.includes(task.key);
                return (
                  <li key={task.key}>
                    <label className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5 transition-colors duration-150 ${on ? "border-navy/40 bg-navy-50" : "border-line bg-white hover:border-navy/30"}`}>
                      <input type="checkbox" checked={on} onChange={() => toggleTask(task.key)} className="h-4 w-4 shrink-0 accent-navy" />
                      {/* En móvil, las horas van debajo de la tarea para que el texto tenga todo el ancho. */}
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                        <span className="flex-1 text-[0.975rem]">{t.tasks[task.key]}</span>
                        <span className="shrink-0 font-mono text-sm text-navy">
                          {hrs(taskHours(task, n), lang)} {t.perWeek}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>

          {/* Coste por hora */}
          <div className="rounded-md border border-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label htmlFor={`${id}-r`} className="font-medium text-ink">
                {t.rate.label}
              </label>
              <span className="flex items-center gap-2">
                <input
                  id={`${id}-r`}
                  type="number"
                  inputMode="decimal"
                  min={rateLimits.min}
                  max={rateLimits.max}
                  step="any"
                  value={rateText}
                  onChange={(e) => {
                    setRateText(e.target.value);
                    touch();
                  }}
                  onBlur={() => setRateText(String(rate))}
                  className="h-10 w-20 rounded-md border border-line bg-white text-center font-mono text-navy focus:border-navy"
                />
                <span className="font-mono text-sm text-muted" aria-hidden="true">
                  {rateUnit()}
                </span>
              </span>
            </div>
            <p className="mt-2 text-sm text-muted">
              {t.rate.note}{" "}
              <a href={INE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-copper underline underline-offset-2">
                {t.rate.link}
                <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>

        {/* Resultado */}
        <div className="lg:col-span-5">
          <div className="rounded-lg bg-navy-50 p-6 lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-copper">{t.resultTitle}</p>
            <div className="mt-3 space-y-3" aria-live="polite" aria-atomic="true">
              {r.rows.length === 0 ? (
                <p className="text-[0.975rem] text-muted">{t.noTasks}</p>
              ) : (
                <>
                  {sentence("hours", hrs(r.hours, lang))}
                  {sentence("days", num(r.days, lang))}
                  {sentence("money", eur(r.euros, lang))}
                </>
              )}
            </div>

            {r.rows.length > 0 && (
              <figure className="mt-6 border-t border-navy/10 pt-4">
                <figcaption className="font-mono text-xs uppercase tracking-wide text-muted">{t.chartLabel}</figcaption>
                <ul className="mt-3 space-y-2.5">
                  {r.rows.map((row) => (
                    <li key={row.key}>
                      <div className="flex items-baseline justify-between gap-3 text-sm">
                        <span>{t.tasks[row.key]}</span>
                        <span className="shrink-0 font-mono text-navy">{hrs(row.hours, lang)} h</span>
                      </div>
                      <div className="mt-1 h-2 rounded-sm bg-white" aria-hidden="true">
                        <div className="h-full rounded-sm bg-navy" style={{ width: `${(row.hours / maxRow) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </figure>
            )}

            <details className="mt-5 border-t border-navy/10 pt-4 text-sm">
              <summary className="-my-3 cursor-pointer py-3 font-medium text-navy">{t.howTitle}</summary>
              {t.how.map((line) => (
                <p key={line} className="mt-2 text-muted">
                  {line}
                </p>
              ))}
            </details>

            <p className="mt-4 text-sm text-muted">{t.estimate}</p>
            <a href={contactHref} className="btn-primary mt-5 w-full">
              {t.cta}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs text-muted">{t.privacy}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

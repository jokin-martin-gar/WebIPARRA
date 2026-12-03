"use client";

import { ArrowRight } from "lucide-react";
import { useId, useState } from "react";
import { eur, rate as fmtRate } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { calculator, WEEKS_PER_YEAR, yearly } from "@/lib/roi";
import type { Messages } from "@/messages/es";

/** Calculadora de ahorro: todo se calcula en el navegador. Ningún dato sale de la página ni se guarda. */
export function Calculator({ t, lang, contactHref }: { t: Messages["calc"]; lang: Lang; contactHref: string }) {
  const [hours, setHours] = useState<number>(calculator.hours.default);
  const [rate, setRate] = useState<number>(calculator.rate.default);
  const id = useId();
  const total = yearly(hours, rate);
  const fill = (v: number, min: number, max: number) => ({ "--fill": `${((v - min) / (max - min)) * 100}%` }) as React.CSSProperties;

  return (
    <div className="card grid gap-8 p-6 md:p-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h3 className="text-xl">{t.title}</h3>
        <p className="mt-1 text-[0.95rem] text-muted">{t.intro}</p>

        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={`${id}-h`} className="text-[0.95rem] font-medium text-ink">
              {t.hours}
            </label>
            <output htmlFor={`${id}-h`} className="shrink-0 font-mono text-navy">
              {hours} h
            </output>
          </div>
          <input
            id={`${id}-h`}
            type="range"
            className="range mt-2"
            min={calculator.hours.min}
            max={calculator.hours.max}
            step={1}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            style={fill(hours, calculator.hours.min, calculator.hours.max)}
            aria-valuetext={`${hours} h`}
          />
          <div className="flex justify-between font-mono text-xs text-muted" aria-hidden="true">
            <span>{calculator.hours.min} h</span>
            <span>{calculator.hours.max} h</span>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={`${id}-r`} className="text-[0.95rem] font-medium text-ink">
              {t.rate}
            </label>
            <output htmlFor={`${id}-r`} className="shrink-0 font-mono text-navy">
              {fmtRate(rate, lang)}
            </output>
          </div>
          <input
            id={`${id}-r`}
            type="range"
            className="range mt-2"
            min={calculator.rate.min}
            max={calculator.rate.max}
            step={1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            style={fill(rate, calculator.rate.min, calculator.rate.max)}
            aria-valuetext={fmtRate(rate, lang)}
          />
          <div className="flex justify-between font-mono text-xs text-muted" aria-hidden="true">
            <span>{fmtRate(calculator.rate.min, lang)}</span>
            <span>{fmtRate(calculator.rate.max, lang)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg bg-navy-50 p-6 lg:col-span-5">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-[0.95rem] font-medium text-navy">{t.result}</p>
          <p className="mt-2 font-mono text-[2.25rem] font-medium leading-none tracking-tight text-navy md:text-[2.5rem]">{eur(total, lang)}</p>
          <p className="mt-1 text-[0.95rem] text-muted">{t.perYear}</p>
          <p className="mt-4 font-mono text-xs text-muted">
            {hours} h × {fmtRate(rate, lang)} × {WEEKS_PER_YEAR} {t.weeks}
          </p>
        </div>
        <a href={contactHref} className="btn-primary mt-6 w-full">
          {t.cta}
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

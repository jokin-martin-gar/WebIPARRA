"use client";

import { Check, Mail, RotateCcw } from "lucide-react";
import { Fragment, useId, useState } from "react";
import { familyStyle } from "./familyStyle";
import type { Lang } from "@/lib/i18n";
import { families, pieces, summarize } from "@/lib/pieces";
import { site } from "@/lib/site";
import type { Messages } from "@/messages/es";

/**
 * Configurador de piezas: el visitante marca piezas y ve qué plan y qué nivel de automatización le encajan.
 * Sin precios. Nada se guarda ni sale de la página (el botón solo abre el correo del visitante).
 */
export function Configurator({ t, lang }: { t: Messages["pieces"]["config"]; lang: Lang }) {
  const [selected, setSelected] = useState<string[]>([]);
  const id = useId();
  const s = summarize(selected);
  const toggle = (pid: string) => setSelected((cur) => (cur.includes(pid) ? cur.filter((x) => x !== pid) : [...cur, pid]));

  const planLine = s.plan ? t.plan.replace("{plan}", s.plan) : s.autoCount > 0 ? t.autoOnly : "";
  const autoLine = s.autoCount === 0 ? "" : s.autoCount === 1 ? t.autoOne : t.autoMany.replace("{n}", String(s.autoCount));
  const tiersText = s.tiers.map((x) => `${x.count} × ${t.tierLabel} ${x.tier}`).join(", ");

  const body = [
    t.mailIntro,
    "",
    ...families.flatMap((f) => {
      const names = s.chosen.filter((p) => p.family === f.id).map((p) => p.name[lang]);
      return names.length ? [`${f.name[lang]}: ${names.join(", ")}`] : [];
    }),
    "",
    planLine,
    autoLine && `${autoLine} ${tiersText}`,
  ].join("\n");
  const href = `mailto:${site.email}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="panel grid gap-6 p-6 md:p-8 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-7">
        <h3 className="text-xl">{t.title}</h3>
        <p className="mt-1 text-[0.95rem] text-muted">{t.intro}</p>
        <div className="mt-6 space-y-6">
          {families.map((f) => {
            const st = familyStyle[f.id];
            return (
              <fieldset key={f.id}>
                <legend className={`flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.1em] ${st.text}`}>
                  <st.Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                  {f.name[lang]}
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pieces
                    .filter((p) => p.family === f.id)
                    .map((p) => {
                      const on = selected.includes(p.id);
                      const noteId = p.note ? `${id}-${p.id}-note` : undefined;
                      return (
                        <Fragment key={p.id}>
                        <label className="cursor-pointer">
                          <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={on}
                            onChange={() => toggle(p.id)}
                            id={`${id}-${p.id}`}
                            aria-describedby={noteId}
                          />
                          <span
                            className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3 py-1.5 text-[0.925rem] transition-colors duration-150 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-copper ${
                              on ? `border-transparent text-white ${st.bg}` : "border-line bg-white text-ink hover:border-navy/40"
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${on ? "border-white bg-white/20" : "border-navy/30"}`}
                              aria-hidden="true"
                            >
                              {on && <Check size={12} strokeWidth={3} />}
                            </span>
                            {p.name[lang]}
                          </span>
                        </label>
                        {p.note && (
                          <span id={noteId} className="self-center rounded-sm bg-copper/10 px-1.5 py-0.5 text-xs font-medium text-copper">
                            {p.note[lang]}
                          </span>
                        )}
                        </Fragment>
                      );
                    })}
                </div>
              </fieldset>
            );
          })}
        </div>
      </div>

      <aside className="flex flex-col rounded-lg bg-navy-50 p-6 lg:col-span-5" aria-labelledby={`${id}-panel`}>
        <h4 id={`${id}-panel`} className="text-lg">
          {t.panelTitle}
        </h4>
        <div className="mt-3 flex-1" aria-live="polite">
          {s.chosen.length === 0 ? (
            <p className="text-[0.95rem] text-muted">{t.empty}</p>
          ) : (
            <>
              <ul className="space-y-1.5">
                {s.chosen.map((p) => (
                  <li key={p.id} className="flex items-center gap-2 text-[0.95rem]">
                    <span className={`h-4 w-1.5 shrink-0 rounded-sm ${familyStyle[p.family].bg}`} aria-hidden="true" />
                    {p.name[lang]}
                  </li>
                ))}
              </ul>
              <div className="mt-5 space-y-2 border-t border-navy/10 pt-4">
                {planLine && <p className="font-semibold text-navy">{planLine}</p>}
                {autoLine && (
                  <p className="text-[0.95rem] text-ink">
                    {autoLine}{" "}
                    {s.tiers.map((x, i) => (
                      <span key={x.tier}>
                        {i > 0 && ", "}
                        <span className="font-mono">{x.count}</span> × {t.tierLabel} <span className="font-medium text-navy">{x.tier}</span>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
        <p className="mt-5 text-sm text-muted">{t.noPrice}</p>
        <a
          href={s.chosen.length ? href : undefined}
          aria-disabled={s.chosen.length === 0}
          className={`btn-primary mt-3 w-full ${s.chosen.length ? "" : "pointer-events-none opacity-50"}`}
        >
          <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
          {t.cta}
        </a>
        {s.chosen.length > 0 && (
          <button type="button" onClick={() => setSelected([])} className="mt-3 inline-flex items-center justify-center gap-1.5 self-center text-sm text-muted hover:text-navy">
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            {t.reset}
          </button>
        )}
      </aside>
    </div>
  );
}

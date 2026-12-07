import { Plus } from "lucide-react";
import { Configurator } from "./Configurator";
import { familyStyle } from "./familyStyle";
import { SectionHead } from "./ui";
import type { Lang } from "@/lib/i18n";
import { combos, diagramPieces, families } from "@/lib/pieces";
import { sectionNo } from "@/lib/text";
import type { Messages } from "@/messages/es";

/** «Elige solo lo que necesitas»: diagrama de piezas, ejemplos de combinación y configurador. */
export function Pieces({ t, lang }: { t: Messages; lang: Lang }) {
  const p = t.pieces;
  return (
    <section id="piezas" className="section" aria-labelledby="pieces-title">
      <div className="container">
        <SectionHead id="pieces-title" n={sectionNo.pieces} eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

        {/* Diagrama: siempre visible, sin interacción */}
        <figure className="mt-8" aria-label={p.diagramLabel}>
          <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr]">
            {families.map((f, i) => {
              const s = familyStyle[f.id];
              return (
                <div key={f.id} className="contents">
                  {i > 0 && (
                    <span className="flex items-center justify-center text-copper" aria-hidden="true">
                      <Plus size={22} strokeWidth={1.75} />
                    </span>
                  )}
                  {/* Las filas se reparten el alto: así la columna con menos piezas no deja hueco abajo. */}
                  <div className="card flex flex-col overflow-hidden" data-reveal>
                    <p className={`flex items-center gap-2.5 px-4 py-3 font-semibold text-white ${s.bg}`}>
                      <s.Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                      {f.name[lang]}
                    </p>
                    <ul className="flex flex-1 flex-col">
                      {diagramPieces
                        .filter((x) => x.family === f.id)
                        .map((x) => (
                          <li key={x.id} className={`flex flex-1 gap-3 border-t border-line px-4 py-2.5 text-[0.95rem] ${x.detail ? "items-start" : "items-center"}`}>
                            <span className={`h-5 w-1.5 shrink-0 rounded-sm ${s.bg}`} aria-hidden="true" />
                            {x.detail ? (
                              <span>
                                <span className="block">{x.name[lang]}</span>
                                <span className="mt-0.5 block text-sm text-muted">{x.detail[lang]}</span>
                                {x.note && (
                                  <span className="mt-1.5 inline-block rounded-sm bg-copper/10 px-1.5 py-0.5 text-xs font-medium text-copper">{x.note[lang]}</span>
                                )}
                              </span>
                            ) : (
                              x.name[lang]
                            )}
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </figure>

        {/* Tres ejemplos de combinación */}
        <h3 className="mt-12 text-[1.375rem] leading-snug md:text-2xl" data-reveal>
          {p.combosTitle}
        </h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {combos.map((c) => {
            const names = diagramPieces.filter((x) => c.pieces.includes(x.id)).map((x) => x.name[lang]);
            return (
              <li key={c.id} className="card flex flex-col p-6" data-reveal>
                <p className="font-semibold text-navy">{p.combos[c.id].quote}</p>
                <p className="mt-1 text-[0.95rem] text-muted">{p.combos[c.id].text}</p>
                {/* Una fila por familia: nombre completo encima y sus piezas en línea (antes, en columnas, los nombres se cortaban). */}
                <div className="mt-5 space-y-3" role="img" aria-label={`${p.chosen}: ${names.join(", ")}`}>
                  {families.map((f) => (
                    <div key={f.id}>
                      <p className={`font-mono text-[0.68rem] uppercase tracking-wide ${diagramPieces.some((x) => x.family === f.id && c.pieces.includes(x.id)) ? familyStyle[f.id].text : "text-muted/60"}`}>
                        {f.name[lang]}
                      </p>
                      <div className="mt-1.5 flex gap-1.5">
                        {diagramPieces
                          .filter((x) => x.family === f.id)
                          .map((x) => (
                            <span key={x.id} className={`block h-2.5 flex-1 rounded-sm ${c.pieces.includes(x.id) ? familyStyle[f.id].bg : "bg-line"}`} />
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
                {names.length <= 5 && (
                  <p className="mt-4 border-t border-line pt-3 text-sm text-muted">{names.join(" · ")}</p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 border-l-2 border-copper pl-4 text-lg font-semibold text-navy" data-reveal>
          {p.closing}
        </p>

        {/* Configurador */}
        <div className="mt-12" data-reveal>
          <Configurator t={p.config} lang={lang} />
        </div>
      </div>
    </section>
  );
}

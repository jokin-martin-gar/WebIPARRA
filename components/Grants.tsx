import { BadgeCheck, Building2, Check, ExternalLink, FileText, Receipt, Rocket, Search, Send } from "lucide-react";
import { CtaBand } from "./CtaBand";
import { IconBox, iconProps, SectionHead } from "./ui";
import { grantPrograms, grantsContent } from "@/lib/grants";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ids, mailto, sectionNo } from "@/lib/text";
import type { Messages } from "@/messages/es";

/** «Ayudas para financiar tu proyecto». Todos los datos están en lib/grants.ts. */
export function Grants({ t, lang }: { t: Messages; lang: Lang }) {
  const g = grantsContent[lang];
  const stepIcons = [Search, FileText, Send, Rocket, Receipt];
  const [maider, joaquin] = site.phones;

  return (
    <section id={ids.grants} aria-labelledby="grants-title">
      <div className="section bg-paper">
        <div className="container">
          <SectionHead id="grants-title" n={sectionNo.grants} eyebrow={g.eyebrow} title={g.title} intro={g.intro} />
          <p className="mt-3 font-mono text-xs text-muted">{g.reviewed}</p>

          {/* Programas */}
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {grantPrograms.map(({ id, url }) => {
              const p = g.programs[id];
              return (
                <li key={id} className="card flex flex-col p-6" data-reveal>
                  <div className="flex items-start justify-between gap-3">
                    <p className="flex items-center gap-2 text-sm text-muted">
                      <Building2 size={16} strokeWidth={1.5} className="shrink-0 text-navy" aria-hidden="true" />
                      {p.org}
                    </p>
                    <span className="shrink-0 rounded border border-line px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wide text-muted">{g.annualTag}</span>
                  </div>
                  <h3 className="mt-3 text-xl">{p.name}</h3>
                  <dl className="mt-4 flex-1 space-y-3 text-[0.95rem]">
                    <div>
                      <dt className="font-mono text-[0.7rem] uppercase tracking-wide text-copper">{g.labels.who}</dt>
                      <dd className="mt-0.5">{p.who}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[0.7rem] uppercase tracking-wide text-copper">{g.labels.covers}</dt>
                      <dd className="mt-0.5 text-muted">{p.covers}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[0.7rem] uppercase tracking-wide text-copper">{g.labels.amount}</dt>
                      <dd className="mt-0.5 font-medium text-navy">{p.amount}</dd>
                    </div>
                  </dl>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-medium text-copper hover:underline hover:underline-offset-4"
                  >
                    {g.labels.source}
                    <span className="sr-only">
                      {" "}
                      {p.name} {g.labels.newTab}
                    </span>
                    <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-[0.95rem] text-muted">
            {g.nextCalls.before}
            <a href={mailto(g.nextCalls.subject)} className="link">
              {g.nextCalls.link}
            </a>
            {g.nextCalls.after}
          </p>

          {/* Paso a paso */}
          <div className="mt-16">
            <h3 className="text-[1.375rem] leading-snug md:text-2xl" data-reveal>
              {g.steps.title}
            </h3>
            <ol className="relative mt-8 grid gap-6 lg:grid-cols-5 lg:gap-5">
              <span className="absolute bottom-6 left-6 top-6 w-px bg-navy/15 lg:hidden" aria-hidden="true" />
              <span className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-navy/15 lg:block" aria-hidden="true" />
              {g.steps.items.map((s, i) => {
                const Icon = stepIcons[i];
                return (
                  <li key={s.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center" data-reveal>
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-navy/20 bg-white text-navy shadow-soft">
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-xs text-copper">0{i + 1}</p>
                      <p className="mt-0.5 font-semibold text-navy">{s.title}</p>
                      <p className="mt-1 text-[0.925rem] text-muted">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Requisitos y quién hace qué */}
          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            <div className="card p-6 lg:col-span-5" data-reveal>
              <h3 className="text-lg">{g.requirements.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.requirements.items.map((r) => (
                  <li key={r} className="flex gap-2.5 text-[0.95rem]">
                    <Check size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {[g.roles.us, g.roles.you].map((col, i) => (
                <div key={col.title} className={`rounded-lg border p-6 ${i === 0 ? "border-navy bg-navy text-white" : "card"}`} data-reveal>
                  <div className="flex items-center gap-3">
                    {i === 0 ? (
                      <IconBox tone="light">
                        <BadgeCheck {...iconProps} />
                      </IconBox>
                    ) : (
                      <IconBox>
                        <Building2 {...iconProps} />
                      </IconBox>
                    )}
                    <h3 className={`text-lg ${i === 0 ? "!text-white" : ""}`}>{col.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {col.items.map((it) => (
                      <li key={it} className={`flex gap-2.5 text-[0.95rem] ${i === 0 ? "text-white/85" : ""}`}>
                        <span className={`mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? "bg-copper-bright" : "bg-navy"}`} aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm text-muted">{g.disclaimer}</p>
        </div>
      </div>

      <CtaBand
        compass
        text={g.cta.text}
        buttons={[
          { href: mailto(g.cta.subject), label: t.cta.write, kind: "mail", primary: true },
          { href: `tel:${maider.tel}`, label: t.cta.callMaider, kind: "tel" },
          { href: `tel:${joaquin.tel}`, label: t.cta.callJoaquin, kind: "tel" },
        ]}
      />
    </section>
  );
}

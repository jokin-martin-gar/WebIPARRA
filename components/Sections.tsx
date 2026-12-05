import {
  ArrowRight,
  BadgeCheck,
  BellOff,
  CalendarClock,
  Check,
  ClipboardList,
  FileText,
  FolderInput,
  Gavel,
  Inbox,
  Languages,
  LayoutDashboard,
  Phone,
  RefreshCw,
  Rocket,
  Search,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Target,
  UserCheck,
  Users,
  Workflow,
} from "lucide-react";
import { Compass } from "./Compass";
import { DemoStill, DemoVideo } from "./DemoVideo";
import { illustrations } from "./Illustrations";
import { IconBox, iconProps, SectionHead } from "./ui";
import type { Lang } from "@/lib/i18n";
import { home } from "@/lib/i18n";
import { ids, sectionNo } from "@/lib/text";
import type { Messages } from "@/messages/es";

type P = { t: Messages; lang: Lang };

export function Hero({ t, lang }: P) {
  const base = home(lang);
  return (
    <section className="relative overflow-hidden bg-white" aria-labelledby="hero-title">
      {/* Textura: rejilla fina que se desvanece hacia abajo y rosa de los vientos recortada en la esquina */}
      <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" aria-hidden="true" />
      <Compass className="absolute -right-48 -top-48 h-[640px] w-[640px] text-navy opacity-[0.06] lg:-right-32 lg:-top-56 lg:h-[760px] lg:w-[760px]" />
      <div className="container relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="lg:col-span-5">
          <h1 id="hero-title" className="text-[2.125rem] leading-[1.15] tracking-[-0.01em] md:text-[2.75rem]">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-muted md:text-lg">{t.hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`${base}#${ids.contact}`} className="btn-primary">
              {t.hero.ctaPrimary}
            </a>
            <a href={`${base}#${ids.how}`} className="btn-outline">
              {t.hero.ctaSecondary}
            </a>
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-[0.925rem] text-ink sm:flex-row sm:flex-wrap sm:gap-x-5">
            {t.hero.guarantees.map((g, i) => {
              const Icon = [Languages, ShieldCheck, BadgeCheck][i];
              return (
                <li key={g} className="flex items-center gap-2">
                  <Icon size={16} strokeWidth={1.75} className="shrink-0 text-copper" aria-hidden="true" />
                  {g}
                </li>
              );
            })}
          </ul>
          <a href={`${base}#${ids.pricing}`} className="-mb-2.5 mt-2.5 inline-flex items-center gap-1.5 py-2.5 text-[0.95rem] font-medium text-copper hover:underline hover:underline-offset-4">
            {t.hero.priceLink}
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-5 font-mono text-[0.72rem] uppercase tracking-wide text-muted">
            {t.hero.sources.map((s) => (
              <li key={s} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-copper-bright" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-7">
          {/* Halo radial muy suave detrás del marco del vídeo */}
          <div
            className="absolute -inset-[12%] -z-0 rounded-full bg-[radial-gradient(closest-side,rgba(63,100,150,0.16),rgba(63,100,150,0.05)_60%,transparent)]"
            aria-hidden="true"
          />
          <div className="relative">
          <DemoVideo
            name="demo"
            mobileName="demo-movil"
            label={t.hero.videoLabel}
            playLabel={t.video.play}
            badge={{ text: t.video.badge, href: `${base}#${ids.contact}` }}
            note={t.video.fictitious}
            priority
          />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Problem({ t }: P) {
  const icons = [BellOff, Gavel, Users];
  return (
    <section className="section bg-paper" aria-labelledby="problem-title">
      <div className="container">
        <SectionHead id="problem-title" eyebrow={t.problem.eyebrow} title={t.problem.title} />
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {t.problem.items.map((it, i) => {
            const Icon = icons[i];
            return (
              <li key={it.title} className="card p-6" data-reveal>
                <IconBox>
                  <Icon {...iconProps} />
                </IconBox>
                <h3 className="mt-5 text-lg leading-snug">{it.title}</h3>
                <p className="mt-2 text-[0.975rem] text-muted">{it.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function How({ t }: P) {
  const icons = [ClipboardList, RefreshCw, Target];
  return (
    <section id={ids.how} className="section" aria-labelledby="how-title">
      <div className="container">
        <SectionHead id="how-title" n={sectionNo.how} eyebrow={t.how.eyebrow} title={t.how.title} intro={t.how.intro} />
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
          {t.how.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title} className="relative border-t-2 border-navy pt-6" data-reveal>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-copper">0{i + 1}</span>
                  <Icon size={22} strokeWidth={1.5} className="text-navy" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const moduleMedia: Record<string, { clip?: string; still?: string }> = {
  panel: { still: "/videos/still-panel.webp" },
  asistente: { clip: "clip-asistente" },
  persona: { clip: "clip-persona" },
  normativa: { still: "/videos/still-normativa.webp" },
  simulador: { clip: "clip-simulador" },
  informes: { clip: "clip-informes" },
};

export function Modules({ t, lang }: P) {
  const base = home(lang);
  return (
    <section id={ids.modules} className="section bg-paper" aria-labelledby="modules-title">
      <div className="container">
        <SectionHead id="modules-title" n={sectionNo.modules} eyebrow={t.modules.eyebrow} title={t.modules.title} intro={t.modules.intro} />
        <ul className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2">
          {t.modules.items.map((m) => {
            const media = moduleMedia[m.id];
            return (
              <li key={m.id} className="min-w-0" data-reveal>
                {media.clip ? (
                  <DemoVideo name={media.clip} label={m.media} playLabel={t.video.play} size="sm" note={t.video.fictitious} />
                ) : (
                  <DemoStill src={media.still!} alt={m.media} note={t.video.fictitious} />
                )}
                <h3 className="mt-5 text-xl">{m.title}</h3>
                <p className="mt-2 max-w-prose text-muted">{m.text}</p>
                <a href={`${base}#${ids.contact}`} className="-mb-3 inline-flex items-center gap-1 py-3 text-sm font-medium text-copper hover:underline hover:underline-offset-4">
                  {t.modules.ask}
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Automations({ t }: P) {
  const icons = [Inbox, Smartphone, FolderInput, CalendarClock];
  return (
    <section id={ids.automations} className="section bg-paper" aria-labelledby="auto-title">
      <div className="container grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHead id="auto-title" n={sectionNo.automations} eyebrow={t.automations.eyebrow} title={t.automations.title} intro={t.automations.intro} />
          <ul className="mt-8 space-y-3" data-reveal>
            {t.automations.points.map((p) => (
              <li key={p} className="flex gap-3 text-[0.975rem]">
                <Check size={18} strokeWidth={2} className="mt-1 shrink-0 text-copper" aria-hidden="true" />
                <span className="font-medium text-navy">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {t.automations.items.map((a, i) => {
            const Icon = icons[i];
            return (
              <li key={a.title} className="card p-6" data-reveal>
                <IconBox>
                  <Icon {...iconProps} />
                </IconBox>
                <h3 className="mt-5 text-lg">{a.title}</h3>
                <p className="mt-2 text-[0.975rem] text-muted">{a.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Audience({ t }: P) {
  const a = t.audience;
  return (
    <section className="section" aria-labelledby="audience-title">
      <div className="container">
        <SectionHead id="audience-title" n={sectionNo.audience} eyebrow={a.eyebrow} title={a.title} intro={a.intro} />
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {a.cases.map((c) => {
            const Illustration = illustrations[c.id];
            return (
              <li key={c.id} className="card flex flex-col overflow-hidden" data-reveal>
                <div className="h-32 border-b border-line bg-paper px-6 py-3">
                  <Illustration />
                </div>
                <div className="flex-1 p-6">
                  <h3 className="text-xl">{c.title}</h3>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    {[
                      { label: a.withApp, items: c.app, Icon: LayoutDashboard },
                      { label: a.withAuto, items: c.auto, Icon: Workflow },
                    ].map((col) => (
                      <div key={col.label}>
                        <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-copper">
                          <col.Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                          {col.label}
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {col.items.map((it) => (
                            <li key={it} className="flex gap-2 text-[0.95rem]">
                              <Check size={16} strokeWidth={2} className="mt-1 shrink-0 text-navy" aria-hidden="true" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 flex flex-wrap items-center gap-2 text-sm" data-reveal>
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted">{a.alsoLabel}:</span>
          {a.also.map((x) => (
            <span key={x} className="rounded-full border border-line bg-white px-3 py-1 text-muted">
              {x}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export function Start({ t }: P) {
  const icons = [Phone, Search, Rocket, RefreshCw];
  return (
    <section className="section bg-paper" aria-labelledby="start-title">
      <div className="container">
        <SectionHead id="start-title" n={sectionNo.start} eyebrow={t.start.eyebrow} title={t.start.title} />
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.start.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title} className="relative" data-reveal>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-white font-mono text-sm text-navy">{i + 1}</span>
                  <span className="hidden h-px flex-1 bg-line lg:block" aria-hidden="true" />
                  <Icon size={20} strokeWidth={1.5} className="text-navy lg:hidden" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg">{s.title}</h3>
                <p className="mt-2 text-[0.975rem] text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Team({ t }: P) {
  const c = t.team.collaborator;
  const label = "font-mono text-xs font-medium uppercase tracking-[0.14em] text-copper";
  return (
    <section id={ids.about} className="section" aria-labelledby="team-title">
      <div className="container">
        <SectionHead id="team-title" n={sectionNo.team} eyebrow={t.team.eyebrow} title={t.team.title} intro={t.team.intro} />
        {/* Escritorio: equipo (≈ 2/3) | línea vertical | colaboradora. Móvil y tableta: apilado con separador horizontal. */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,2fr)_1px_minmax(0,0.85fr)] lg:gap-10">
          <div>
            <p id="team-label" className={label}>
              {t.team.teamLabel}
            </p>
            <ul className="mt-4 grid gap-5 md:grid-cols-2" aria-labelledby="team-label">
              {t.team.people.map((p) => (
                <li key={p.name} className="card p-6" data-reveal>
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy font-mono text-base font-medium tracking-wide text-white" aria-hidden="true">
                      {p.initials}
                    </span>
                    <div>
                      <h3 className="text-lg leading-tight">{p.name}</h3>
                      <p className="mt-1 text-sm text-copper">{p.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-[0.975rem] text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <span className="h-px bg-line lg:h-auto lg:w-px" aria-hidden="true" />

          <div>
            <p id="collaborator-label" className={label}>
              {c.label}
            </p>
            <div className="mt-4 rounded-lg border border-line p-6" aria-labelledby="collaborator-label" role="group" data-reveal>
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-navy/30 font-mono text-base font-medium tracking-wide text-navy" aria-hidden="true">
                  {c.initials}
                </span>
                <div>
                  <h3 className="text-lg leading-tight">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{c.role}</p>
                </div>
              </div>
              <p className="mt-5 text-[0.975rem] text-muted">{c.text}</p>
              <p className="mt-4 border-t border-line pt-4 text-sm text-muted">{c.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Trust({ t }: P) {
  const icons = [ShieldCheck, FileText, ServerCog, UserCheck];
  return (
    <section className="section bg-paper" aria-labelledby="trust-title">
      <div className="container">
        <SectionHead id="trust-title" n={sectionNo.trust} eyebrow={t.trust.eyebrow} title={t.trust.title} />
        <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.trust.items.map((it, i) => {
            const Icon = icons[i];
            return (
              <li key={it.title} data-reveal>
                <Icon size={24} strokeWidth={1.5} className="text-navy" aria-hidden="true" />
                <h3 className="mt-4 text-base">{it.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{it.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

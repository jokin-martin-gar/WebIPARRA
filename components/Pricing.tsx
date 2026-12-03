import {
  ArrowRight,
  Blocks,
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  Fingerprint,
  Info,
  Landmark,
  Layers,
  Mail,
  Phone,
  Plus,
  Users,
  Wallet,
  Workflow,
  Wrench,
} from "lucide-react";
import { Calculator } from "./Calculator";
import { Roi } from "./Roi";
import { IconBox, iconProps, SectionHead } from "./ui";
import { home, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { fill, ids, mailto } from "@/lib/text";
import type { Messages } from "@/messages/es";

function SubHead({ n, title, intro }: { n: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl" data-reveal>
      <p className="font-mono text-xs text-copper">{n}</p>
      <h3 className="mt-1 text-[1.375rem] leading-snug md:text-2xl">{title}</h3>
      {intro && <p className="mt-2 text-muted">{intro}</p>}
    </div>
  );
}

/** "Cómo trabajamos y cuánto cuesta". REGLA: ninguna cifra de la tarifa de Iparra. */
export function Pricing({ t, lang }: { t: Messages; lang: Lang }) {
  const p = t.pricing;
  const contactHref = `${home(lang)}#${ids.contact}`;
  const pieceIcons = [Wrench, CalendarDays, Workflow];
  const payIcons = [CreditCard, Wallet, Layers, Landmark];
  const [maider, joaquin] = site.phones;

  return (
    <section id={ids.pricing} className="border-t border-line" aria-labelledby="pricing-title">
      <div className="section container">
        <SectionHead id="pricing-title" eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

        {/* 6.1 · Ni desarrollo a medida ni programa rígido */}
        <div className="mt-14">
          <SubHead n="01" title={p.compare.title} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {p.compare.cols.map((c, i) => (
              <div key={c.title} className="card p-6 md:p-8" data-reveal>
                <div className="flex items-center gap-4">
                  <IconBox>{i === 0 ? <Blocks {...iconProps} /> : <Fingerprint {...iconProps} />}</IconBox>
                  <span className="font-mono text-2xl font-medium text-navy">{i === 0 ? "80 %" : "20 %"}</span>
                </div>
                <h4 className="mt-5 text-lg font-semibold text-navy">{c.title}</h4>
                <p className="mt-2 text-muted">{c.text}</p>
              </div>
            ))}
          </div>
          <figure className="mt-6" data-reveal>
            <div className="flex h-2 overflow-hidden rounded-full" aria-hidden="true">
              <div className="w-4/5 bg-navy" />
              <div className="w-1/5 bg-copper-bright" />
            </div>
            <blockquote className="mt-5 border-l-2 border-copper pl-5 text-xl font-semibold leading-snug text-navy md:text-[1.375rem]">
              {p.compare.quote}
            </blockquote>
          </figure>
        </div>

        {/* 6.2 · Así se calcula tu precio */}
        <div className="mt-20">
          <SubHead n="02" title={p.formula.title} intro={p.formula.intro} />
          <ol className="mt-8 grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {p.formula.pieces.map((piece, i) => {
              const Icon = pieceIcons[i];
              return (
                <li key={piece.title} className="contents">
                  {i > 0 && (
                    <span className="flex items-center justify-center py-1 text-copper" aria-hidden="true">
                      <Plus size={22} strokeWidth={1.75} />
                    </span>
                  )}
                  <div className="card flex flex-col p-6" data-reveal>
                    <div className="flex items-start justify-between gap-3">
                      <IconBox>
                        <Icon {...iconProps} />
                      </IconBox>
                      <span className="rounded border border-line px-2 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide text-muted">{piece.tag}</span>
                    </div>
                    <h4 className="mt-5 text-lg font-semibold text-navy">
                      <span className="mr-2 font-mono text-sm font-normal text-copper">{i + 1}</span>
                      {piece.title}
                    </h4>
                    <p className="mt-2 text-[0.975rem] text-muted">{piece.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Cuota: plan + tamaño */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <h4 className="text-lg font-semibold text-navy">{p.plans.title}</h4>
              <p className="mt-1 text-[0.95rem] text-muted">{p.plans.intro}</p>
              <ul className="mt-5 grid gap-4 md:grid-cols-3">
                {p.plans.items.map((plan) => (
                  <li key={plan.name} className="card flex flex-col p-5" data-reveal>
                    <p className="text-lg font-semibold text-navy">{plan.name}</p>
                    <p className="mt-0.5 text-sm text-copper">{plan.lead}</p>
                    <p className="sr-only">{p.plans.included}:</p>
                    <ul className="mt-4 space-y-2 border-t border-line pt-4">
                      {plan.features.map((f) => (
                        <li key={f} className="flex gap-2 text-[0.925rem]">
                          <Check size={16} strokeWidth={2} className="mt-1 shrink-0 text-navy" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <h4 className="text-lg font-semibold text-navy">{p.size.title}</h4>
              <div className="card mt-5 p-5 lg:mt-[3.25rem]" data-reveal>
                <IconBox>
                  <Users {...iconProps} />
                </IconBox>
                <p className="mt-4 text-[0.95rem] text-muted">{p.size.text}</p>
              </div>
            </div>
          </div>

          {/* Automatizaciones: niveles */}
          <div className="mt-12">
            <h4 className="text-lg font-semibold text-navy">{p.tiers.title}</h4>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {p.tiers.items.map((tier) => (
                <li key={tier.name} className="card p-5" data-reveal>
                  <p className="text-lg font-semibold text-navy">{tier.name}</p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-sm text-copper">
                    <Clock size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>
                      {p.tiers.timeLabel} {tier.time}
                    </span>
                  </p>
                  <p className="mt-3 text-[0.95rem] text-muted">{tier.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.95rem] text-muted">{p.tiers.note}</p>
          </div>

          <p className="mt-10 flex items-start gap-3 border-y border-line py-5 text-[1.0625rem] font-medium text-navy" data-reveal>
            <Info size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-copper" aria-hidden="true" />
            {p.quoteLine}
          </p>
        </div>

        {/* 6.3 · Tú eliges cómo pagar */}
        <div className="mt-20">
          <SubHead n="03" title={p.payment.title} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.payment.items.map((it, i) => {
              const Icon = payIcons[i];
              return (
                <li key={it.title} className="card p-5" data-reveal>
                  <Icon size={20} strokeWidth={1.5} className="text-navy" aria-hidden="true" />
                  <p className="mt-3 font-semibold text-navy">{it.title}</p>
                  <p className="mt-1 text-[0.925rem] text-muted">{it.text}</p>
                  {i === p.payment.items.length - 1 && (
                    <a href={`${home(lang)}#${ids.grants}`} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-copper hover:underline hover:underline-offset-4">
                      {p.payment.grantsLink}
                      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* 6.4 · Ejemplos de ahorro */}
        <div className="mt-20">
          <SubHead n="04" title={t.roi.title} intro={t.roi.intro} />
          <div className="mt-8">
            <Roi t={t.roi} lang={lang} />
          </div>
        </div>

        {/* 6.5 · Calculadora */}
        <div className="mt-16" data-reveal>
          <Calculator t={t.calc} lang={lang} contactHref={contactHref} />
        </div>
      </div>

      {/* 6.6 · Cierre: invitación a contactar */}
      <div className="bg-navy py-14 text-white md:py-16">
        <div className="container text-center">
          <p className="mx-auto max-w-2xl text-xl font-semibold leading-snug md:text-2xl">{t.cta.text}</p>
          <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            <a href={mailto(t.cta.mailSubject)} className="btn min-h-[56px] bg-copper text-base text-white hover:bg-copper-dark">
              <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
              {t.cta.write}
            </a>
            <a href={`tel:${maider.tel}`} className="btn min-h-[56px] border border-white/30 text-base text-white hover:bg-white/10">
              <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
              {t.cta.callMaider}
            </a>
            <a href={`tel:${joaquin.tel}`} className="btn min-h-[56px] border border-white/30 text-base text-white hover:bg-white/10">
              <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
              {t.cta.callJoaquin}
            </a>
          </div>
          <p className="mt-6 text-sm text-white/75">
            {fill(t.cta.office)
              .split(site.office.display)
              .flatMap((part, i) =>
                i === 0
                  ? [part]
                  : [
                      <a key="tel" href={`tel:${site.office.tel}`} className="whitespace-nowrap text-white underline underline-offset-2">
                        {site.office.display}
                      </a>,
                      part,
                    ],
              )}
          </p>
        </div>
      </div>
    </section>
  );
}

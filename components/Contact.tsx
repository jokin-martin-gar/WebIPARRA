import { Building2, Mail, Phone } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { SectionHead } from "./ui";
import { path, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ids, legalSlugs, sectionNo } from "@/lib/text";
import type { Messages } from "@/messages/es";

export function Contact({ t, lang }: { t: Messages; lang: Lang }) {
  const c = t.contact;
  return (
    <section id={ids.contact} className="section" aria-labelledby="contact-title">
      <div className="container grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHead id="contact-title" n={sectionNo.contact} eyebrow={c.eyebrow} title={c.title} intro={c.intro} />

          <div className="mt-8 space-y-8" data-reveal>
            <p className="font-medium text-navy">{c.direct}</p>
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-wide text-muted">
                <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
                {c.phones}
              </h3>
              <ul className="mt-3 space-y-2">
                {site.phones.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line pb-2">
                    <span>{p.name}</span>
                    <a href={`tel:${p.tel}`} className="font-mono text-[1.0625rem] text-navy underline decoration-line underline-offset-4 hover:decoration-copper">
                      {p.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-wide text-muted">
                <Building2 size={14} strokeWidth={1.75} aria-hidden="true" />
                {c.advisor}
              </h3>
              <p className="mt-3">
                <a href={site.advisor.mailto} className="text-[1.0625rem] text-navy underline decoration-line underline-offset-4 hover:decoration-copper">
                  {site.advisor.email}
                </a>
              </p>
              <a href={site.advisor.mailto} className="btn-outline mt-3">
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                {c.writeAdvisor}
              </a>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-wide text-muted">
                <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                {c.email}
              </h3>
              <p className="mt-3">
                <a href={`mailto:${site.email}`} className="text-[1.0625rem] text-navy underline decoration-line underline-offset-4 hover:decoration-copper">
                  {site.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <ContactForm t={c.form} privacyHref={path(lang, legalSlugs.privacy)} />
        </div>
      </div>
    </section>
  );
}

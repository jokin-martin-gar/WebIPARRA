import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Grants } from "./Grants";
import { Header } from "./Header";
import { Pieces } from "./Pieces";
import { Pricing } from "./Pricing";
import { Reveal } from "./Reveal";
import { Audience, Automations, Hero, How, Modules, Problem, Start, Team, Trust } from "./Sections";
import { getMessages, home, htmlLang, type Lang } from "@/lib/i18n";
import { alternatesFor } from "@/lib/seo";
import { fill, legalSlugs, type LegalKey } from "@/lib/text";

/** Documento HTML de cada idioma (cada idioma tiene su propio layout raíz para poner bien <html lang>). */
export function Html({ lang, children }: { lang: Lang; children: ReactNode }) {
  // Tipografías de la primera pantalla (titular 600 y texto 400): que se pidan a la vez que el CSS.
  preload("/fonts/plex-sans-400.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/plex-sans-600.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang={htmlLang[lang]}>
      <body>
        {children}
        <Reveal />
      </body>
    </html>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = getMessages(lang);
  const alternates = alternatesFor();
  return (
    <>
      <Header lang={lang} t={t.nav} alternates={alternates} />
      <main id="contenido">
        <Hero t={t} lang={lang} />
        <Problem t={t} lang={lang} />
        <How t={t} lang={lang} />
        <Modules t={t} lang={lang} />
        <Pieces t={t} lang={lang} />
        <Automations t={t} lang={lang} />
        <Audience t={t} lang={lang} />
        <Start t={t} lang={lang} />
        <Pricing t={t} lang={lang} />
        <Grants t={t} lang={lang} />
        <Team t={t} lang={lang} />
        <Trust t={t} lang={lang} />
        <Contact t={t} lang={lang} />
      </main>
      <Footer t={t.footer} lang={lang} alternates={alternates} />
    </>
  );
}

export function LegalPage({ lang, k }: { lang: Lang; k: LegalKey }) {
  const t = getMessages(lang);
  const doc = t.legal[k];
  const alternates = alternatesFor(legalSlugs[k]);
  return (
    <>
      <Header lang={lang} t={t.nav} alternates={alternates} />
      <main id="contenido" className="section">
        <article className="container max-w-3xl">
          <a href={home(lang)} className="-my-3 inline-flex items-center gap-1.5 py-3 text-sm text-copper hover:underline hover:underline-offset-4">
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            {t.footer.back}
          </a>
          <h1 className="mt-6 text-[2rem] leading-tight md:text-[2.25rem]">{doc.title}</h1>
          <p className="mt-2 font-mono text-xs text-muted">{t.legal.updated}</p>
          {t.legal.languageNote && <p className="mt-6 rounded-md border border-line bg-paper px-4 py-3 text-[0.95rem] text-muted">{t.legal.languageNote}</p>}
          <div className="mt-10 space-y-10" lang={t.legal.languageNote ? "es" : undefined}>
            {doc.sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-xl">{s.h}</h2>
                {s.p.map((para) => (
                  <p key={para} className="mt-3 text-ink/90">
                    {fill(para)}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-3 space-y-1.5 border-l-2 border-line pl-4">
                    {s.list.map((li) => (
                      <li key={li}>{fill(li)}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer t={t.footer} lang={lang} alternates={alternates} />
    </>
  );
}

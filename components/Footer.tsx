import { Logo } from "./brand/Logo";
import { home, langs, path, type Lang } from "@/lib/i18n";
import { legalSlugs } from "@/lib/text";
import type { Messages } from "@/messages/es";

const langName: Record<Lang, string> = { es: "Castellano", eu: "Euskara", en: "English" };

export function Footer({ t, lang, alternates }: { t: Messages["footer"]; lang: Lang; alternates: Record<Lang, string> }) {
  return (
    <footer className="bg-night text-white/80">
      <div className="container grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <a href={home(lang)} aria-label="Iparra Laboral">
            <Logo variant="white" className="h-9 w-auto" />
          </a>
          <p className="mt-4 max-w-sm text-[0.95rem] text-white/70">{t.tagline}</p>
        </div>
        <nav className="md:col-span-3" aria-label={t.languages}>
          <p className="font-mono text-xs uppercase tracking-wide text-white/60">{t.languages}</p>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            {langs.map((l) => (
              <li key={l}>
                <a href={alternates[l]} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined} className={l === lang ? "text-white" : "hover:text-white"}>
                  {langName[l]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="md:col-span-4" aria-label={t.legalNotice}>
          <p className="font-mono text-xs uppercase tracking-wide text-white/60">Legal</p>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            <li>
              <a href={path(lang, legalSlugs.notice)} className="hover:text-white">
                {t.legalNotice}
              </a>
            </li>
            <li>
              <a href={path(lang, legalSlugs.privacy)} className="hover:text-white">
                {t.privacy}
              </a>
            </li>
            <li>
              <a href={path(lang, legalSlugs.cookies)} className="hover:text-white">
                {t.cookies}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>{t.rights}</p>
          <p>{t.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}

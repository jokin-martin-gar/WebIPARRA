"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./brand/Logo";
import { home, langs, type Lang } from "@/lib/i18n";
import { ids } from "@/lib/text";
import type { Messages } from "@/messages/es";

type Props = { lang: Lang; t: Messages["nav"]; /** Ruta equivalente en cada idioma (para el selector). */ alternates: Record<Lang, string> };

export function Header({ lang, t, alternates }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const base = home(lang);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: `${base}#${ids.how}`, label: t.how },
    { href: `${base}#${ids.modules}`, label: t.modules },
    { href: `${base}#${ids.automations}`, label: t.automations },
    { href: `${base}#${ids.pricing}`, label: t.pricing },
    { href: `${base}#${ids.grants}`, label: t.grants },
    { href: `${base}#${ids.about}`, label: t.about },
    { href: `${base}#${ids.contact}`, label: t.contact },
  ];

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <nav aria-label={t.language} className={`flex items-center font-mono text-xs ${className}`}>
      {langs.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="px-1 text-line" aria-hidden="true">·</span>}
          <a
            href={alternates[l]}
            hrefLang={l}
            lang={l}
            aria-current={l === lang ? "true" : undefined}
            className={`rounded px-1 py-1 uppercase max-xl:inline-flex max-xl:min-h-11 max-xl:items-center max-xl:px-2 ${l === lang ? "font-medium text-navy underline decoration-copper decoration-2 underline-offset-4" : "text-muted hover:text-navy"}`}
          >
            {l}
          </a>
        </span>
      ))}
    </nav>
  );

  return (
    <header className={`sticky top-0 z-40 border-b bg-white transition-shadow ${scrolled ? "border-line shadow-soft" : "border-transparent"}`}>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy">
        {t.skip}
      </a>
      <div className="container flex h-16 items-center gap-6">
        <a href={base} aria-label={t.home} className="shrink-0">
          <Logo className="h-8 w-auto" />
        </a>

        <nav aria-label={t.main} className="ml-auto hidden xl:block">
          {/* En escritorio, «Contacto» ya está en el botón de la derecha. */}
          <ul className="flex items-center gap-4 whitespace-nowrap text-[0.875rem] text-ink">
            {links.slice(0, -1).map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-2 hover:text-copper">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LangSwitch className="ml-auto hidden xl:ml-0 xl:flex" />

        <a href={`${base}#${ids.contact}`} className="btn-primary hidden !min-h-[40px] whitespace-nowrap !px-4 !py-2 sm:ml-auto sm:inline-flex xl:ml-0">
          {t.cta}
        </a>

        <button
          type="button"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-md text-navy hover:bg-navy-50 sm:ml-0 xl:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? t.close : t.menu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="menu-movil" className="border-t border-line bg-white xl:hidden">
          <nav aria-label={t.main} className="container py-4">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-navy">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-4">
              <LangSwitch />
              <a href={`${base}#${ids.contact}`} onClick={() => setOpen(false)} className="btn-primary">
                {t.cta}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

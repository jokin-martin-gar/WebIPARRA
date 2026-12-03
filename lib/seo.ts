import type { Metadata } from "next";
import { getMessages, home, langs, ogLocale, path, type Lang } from "./i18n";
import { site } from "./site";
import type { LegalKey } from "./text";
import { legalSlugs } from "./text";

const languages = (slug: string) =>
  Object.fromEntries([...langs.map((l) => [l, slug ? path(l, slug) : home(l)]), ["x-default", slug ? path("es", slug) : "/"]]);

export function pageMeta(lang: Lang, legal?: LegalKey): Metadata {
  const t = getMessages(lang);
  const slug = legal ? legalSlugs[legal] : "";
  const url = slug ? path(lang, slug) : home(lang);
  const title = legal ? `${t.legal[legal].title} · ${site.name}` : t.meta.title;
  return {
    metadataBase: new URL(site.url),
    title,
    description: t.meta.description,
    alternates: { canonical: url, languages: languages(slug) },
    robots: legal ? { index: true, follow: true } : undefined,
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description: t.meta.description,
      url,
      locale: ogLocale[lang],
      alternateLocale: langs.filter((l) => l !== lang).map((l) => ogLocale[l]),
      images: [{ url: "/og.png", width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description: t.meta.description, images: ["/og.png"] },
    formatDetection: { telephone: false },
  };
}

/** Ruta equivalente de una página en cada idioma (para el selector de idioma). */
export const alternatesFor = (slug = "") => Object.fromEntries(langs.map((l) => [l, slug ? path(l, slug) : home(l)])) as Record<Lang, string>;

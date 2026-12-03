import type { MetadataRoute } from "next";
import { home, langs, path } from "@/lib/i18n";
import { site } from "@/lib/site";
import { legalSlugs } from "@/lib/text";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = ["", ...Object.values(legalSlugs)];
  return slugs.flatMap((slug) =>
    langs.map((l) => ({
      url: `${site.url}${slug ? path(l, slug) : home(l)}`,
      changeFrequency: "monthly" as const,
      priority: slug ? 0.3 : 1,
      alternates: { languages: Object.fromEntries(langs.map((x) => [x, `${site.url}${slug ? path(x, slug) : home(x)}`])) },
    })),
  );
}
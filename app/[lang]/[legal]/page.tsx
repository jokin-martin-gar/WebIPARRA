import { notFound } from "next/navigation";
import { LegalPage } from "@/components/Pages";
import { isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { legalSlugs, type LegalKey } from "@/lib/text";

type Props = { params: Promise<{ lang: string; legal: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(legalSlugs).map((legal) => ({ legal }));

const keyOf = (slug: string) => (Object.keys(legalSlugs) as LegalKey[]).find((k) => legalSlugs[k] === slug);

export async function generateMetadata({ params }: Props) {
  const { lang, legal } = await params;
  const k = keyOf(legal);
  return isLang(lang) && k ? pageMeta(lang, k) : {};
}

export default async function Page({ params }: Props) {
  const { lang, legal } = await params;
  const k = keyOf(legal);
  if (!isLang(lang) || !k) notFound();
  return <LegalPage lang={lang} k={k} />;
}

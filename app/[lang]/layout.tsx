import "../globals.css";
import type { Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Html } from "@/components/Pages";
import { isLang } from "@/lib/i18n";

/** Euskera (/eu) y English (/en). El castellano vive en la raíz, en app/(es). */
export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "eu" }, { lang: "en" }];
export const viewport: Viewport = { themeColor: "#13294B" };

export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang) || lang === "es") notFound();
  return <Html lang={lang}>{children}</Html>;
}

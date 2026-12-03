import "../globals.css";
import type { Viewport } from "next";
import type { ReactNode } from "react";
import { Html } from "@/components/Pages";

export const viewport: Viewport = { themeColor: "#13294B" };

export default function EsLayout({ children }: { children: ReactNode }) {
  return <Html lang="es">{children}</Html>;
}

import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("es", "notice");

export default function Page() {
  return <LegalPage lang="es" k="notice" />;
}

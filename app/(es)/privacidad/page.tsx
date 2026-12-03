import { LegalPage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("es", "privacy");

export default function Page() {
  return <LegalPage lang="es" k="privacy" />;
}

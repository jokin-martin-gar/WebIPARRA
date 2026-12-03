import { HomePage } from "@/components/Pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("es");

export default function Page() {
  return <HomePage lang="es" />;
}

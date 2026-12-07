import { LayoutDashboard, Workflow } from "lucide-react";
import type { FamilyId } from "@/lib/pieces";

/** Color e icono de cada familia de piezas (el mismo en el diagrama, los ejemplos y el configurador). */
export const familyStyle: Record<FamilyId, { bg: string; text: string; Icon: typeof LayoutDashboard }> = {
  app: { bg: "bg-navy", text: "text-navy", Icon: LayoutDashboard },
  auto: { bg: "bg-steel", text: "text-steel", Icon: Workflow },
};

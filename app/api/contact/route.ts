import { Resend } from "resend";
import { EMAIL_RE, LIMITS, MIN_FILL_MS, PHONE_RE, type ContactErrorKey } from "@/lib/contact";

/**
 * POST /api/contact/ — recibe el formulario de contacto y lo envía por correo con Resend.
 *
 * Variables (solo en servidor; nunca con prefijo NEXT_PUBLIC_):
 *   RESEND_API_KEY    clave de Resend (obligatoria para enviar)
 *   CONTACT_TO_EMAIL  destinatario (iparralaboral@gmail.com)
 *   RESEND_FROM       remitente; por defecto "Web Iparra Laboral <onboarding@resend.dev>"
 */
export const runtime = "nodejs";

const LANG_NAMES: Record<string, string> = { es: "Castellano (es)", eu: "Euskera (eu)", en: "Inglés (en)" };

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, errors: { form: "invalid" } }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ ok: false, errors: { form: "invalid" } }, { status: 400 });

  // Antispam: trampa rellena o envío demasiado rápido → 200 sin enviar nada.
  const elapsed = Number(body.elapsed);
  if (str(body.website) || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return Response.json({ ok: true });
  }

  const d = {
    name: str(body.name),
    company: str(body.company),
    size: str(body.size),
    phone: str(body.phone),
    email: str(body.email),
    message: str(body.message),
    lang: str(body.lang),
    page: str(body.page).slice(0, LIMITS.page),
  };

  const errors: Partial<Record<ContactErrorKey | "size", string>> = {};
  if (!d.name) errors.name = "required";
  else if (d.name.length > LIMITS.name) errors.name = "too_long";
  if (!d.company) errors.company = "required";
  else if (d.company.length > LIMITS.company) errors.company = "too_long";
  if (d.size.length > LIMITS.size) errors.size = "too_long";
  if (!d.phone && !d.email) errors.contact = "required";
  if (d.email && (d.email.length > LIMITS.email || !EMAIL_RE.test(d.email))) errors.email = "invalid";
  if (d.phone && (d.phone.length > LIMITS.phone || !PHONE_RE.test(d.phone))) errors.phone = "invalid";
  if (d.message.length > LIMITS.message) errors.message = "too_long";
  if (body.privacy !== true) errors.privacy = "required";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[contacto] Faltan variables de entorno:", [!apiKey && "RESEND_API_KEY", !to && "CONTACT_TO_EMAIL"].filter(Boolean).join(", "));
    return Response.json({ ok: false }, { status: 500 });
  }

  const date = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", dateStyle: "full", timeStyle: "short" }).format(new Date());
  const rows: [string, string][] = [
    ["Nombre", d.name],
    ["Empresa", d.company],
    ["Número de personas", d.size || "—"],
    ["Teléfono", d.phone || "—"],
    ["Correo", d.email || "—"],
    ["Mensaje", d.message || "—"],
    ["Idioma", LANG_NAMES[d.lang] ?? (d.lang || "—")],
    ["Página de origen", d.page || "—"],
    ["Fecha y hora (Madrid)", date],
  ];

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;color:#1c2533">
<h1 style="margin:0 0 16px;font-size:18px;color:#13294b">Nueva solicitud desde la web</h1>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px;background:#fff;border:1px solid #e2e6ec">
${rows
  .map(
    ([k, v]) =>
      `<tr><th align="left" valign="top" style="padding:10px 14px;border-bottom:1px solid #e2e6ec;width:180px;font-size:13px;color:#5b6676;font-weight:normal">${escapeHtml(k)}</th><td style="padding:10px 14px;border-bottom:1px solid #e2e6ec;font-size:14px;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:16px 0 0;font-size:12px;color:#5b6676">${d.email ? "Puedes contestar directamente con «Responder»." : "No ha dejado correo: responde por teléfono."}</p>
</body></html>`;

  const text = `Nueva solicitud desde la web\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM || "Web Iparra Laboral <onboarding@resend.dev>",
      to,
      ...(d.email ? { replyTo: d.email } : {}),
      subject: `Nueva solicitud web · ${d.company} · ${d.name}`.replace(/\s+/g, " "),
      html,
      text,
    });
    if (error) {
      console.error("[contacto] Resend ha rechazado el envío:", error.name, error.message);
      return Response.json({ ok: false }, { status: 500 });
    }
  } catch (e) {
    console.error("[contacto] Error al enviar con Resend:", e instanceof Error ? e.message : e);
    return Response.json({ ok: false }, { status: 500 });
  }

  return Response.json({ ok: true });
}

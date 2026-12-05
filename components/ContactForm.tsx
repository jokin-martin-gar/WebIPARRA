"use client";

import { CheckCircle2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { fill } from "@/lib/text";
import type { Messages } from "@/messages/es";

type F = Messages["contact"]["form"];
type Field = "name" | "company" | "size" | "phone" | "email" | "message" | "privacy";
type Errors = Partial<Record<Field | "contact" | "send", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]{9,20}$/;

/**
 * Formulario de contacto sin backend propio.
 * - Con NEXT_PUBLIC_FORM_ENDPOINT (Formspree o similar): envío por fetch.
 * - Sin variable: abre el correo del visitante con el mensaje preparado (mailto).
 */
export function ContactForm({ t, privacyHref }: { t: F; privacyHref: string }) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto">("idle");

  function validate(d: FormData): Errors {
    const e: Errors = {};
    const v = (k: string) => String(d.get(k) ?? "").trim();
    if (!v("name")) e.name = t.errors.name;
    if (!v("company")) e.company = t.errors.company;
    if (!v("phone") && !v("email")) e.contact = t.errors.contact;
    if (v("email") && !EMAIL_RE.test(v("email"))) e.email = t.errors.email;
    if (v("phone") && !PHONE_RE.test(v("phone"))) e.phone = t.errors.phone;
    if (!d.get("privacy")) e.privacy = t.errors.privacy;
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const d = new FormData(ev.currentTarget);
    if (d.get("_gotcha")) return; // trampa para bots
    const e = validate(d);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = ev.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    const data = {
      nombre: String(d.get("name")).trim(),
      empresa: String(d.get("company")).trim(),
      personas: String(d.get("size") ?? ""),
      telefono: String(d.get("phone") ?? "").trim(),
      correo: String(d.get("email") ?? "").trim(),
      mensaje: String(d.get("message") ?? "").trim(),
    };

    if (!site.formEndpoint) {
      const body = Object.entries(data)
        .filter(([, val]) => val)
        .map(([k, val]) => `${k}: ${val}`)
        .join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: t.mailSubject, ...(data.correo ? { _replyto: data.correo } : {}) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.current?.reset();
    } catch {
      setStatus("idle");
      setErrors({ send: fill(t.errors.send) });
    }
  }

  if (status === "sent" || status === "mailto") {
    return (
      <div className="card flex gap-4 p-6 md:p-8" role="status">
        <CheckCircle2 size={24} strokeWidth={1.5} className="shrink-0 text-ok" aria-hidden="true" />
        <p className="text-navy">{status === "sent" ? t.success : t.successMailto}</p>
      </div>
    );
  }

  const input =
    "mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-[1rem] text-ink placeholder:text-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";
  const cls = (k: Field) => `${input} ${errors[k] ? "border-bad" : "border-[#C9D0DA]"}`;
  const err = (k: Field | "contact") =>
    errors[k] ? (
      <p id={`err-${k}`} className="mt-1.5 text-sm text-bad">
        {errors[k]}
      </p>
    ) : null;
  const optional = <span className="font-normal text-muted"> ({t.optional})</span>;
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="card p-6 md:p-8">
      {hasErrors && !errors.send && (
        <p className="mb-5 rounded-md border border-bad/30 bg-bad/5 px-4 py-3 text-sm text-bad" role="alert">
          {t.errors.summary}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-medium text-ink">
            {t.name}
          </label>
          <input id="cf-name" name="name" autoComplete="name" required className={cls("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-company" className="text-sm font-medium text-ink">
            {t.company}
          </label>
          <input
            id="cf-company"
            name="company"
            autoComplete="organization"
            required
            className={cls("company")}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "err-company" : undefined}
          />
          {err("company")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-size" className="text-sm font-medium text-ink">
            {t.size}
            {optional}
          </label>
          <select id="cf-size" name="size" defaultValue="" className={cls("size")}>
            <option value="">{t.sizePlaceholder}</option>
            {t.sizeOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cf-phone" className="text-sm font-medium text-ink">
            {t.phone}
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={cls("phone")}
            aria-invalid={!!(errors.phone || errors.contact)}
            aria-describedby={["cf-contact-hint", errors.phone && "err-phone", errors.contact && "err-contact"].filter(Boolean).join(" ")}
          />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="cf-email" className="text-sm font-medium text-ink">
            {t.email}
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={cls("email")}
            aria-invalid={!!(errors.email || errors.contact)}
            aria-describedby={["cf-contact-hint", errors.email && "err-email", errors.contact && "err-contact"].filter(Boolean).join(" ")}
          />
          {err("email")}
        </div>
        <div className="-mt-3 sm:col-span-2">
          <p id="cf-contact-hint" className={`text-sm ${errors.contact ? "hidden" : "text-muted"}`}>
            {t.contactHint}
          </p>
          {err("contact")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="text-sm font-medium text-ink">
            {t.message}
            {optional}
          </label>
          <textarea id="cf-message" name="message" rows={4} placeholder={t.messageHint} className={`${cls("message")} resize-y`} />
        </div>

        {/* Trampa para bots: oculta a personas y lectores de pantalla */}
        <div className="hidden" aria-hidden="true">
          <label>
            No rellenar
            <input name="_gotcha" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="cf-privacy"
              name="privacy"
              type="checkbox"
              required
              className="mt-1 h-5 w-5 shrink-0 rounded border-[#C9D0DA] accent-navy"
              aria-invalid={!!errors.privacy}
              aria-describedby={errors.privacy ? "err-privacy cf-first-layer" : "cf-first-layer"}
            />
            <label htmlFor="cf-privacy" className="text-[0.95rem]">
              {t.privacyBefore}
              <a href={privacyHref} className="link" target="_blank" rel="noopener">
                {t.privacyLink}
              </a>
              {t.privacyAfter}
            </label>
          </div>
          {err("privacy")}
          <p id="cf-first-layer" className="mt-3 text-xs leading-relaxed text-muted">
            {fill(t.firstLayer)}
          </p>
        </div>
      </div>

      {errors.send && (
        <p className="mt-5 rounded-md border border-bad/30 bg-bad/5 px-4 py-3 text-sm text-bad" role="alert">
          {errors.send}
        </p>
      )}

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.submit}
      </button>
    </form>
  );
}

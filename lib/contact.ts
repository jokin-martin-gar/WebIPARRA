/**
 * Reglas del formulario de contacto, compartidas por el navegador (components/ContactForm.tsx)
 * y el servidor (app/api/contact/route.ts), para que validen lo mismo.
 */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[\d\s().-]{9,20}$/;

export const LIMITS = { name: 120, company: 120, size: 60, phone: 30, email: 200, message: 3000, page: 500 } as const;

/** Tiempo mínimo (ms) entre que se pinta el formulario y se envía. Por debajo, se trata como spam. */
export const MIN_FILL_MS = 3000;

/** Campos que el navegador envía a /api/contact/ (JSON). */
export type ContactPayload = {
  name: string;
  company: string;
  size: string;
  phone: string;
  email: string;
  message: string;
  privacy: boolean;
  lang: string;
  page: string;
  /** Trampa: campo oculto que una persona nunca rellena. */
  website: string;
  /** Milisegundos desde que se pintó el formulario hasta el envío (medidos en el navegador). */
  elapsed: number;
};

/** Códigos de error por campo; el navegador los traduce con los textos de messages/*.ts. */
export type ContactErrorKey = "name" | "company" | "contact" | "email" | "phone" | "privacy" | "message";

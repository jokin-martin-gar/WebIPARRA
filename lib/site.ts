/**
 * DATOS DE CONTACTO Y CONFIGURACIÓN GENERAL
 * Para cambiar un teléfono o el correo, edítalo aquí: se actualiza en toda la web
 * (cabecera, contacto, banda de precios, pie y páginas legales).
 */
export const site = {
  name: "Iparra Laboral",
  /** Dominio definitivo. [PENDIENTE: confirmar dominio] */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://iparralaboral.eus").replace(/\/$/, ""),
  email: "iparralaboral@gmail.com",
  phones: [
    { id: "maider", name: "Maider Artano", display: "+34 630 64 84 57", tel: "+34630648457" },
    { id: "joaquin", name: "Joaquin Martin", display: "+34 609 13 14 84", tel: "+34609131484" },
  ],
  office: { name: "Jakin", display: "943 51 96 88", tel: "+34943519688", contact: "Mª Jose Rodriguez" },
  /** Servicio de formularios (Formspree o similar). Sin variable, el formulario abre el correo. */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  /** URL ficticia que se ve en el marco del vídeo. */
  appUrl: "app.iparralaboral.eus",
} as const;

export const mailtoPrice = `mailto:${site.email}?subject=${encodeURIComponent("Quiero saber el precio para mi empresa")}`;

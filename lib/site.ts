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
  /** Titular del sitio (aviso legal, privacidad, cookies y primera capa del formulario). Persona física con nombre comercial. */
  owner: {
    name: "Joaquin Martin Garcia",
    nif: "73037923C",
    address: "Calle Morronguilleta, 11-13, Bajo, 20100 Errenteria (Gipuzkoa)",
  },
  /** Servicio de formularios (Formspree o similar). Sin variable, el formulario abre el correo. */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  /** URL ficticia que se ve en el marco del vídeo. */
  appUrl: "app.iparralaboral.eus",
} as const;

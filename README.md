# Iparra Laboral · web corporativa

Web en **Next.js (App Router) + TypeScript + Tailwind**, publicada en Vercel.
Las páginas se generan estáticas en el build; la única parte con servidor es el envío del formulario (`app/api/contact/route.ts`).

- Idiomas: castellano en `/` (por defecto), euskera en `/eu/` e inglés en `/en/`.
- Tipografías IBM Plex Sans y Plex Mono servidas desde el propio proyecto (`public/fonts/`, archivos de `@fontsource`, solo latino). Las de la primera pantalla se precargan.
- Sin analítica ni cookies que no sean técnicas.

## Arrancar la web

Necesitas Node 20 o superior.

```bash
npm install
npm run dev          # desarrollo en http://localhost:3000
npm run build        # compila la web (.next/)
npm start            # sirve la compilación en http://localhost:3100
```

Para publicar, basta con subir a `main`: Vercel ejecuta `npm run build` y la publica.

### Variables de entorno

En Vercel: **Settings → Environment Variables** (entorno *Production*, y también *Preview* si quieres probar el formulario en las vistas previas). En tu ordenador: copia `.env.example` como `.env.local`.

| Variable | Para qué sirve |
| --- | --- |
| `RESEND_API_KEY` | **Obligatoria para enviar el formulario.** Clave de Resend (resend.com → API Keys). Solo existe en el servidor: no lleva nunca el prefijo `NEXT_PUBLIC_`. |
| `CONTACT_TO_EMAIL` | **Obligatoria.** Dirección a la que llegan las solicitudes: `iparralaboral@gmail.com`. |
| `RESEND_FROM` | Opcional. Remitente de los correos. Si no se pone: `Web Iparra Laboral <onboarding@resend.dev>`. |
| `NEXT_PUBLIC_SITE_URL` | Dominio definitivo (por defecto `https://iparralaboral.es`). Se usa en las URL canónicas, el `sitemap.xml`, el `robots.txt` y Open Graph. |

Después de cambiar una variable hay que volver a desplegar (en Vercel: *Deployments → Redeploy*).

### Cómo funciona el formulario de contacto

1. `components/ContactForm.tsx` valida los datos en el navegador y los envía en JSON a `/api/contact/`.
2. `app/api/contact/route.ts` vuelve a validarlos (mismas reglas, en `lib/contact.ts`) y los envía con Resend a `CONTACT_TO_EMAIL`. El correo lleva una tabla con todos los campos, el idioma, la página de origen y la fecha y hora de Madrid. Con «Responder» se contesta directamente a quien escribió (si dejó su correo).
3. Antispam sin molestar: un campo oculto `website` que solo rellenan los robots y un tiempo mínimo de 3 segundos entre que se pinta el formulario y se envía. En los dos casos el servidor contesta `200` y no envía nada.
4. Respuestas: `200` si se envía, `400` con los campos no válidos, `500` si falla el envío o faltan variables. Los errores se ven en Vercel → *Logs* (líneas que empiezan por `[contacto]`).

**Remitente con dominio propio.** Con `onboarding@resend.dev`, Resend solo entrega correos a la dirección con la que se creó la cuenta de Resend: créala con `iparralaboral@gmail.com`. Para enviar desde el dominio:

1. En Resend → *Domains*, añade `iparralaboral.es` y crea en el DNS los registros que indique (SPF y DKIM; DMARC es recomendable).
2. Cuando aparezca como *Verified*, pon en Vercel `RESEND_FROM=Web Iparra Laboral <web@iparralaboral.es>` (o la dirección que prefieras de ese dominio).
3. Vuelve a desplegar.

## Cambiar teléfonos, textos y ejemplos

| Qué | Dónde |
| --- | --- |
| Teléfonos, correo, URL ficticia del marco del vídeo | `lib/site.ts`: se actualizan solos en toda la web, en los tres idiomas y en las páginas legales |
| Todos los textos | `messages/es.ts`, `messages/eu.ts` y `messages/en.ts`, con la misma estructura en los tres. TypeScript no compila si falta una clave en algún idioma. |
| Calculadora de ahorro: tareas, fórmulas, sectores, límites y los dos ejemplos | `lib/roi.ts` (ver «Calculadora» más abajo). Los textos de las tareas están en `messages/*.ts` → `roi.tasks`. |
| Ayudas públicas: programas, importes, enlaces oficiales, pasos, requisitos y fecha de revisión | `lib/grants.ts`, con los textos de los tres idiomas en el mismo archivo |
| Piezas del configurador «Elige solo lo que necesitas» y sus reglas de plan y nivel | `lib/pieces.ts` (ver «Configurador» más abajo) |
| Páginas legales | `messages/*.ts` → `legal`. Los datos pendientes están marcados como `[PENDIENTE: …]`. |
| Colores y tipografía | `tailwind.config.ts` y `app/globals.css` |
| Logotipo | `npm run logo` regenera los SVG de `public/brand/` y `components/brand/logo-paths.ts` |
| Imagen para redes sociales (`public/og.png`) | `npm run og` |

Las palabras **Esencial, Avanzado, Integral** (planes) y **Estándar, Conectada, Integración** (niveles de automatización) son nombres propios: se usan igual en los tres idiomas y significan lo mismo en toda la web.

### Control de precios

La web **no puede mostrar ninguna cifra de la tarifa de Iparra**. Antes de publicar un cambio, ejecuta:

```bash
npm run check:prices
```

Busca «€» en el código y solo deja pasar el ahorro de la calculadora y sus ejemplos, el coste por hora (INE) y los importes de las ayudas públicas (`lib/grants.ts`). El configurador no muestra precios: el botón abre un correo con la combinación elegida.

### Ayudas públicas (`lib/grants.ts`)

- `grantPrograms`: identificador y enlace oficial de cada programa (Industria Digitala, IA, Gipuzkoa Digitala / Datekin, Inplantalariak y FUNDAE).
- `grantsContent`: todos los textos por idioma (nombre, organismo, a quién va, qué cubre, importe, pasos, requisitos, quién hace qué, aviso legal y banda de contacto).
- Al revisar las convocatorias, cambia `reviewed` («Información revisada en diciembre de 2026») en los tres idiomas y comprueba que los enlaces siguen abiertos.

### Calculadora (`lib/roi.ts`)

Horas a la semana que se recuperan, según el número de personas (1-500, 25 por defecto):

| Tarea | Fórmula (h/semana) |
| --- | --- |
| Correo y pedidos | 3 h fijas |
| Informes de plantilla | 0,1 × personas, mínimo 1 |
| Partes de trabajo | 0,12 × personas |
| Documentos para clientes | 0,08 × personas |
| Recordatorios y avisos | 0,05 × personas, mínimo 1 |

- Jornadas al año = horas × 46 semanas / 8 h. Euros al año = horas × coste por hora × 46.
- Coste por hora editable, 26 €/h por defecto (coste laboral medio del INE, 26,18 €/h).
- Cada sector (industria, oficina, salud, hostelería) marca de inicio unas tareas: `defaultTasks`.
- Ejemplos (`roiExamples`): 10 personas con correo + informes → 4 h y 4.784 € al año; 50 personas con correo + partes + documentos → 13 h y 15.548 € al año.

### Configurador (`lib/pieces.ts`)

Dos familias: App Iparra (con «Informes con plantilla» como primer módulo) y automatizaciones. Cada pieza lleva el plan o el nivel que activa:

- Plan: **Esencial** (informes, panel, ficha, normativa); **Avanzado** si hay asistente o expedientes; **Integral** si hay simulador o varios centros.
- Automatizaciones: **Estándar** (correo, agenda, recordatorios); **Conectada** (partes, documentos); **Integración** (ERP o nóminas).
- `configOnly` marca las piezas que solo salen en el configurador (expedientes y varios centros), no en el diagrama.
- No se guarda nada: la selección solo vive en la página y se envía en el cuerpo del correo.

## Regrabar los vídeos cuando cambie la demo

Los vídeos se graban de la demo (`gestlaboral`) con Playwright y se codifican con ffmpeg. La demo no se modifica.

1. **Arranca la demo en modo producción**, en su carpeta:
   ```bash
   npm install && npm run build && npm start      # http://localhost:3000
   ```
   No hace falta reiniciar su estado a mano: cada grabación abre un navegador limpio, y como el estado vive en `localStorage`, equivale a Ajustes → Reiniciar demo.
2. **Graba**, en esta carpeta:
   ```bash
   npm run record       # recordings/demo.webm, recordings/markers.json y los posters en public/videos/
   ```
   Si la demo está en otra dirección: `DEMO_URL=http://localhost:4000 npm run record` (en PowerShell: `$env:DEMO_URL="http://localhost:4000"; npm run record`).
3. **Codifica**:
   ```bash
   npm run encode       # MP4 (H.264) + WebM (VP9) del vídeo principal, la versión móvil, los 4 clips y las 2 capturas fijas
   ```
   Necesita ffmpeg (en Windows: `winget install Gyan.FFmpeg`) o la variable `FFMPEG_PATH`.
4. Revisa los vídeos y los posters en `public/videos/` y haz `npm run build`.

El guion del recorrido está en `scripts/record-demo.ts`: login, inicio, asistente (`/asistente?caso=conflicto-noche` y «Generar documento»), ficha de una persona, normativa, simulador (`/simulador?escenario=ampliacion`), informes y vuelta al inicio. Si cambian los textos de los botones de la demo, hay que ajustar los selectores de ese archivo. Los tiempos de las capturas fijas del panel y de la normativa están en `scripts/encode-videos.ts` (`STILLS`).

Objetivos de tamaño: vídeo principal por debajo de 6 MB y cada clip por debajo de 2 MB (el script muestra los tamaños al terminar).

## Estructura

```
app/(es)/            castellano: portada y páginas legales en la raíz
app/[lang]/          euskera e inglés (/eu/, /en/)
app/sitemap.ts, app/robots.ts, app/icon.svg
components/          secciones, vídeo de la demo, calculadora, formulario, cabecera y pie
lib/                 datos de contacto, idiomas, calculadora (roi.ts), ayudas (grants.ts), piezas (pieces.ts), SEO
messages/            textos de los tres idiomas
public/brand/        logotipos (horizontal, apilado y en blanco) e isotipo
public/fonts/        IBM Plex Sans y Mono (woff2)
public/videos/       vídeos, clips, posters y capturas de la demo
scripts/             logotipo, grabación, codificación, imagen Open Graph y control de precios
```

## Pendientes

- **Textos legales**: revisión por un profesional. El párrafo sobre Resend de la política de privacidad está marcado en el código con `[REVISAR LEGAL]`.
- **Revisión del euskera** por una persona nativa: todo `messages/eu.ts` y los textos en euskera de `lib/grants.ts` y `lib/pieces.ts` (marcados con `// REVISAR EUSKERA (nativo)`). Los textos legales en euskera se muestran de momento en castellano, con un aviso.
- **Dominio**: confirmar el definitivo y ponerlo en `NEXT_PUBLIC_SITE_URL` (la imagen `og.png` también lo cita: regenerarla con `npm run og` si cambia).
- **Formulario**: verificar `iparralaboral.es` en Resend y poner `RESEND_FROM` con una dirección de ese dominio.
- **Cookies**: comprobar si el hosting definitivo instala alguna cookie técnica.
- **Fotos del equipo**: ahora se muestran las iniciales.
- **Ayudas**: revisar en 2027 las nuevas convocatorias y actualizar lib/grants.ts.

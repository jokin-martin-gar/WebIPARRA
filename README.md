# Iparra Laboral · web corporativa

Sitio estático en **Next.js (App Router) + TypeScript + Tailwind**, exportado con `output: "export"`.
Se puede alojar en Vercel o en cualquier hosting que sirva archivos estáticos.

- Idiomas: castellano en `/` (por defecto), euskera en `/eu/` e inglés en `/en/`.
- Tipografías IBM Plex Sans y Plex Mono servidas desde el propio proyecto (`@fontsource`, solo latino).
- Sin analítica ni cookies que no sean técnicas, y sin backend propio.

## Arrancar la web

Necesitas Node 20 o superior.

```bash
npm install
npm run dev          # desarrollo en http://localhost:3000
npm run build        # genera el sitio estático en out/
npm start            # sirve out/ en http://localhost:3100
```

Para publicar, sube la carpeta `out/` (o conecta el repositorio a Vercel, que ejecuta `npm run build`).

### Variables de entorno (opcionales)

Créalas en `.env.local` o en el panel del hosting:

| Variable | Para qué sirve |
| --- | --- |
| `NEXT_PUBLIC_FORM_ENDPOINT` | URL del servicio de formularios (por ejemplo, `https://formspree.io/f/xxxxxx`). Sin ella, el formulario abre el programa de correo del visitante con el mensaje ya escrito, dirigido a `iparralaboral@gmail.com`. |
| `NEXT_PUBLIC_SITE_URL` | Dominio definitivo (por defecto `https://iparralaboral.eus`). Se usa en las URL canónicas, el `sitemap.xml`, el `robots.txt` y Open Graph. |

Después de cambiar una variable hay que volver a ejecutar `npm run build`.

## Cambiar teléfonos, textos y ejemplos

| Qué | Dónde |
| --- | --- |
| Teléfonos, correo, correo de Maria Jose Rodriguez, URL ficticia del marco del vídeo | `lib/site.ts`: se actualizan solos en toda la web, en los tres idiomas y en las páginas legales |
| Todos los textos | `messages/es.ts`, `messages/eu.ts` y `messages/en.ts`, con la misma estructura en los tres. TypeScript no compila si falta una clave en algún idioma. |
| Ejemplos de ahorro (horas por tarea, coste por hora, semanas) y límites de la calculadora | `lib/roi.ts`. Los nombres de las tareas están en `messages/*.ts` → `roi.tasks`. |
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

Busca «€» en el código y solo deja pasar el coste por hora del INE, los ejemplos de ahorro y la calculadora.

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
lib/                 datos de contacto, idiomas, ejemplos de ahorro, SEO
messages/            textos de los tres idiomas
public/brand/        logotipos (horizontal, apilado y en blanco) e isotipo
public/videos/       vídeos, clips, posters y capturas de la demo
scripts/             logotipo, grabación, codificación, imagen Open Graph y control de precios
```

## Pendientes

- **Datos legales**: titular, NIF, domicilio, datos registrales, plazo de conservación, proveedores (alojamiento, formularios, correo) y fuero. Buscar `[PENDIENTE` en `messages/`.
- **Revisión del euskera** por una persona nativa: todo `messages/eu.ts` (marcado con `// REVISAR EUSKERA (nativo)`). Los textos legales en euskera se muestran de momento en castellano, con un aviso.
- **Dominio**: confirmar el definitivo y ponerlo en `NEXT_PUBLIC_SITE_URL` (la imagen `og.png` también lo cita: regenerarla con `npm run og` si cambia).
- **Formulario**: crear la cuenta en Formspree (o similar) y poner `NEXT_PUBLIC_FORM_ENDPOINT`. Añadir ese proveedor a la política de privacidad.
- **Cookies**: comprobar si el hosting definitivo instala alguna cookie técnica.
- **Fotos del equipo**: ahora se muestran las iniciales.

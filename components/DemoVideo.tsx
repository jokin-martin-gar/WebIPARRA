"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { site } from "@/lib/site";

/**
 * true cuando el elemento está a menos de ~800 px de la pantalla (y ya no vuelve a false).
 * Sirve para no descargar posters ni capturas de la parte baja de la página al cargar la portada.
 */
function useNear(ref: RefObject<HTMLElement | null>, initial = false) {
  const [near, setNear] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (near || !el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, near]);
  return near;
}

type Props = {
  /** Nombre base en /public/videos (sin extensión): demo, clip-asistente… */
  name: string;
  /** Versión ligera para móvil (opcional). */
  mobileName?: string;
  /** Descripción del vídeo para lectores de pantalla. */
  label: string;
  playLabel: string;
  badge?: { text: string; href: string };
  /** Etiqueta pequeña "Datos ficticios". */
  note?: string;
  size?: "lg" | "sm";
  priority?: boolean;
};

/**
 * Vídeo de la demo dentro de un marco de navegador.
 * Sin controles ni interacción: no se puede pausar, saltar ni pulsar dentro.
 * Solo empieza a cargarse cuando es visible; si el sistema pide reducir movimiento,
 * se muestra el poster con un botón "Ver vídeo".
 */
export function DemoVideo({ name, mobileName, label, playLabel, badge, note, size = "lg", priority }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const [src, setSrc] = useState<string | null>(null);
  const [reduced, setReduced] = useState(false);
  const [userStarted, setUserStarted] = useState(false);
  // El vídeo principal lleva su poster desde el HTML; los clips, solo al acercarse.
  const near = useNear(wrap, !!priority);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const pick = () => (mobileName && window.matchMedia("(max-width: 767px)").matches ? mobileName : name);

  // Carga y reproduce solo cuando el vídeo entra en pantalla; se detiene fuera de ella.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        const v = video.current;
        if (entry.isIntersecting) {
          if (reduced && !userStarted) return;
          if (!src) setSrc(pick());
          else v?.play().catch(() => {});
        } else {
          v?.pause();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, userStarted, src]);

  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    v.load();
    v.play().catch(() => {});
  }, [src]);

  const start = () => {
    setUserStarted(true);
    if (!src) setSrc(pick());
    else video.current?.play().catch(() => {});
  };

  const showPlayButton = reduced && !userStarted;
  const poster = `/videos/${name}-poster.webp`;

  return (
    <figure className={`overflow-hidden rounded-lg border border-line bg-white ${size === "lg" ? "shadow-frame" : "shadow-soft"}`}>
      {/* Barra del navegador */}
      <div className="flex items-center gap-3 border-b border-line bg-paper px-3 py-2" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D5DAE1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D5DAE1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D5DAE1]" />
        </span>
        <span
          className={`mx-auto truncate rounded border border-line bg-white px-3 py-0.5 text-center font-mono text-muted ${size === "lg" ? "w-1/2 min-w-[11rem] text-xs" : "w-2/3 text-[0.7rem]"}`}
        >
          {site.appUrl}
        </span>
        <span className="w-[42px]" />
      </div>

      <div ref={wrap} className="relative aspect-video bg-paper" onContextMenu={(e) => e.preventDefault()}>
        {priority && (
          // Vídeo principal: el poster va como imagen con dos tamaños (960 px en móvil, 1600 px en escritorio),
          // así el móvil no descarga el grande. El vídeo, transparente hasta que arranca, queda encima.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            srcSet={`/videos/${name}-poster-960.webp 960w, ${poster} 1600w`}
            sizes="(min-width: 1024px) 680px, 100vw"
            alt=""
            width={1600}
            height={900}
            decoding="async"
            className="demo-video absolute inset-0 h-full w-full object-cover"
          />
        )}
        <video
          ref={video}
          className="demo-video absolute inset-0 h-full w-full object-cover"
          poster={!priority && near ? poster : undefined}
          muted
          loop
          playsInline
          autoPlay={!reduced}
          preload={priority ? "metadata" : "none"}
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          controlsList="nodownload noplaybackrate nofullscreen noremoteplayback"
          tabIndex={-1}
          aria-label={label}
          onContextMenu={(e) => e.preventDefault()}
          onPause={(e) => {
            // Si algo externo lo pausa mientras está en pantalla, sigue reproduciéndose.
            if (visible.current && !document.hidden && (!reduced || userStarted)) e.currentTarget.play().catch(() => {});
          }}
        >
          {src && (
            <>
              <source src={`/videos/${src}.webm`} type="video/webm" />
              <source src={`/videos/${src}.mp4`} type="video/mp4" />
            </>
          )}
        </video>

        {showPlayButton && (
          <div className="absolute inset-0 flex items-center justify-center bg-night/20">
            <button type="button" onClick={start} className="btn-navy shadow-frame">
              <Play size={16} strokeWidth={1.75} aria-hidden="true" />
              {playLabel}
            </button>
          </div>
        )}

        {note && (
          <span className="absolute left-2 top-2 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted" aria-hidden="true">
            {note}
          </span>
        )}

        {badge && (
          <a
            href={badge.href}
            className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-md border border-white/20 bg-night/90 px-3 py-1.5 text-xs font-medium text-white hover:bg-night"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-copper-bright" aria-hidden="true" />
            {badge.text}
          </a>
        )}
      </div>
    </figure>
  );
}

/** Captura fija de la demo en el mismo marco (para los módulos sin clip). */
export function DemoStill({ src, alt, note }: { src: string; alt: string; note?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const near = useNear(box);
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
      <div className="flex items-center gap-3 border-b border-line bg-paper px-3 py-2" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D5DAE1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D5DAE1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D5DAE1]" />
        </span>
        <span className="mx-auto w-2/3 truncate rounded border border-line bg-white px-3 py-0.5 text-center font-mono text-[0.7rem] text-muted">
          {site.appUrl}
        </span>
        <span className="w-[42px]" />
      </div>
      <div ref={box} className="relative aspect-video bg-paper" role={near ? undefined : "img"} aria-label={near ? undefined : alt}>
        {near && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} loading="lazy" decoding="async" width={1280} height={720} className="demo-video absolute inset-0 h-full w-full object-cover" />
        )}
        {note && (
          <span className="absolute left-2 top-2 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted" aria-hidden="true">
            {note}
          </span>
        )}
      </div>
    </figure>
  );
}

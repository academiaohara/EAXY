"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, ChevronUp, Maximize2, Minimize2, PictureInPicture2, Undo2 } from "lucide-react";

type Box = { x: number; y: number; w: number };

/** Tiradores de tamaño: bordes y esquinas, con hacia dónde crece cada uno en horizontal (`h`) y vertical (`v`). */
const HANDLES = [
  { dir: "n", h: 0, v: -1 },
  { dir: "s", h: 0, v: 1 },
  { dir: "e", h: 1, v: 0 },
  { dir: "w", h: -1, v: 0 },
  { dir: "ne", h: 1, v: -1 },
  { dir: "nw", h: -1, v: -1 },
  { dir: "se", h: 1, v: 1 },
  { dir: "sw", h: -1, v: 1 },
] as const;
type Handle = (typeof HANDLES)[number];

const MIN_W = 260;
const MARGIN = 12;
/** Barra + márgenes de la ventana, por encima del dibujo (marco 480 × 320). */
const CHROME_H = 48;
const heightFor = (w: number) => (w * 320) / 480 + CHROME_H;

/** La ventana entera queda dentro de la pantalla: si no cabe de alto, se estrecha; luego se sube lo que haga falta. */
const clampBox = (box: Box): Box => {
  const maxW = Math.min(window.innerWidth - 2 * MARGIN, ((window.innerHeight - 2 * MARGIN - CHROME_H) * 480) / 320);
  const w = Math.min(Math.max(box.w, MIN_W), Math.max(maxW, MIN_W));
  return {
    w,
    x: Math.min(Math.max(box.x, MARGIN), window.innerWidth - w - MARGIN),
    y: Math.max(Math.min(box.y, window.innerHeight - heightFor(w) - MARGIN), MARGIN),
  };
};

/**
 * Dibujo de la pizarra dentro de una ventanita: en su sitio lleva una barra con «minimizar» y «abrir en ventana».
 * En ventana se puede mover (arrastrando la barra), cambiar de tamaño (desde cualquier borde o esquina; el dibujo
 * guarda su proporción y el lado contrario queda quieto), maximizar («maximizar» o doble clic en la barra) y minimizar; «Devolver» la deja otra vez en su sitio y con su tamaño inicial.
 *
 * La ventana se pinta en `document.body` (la hoja lleva un `transform` que rompería `position: fixed`), dentro de
 * un `nb-reader` + `pz-board` para que el dibujo conserve los estilos de la pizarra.
 */
export function FigureWindow({ title, children }: { title: string; children: ReactNode }) {
  const dock = useRef<HTMLDivElement>(null);
  const [floating, setFloating] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [box, setBox] = useState<Box>({ x: 0, y: 0, w: 480 });
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const resize = useRef<{ id: number; px: number; py: number; start: Box; handle: Handle } | null>(null);

  // Al desplegar el dibujo en su sitio, si cae por debajo de lo visible de la pizarra, se desplaza hasta él.
  const unfolded = useRef(false);
  useEffect(() => {
    if (minimized || floating || !unfolded.current) return;
    unfolded.current = false;
    dock.current?.scrollIntoView({ block: "nearest" });
  }, [minimized, floating]);

  // Si la ventana del navegador encoge, la ventana del dibujo sigue dentro.
  useEffect(() => {
    if (!floating) return;
    const onResize = () => setBox((prev) => clampBox(prev));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [floating]);

  const popOut = () => {
    const rect = dock.current?.getBoundingClientRect();
    const w = Math.max((rect?.width ?? 320) * 1.6, 440);
    setBox(clampBox({ x: (rect?.right ?? window.innerWidth) - w, y: (rect?.top ?? 80) - 8, w }));
    setMinimized(false);
    setMaximized(false);
    setFloating(true);
  };
  const restore = () => {
    setFloating(false);
    setMinimized(false);
    setMaximized(false);
  };

  const onBarDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (maximized || event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, dx: event.clientX - box.x, dy: event.clientY - box.y };
  };
  const onBarMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    setBox((prev) => clampBox({ ...prev, x: event.clientX - d.dx, y: event.clientY - d.dy }));
  };
  const onGripDown = (handle: Handle) => (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    resize.current = { id: event.pointerId, px: event.clientX, py: event.clientY, start: box, handle };
  };
  const onGripMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const r = resize.current;
    if (!r || r.id !== event.pointerId) return;
    const { start, handle } = r;
    // Lo que crece el ancho según cada eje; en una esquina manda el que más se ha movido.
    const byX = handle.h * (event.clientX - r.px);
    const byY = (handle.v * (event.clientY - r.py) * 480) / 320;
    const dw = handle.h === 0 ? byY : handle.v === 0 ? byX : Math.abs(byX) > Math.abs(byY) ? byX : byY;
    const w = clampBox({ ...start, w: start.w + dw }).w;
    const x = handle.h === -1 ? start.x + start.w - w : handle.h === 0 ? start.x + (start.w - w) / 2 : start.x;
    const y = handle.v === -1 ? start.y + heightFor(start.w) - heightFor(w) : start.y;
    setBox(clampBox({ x, y, w }));
  };

  const toggleMin = (
    <button
      type="button"
      className="pz-win-btn"
      onClick={() => {
        if (minimized) unfolded.current = true;
        setMinimized((value) => !value);
      }}
      aria-label={minimized ? "Mostrar el dibujo" : "Minimizar el dibujo"}
      title={minimized ? "Mostrar" : "Minimizar"}
    >
      {minimized ? <ChevronDown size={14} aria-hidden /> : <ChevronUp size={14} aria-hidden />}
    </button>
  );

  if (!floating) {
    return (
      <div ref={dock} className="pz-win pz-win-docked" data-minimized={minimized || undefined} data-testid="figure-window">
        <div className="pz-win-bar">
          <span className="pz-win-title">{title}</span>
          {toggleMin}
          <button
            type="button"
            className="pz-win-btn"
            onClick={popOut}
            aria-label="Abrir el dibujo en una ventana"
            title="Abrir en ventana"
            data-testid="figure-window-popout"
          >
            <PictureInPicture2 size={14} aria-hidden />
          </button>
        </div>
        {!minimized && <div className="pz-win-body">{children}</div>}
      </div>
    );
  }

  const style = maximized ? undefined : { left: box.x, top: box.y, width: box.w };

  return (
    <>
      <div ref={dock} className="pz-win-placeholder">
        <span>El dibujo está en una ventana.</span>
        <button type="button" className="pz-win-link" onClick={restore}>
          Devolver aquí
        </button>
      </div>
      {createPortal(
        <div className="nb-reader pz-win-layer">
          <div
            className="pz-board pz-win pz-win-floating"
            data-maximized={maximized || undefined}
            data-minimized={minimized || undefined}
            style={style}
            role="dialog"
            aria-label={title}
            data-testid="figure-window-floating"
          >
            <div
              className="pz-win-bar"
              onPointerDown={onBarDown}
              onPointerMove={onBarMove}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              onDoubleClick={(event) => {
                if (!(event.target as HTMLElement).closest("button")) setMaximized((value) => !value);
              }}
            >
              <span className="pz-win-title">{title}</span>
              {toggleMin}
              <button
                type="button"
                className="pz-win-btn"
                onClick={() => {
                  setMaximized((value) => !value);
                  setMinimized(false);
                }}
                aria-label={maximized ? "Reducir la ventana" : "Maximizar la ventana"}
                title={maximized ? "Reducir" : "Maximizar"}
              >
                {maximized ? <Minimize2 size={14} aria-hidden /> : <Maximize2 size={14} aria-hidden />}
              </button>
              <button
                type="button"
                className="pz-win-btn"
                onClick={restore}
                aria-label="Devolver el dibujo a su sitio"
                title="Devolver a su sitio"
                data-testid="figure-window-restore"
              >
                <Undo2 size={14} aria-hidden />
              </button>
            </div>
            {!minimized && <div className="pz-win-body">{children}</div>}
            {!minimized && !maximized && (
              <>
                {HANDLES.map((handle) => (
                  <span
                    key={handle.dir}
                    className={handle.dir === "se" ? "pz-win-edge pz-win-grip" : "pz-win-edge"}
                    data-dir={handle.dir}
                    data-testid={`figure-window-resize-${handle.dir}`}
                    aria-hidden
                    onPointerDown={onGripDown(handle)}
                    onPointerMove={onGripMove}
                    onPointerUp={() => (resize.current = null)}
                    onPointerCancel={() => (resize.current = null)}
                  />
                ))}
              </>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

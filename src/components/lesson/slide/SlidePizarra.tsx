"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
} from "lucide-react";
import { buildSlideAnim } from "@/components/lesson/anim/registry";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { SlideBlockView } from "@/components/lesson/slide/SlideBlocks";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import type { SlideBlock, SlideStep } from "@/lib/lesson/types";

const CLAVE = "eaxy-pizarra";

function leerPizarra(): boolean {
  try {
    // Dibujo Técnico conserva su lienzo de siempre: la hoja de libreta es solo para las demás asignaturas.
    if (/\/curso\/dibujo-tecnico-/.test(window.location.pathname)) return false;
    const q =new URLSearchParams(window.location.search).get("pizarra");
    if (q === "0") window.sessionStorage.setItem(CLAVE, "0");
    if (q === "1") window.sessionStorage.removeItem(CLAVE);
    return window.sessionStorage.getItem(CLAVE) !== "0";
  } catch {
    return true;
  }
}

/**
 * PROTOTIPO: maquetación «hoja de libreta» de las diapositivas y los tests. Se activa con `?pizarra=1` en la URL (queda recordado
 * en la pestaña) y se desactiva con `?pizarra=0`. En los cursos de Dibujo Técnico no se aplica nunca.
 */
export function usePizarra(): boolean {
  return useSyncExternalStore(
    () => () => {},
    leerPizarra,
    () => false,
  );
}

/** Bloques que se «escriben en la hoja» cuando la diapositiva no trae visual propia. */
const DE_PIZARRA = new Set<SlideBlock["kind"]>([
  "formula",
  "example",
  "facts",
  "relations",
  "compare",
  "figure",
  "story",
  "anim",
  "tool",
  "steps",
]);

function repartir(step: SlideStep): {
  pizarra: SlideBlock[];
  lado: SlideBlock[];
} {
  if (step.visual) return { pizarra: [step.visual], lado: step.blocks };
  let pizarra = step.blocks.filter((b) => DE_PIZARRA.has(b.kind));
  if (pizarra.length === 0) {
    const clave =
      step.blocks.find((b) => b.kind === "definition" || b.kind === "rule") ??
      step.blocks[0];
    pizarra = clave ? [clave] : [];
  }
  return { pizarra, lado: step.blocks.filter((b) => !pizarra.includes(b)) };
}

const BTN =
  "inline-flex items-center gap-1 rounded-lg border border-[color:var(--stage-border,#3d4f66)] px-3 py-1.5 text-sm font-semibold text-[color:var(--stage-ink,#fff)] hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35";

const SOLO = new Set<SlideBlock["kind"]>(["tool", "figure", "anim", "bench"]);

/**
 * Reparte los bloques en partes que caben de verdad en su hueco: se pintan todos, invisibles, en un medidor del mismo tamaño y se
 * cortan donde dejan de caber. Los visuales grandes (herramienta, figura, animación) van siempre solos.
 */
function usePaginas(blocks: SlideBlock[], gap: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [cortes, setCortes] = useState<number[]>([0]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      const alto = el.clientHeight;
      const inicios = [0];
      let suma = 0;
      Array.from(el.children).forEach((c, i) => {
        const h = c.getBoundingClientRect().height;
        const primero = i === inicios[inicios.length - 1];
        const solo =
          SOLO.has(blocks[i]?.kind) || (i > 0 && SOLO.has(blocks[i - 1]?.kind));
        if (!primero && (solo || suma + gap + h > alto)) {
          inicios.push(i);
          suma = h;
        } else {
          suma += (primero ? 0 : gap) + h;
        }
      });
      setCortes((prev) => (prev.join() === inicios.join() ? prev : inicios));
    };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [blocks, gap]);
  const paginas = useMemo(
    () =>
      cortes
        .map((a, k) => blocks.slice(a, cortes[k + 1] ?? blocks.length))
        .filter((pg) => pg.length > 0),
    [blocks, cortes],
  );
  return { ref, paginas };
}

/**
 * Lo que no se puede partir (una herramienta alta, una figura) se encoge lo justo para caber en la hoja: nunca hay scroll.
 * Devuelve la escala (≤ 1) para el contenido, medida frente al alto útil de su contenedor.
 */
function useEncaje() {
  const ref = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(1);
  useEffect(() => {
    const el = ref.current;
    const caja = el?.parentElement;
    if (!el || !caja) return;
    const medir = () => {
      const zoom = Number(el.style.zoom) || 1;
      const natural = el.getBoundingClientRect().height / zoom;
      const estilo = getComputedStyle(caja);
      const util =
        (caja.parentElement?.clientHeight ?? caja.clientHeight) -
        parseFloat(estilo.paddingTop) -
        parseFloat(estilo.paddingBottom);
      if (natural <= 0 || util <= 0) return;
      const nueva = Math.max(
        0.6,
        Math.min(1, Math.floor((util / natural) * 100) / 100),
      );
      setEscala((prev) => (Math.abs(prev - nueva) < 0.011 ? prev : nueva));
    };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    ro.observe(caja.parentElement ?? caja);
    return () => ro.disconnect();
  }, []);
  return { ref, escala };
}

const CAJA_HOJA = "mx-auto w-full max-w-xl [zoom:1.3]";

/**
 * Diapositiva con la disposición de la mesa de dibujo: una hoja grande a la izquierda (animación, herramienta, figura o lo que el
 * profesor escribiría) y la explicación a la derecha. Todo va **por partes** y sin scroll: con Anterior / Siguiente (siempre abajo,
 * en la columna derecha) se recorren primero las partes de la teoría y después los pasos de la animación; si no hay animación,
 * las partes de la hoja y las del texto avanzan a la vez.
 */
export function SlidePizarra({ step }: { step: SlideStep }) {
  const { pizarra, lado } = useMemo(() => repartir(step), [step]);
  const anim =
    pizarra.length === 1 && pizarra[0].kind === "anim" ? pizarra[0] : null;
  const built = useMemo(
    () =>
      anim ? buildSlideAnim(anim.scene, anim.params, anim.captions) : null,
    [anim],
  );
  const reducido = useReducedMotion();
  const pasosAnim = built ? Math.max(1, built.captions.length) : 0;
  const hojaBloques = useMemo(() => (built ? [] : pizarra), [built, pizarra]);
  const { ref: medHoja, paginas: pagHoja } = usePaginas(hojaBloques, 20);
  const { ref: medLado, paginas: pagLado } = usePaginas(lado, 16);
  const { ref: refCabe, escala } = useEncaje();
  // Con animación: primero las partes de la teoría (la animación espera en su primer paso) y después los pasos de la animación, cada
  // uno con su texto en grande. Así teoría y texto del paso nunca compiten por el mismo hueco. Sin animación: hoja y texto a la vez.
  const previas = built ? pagLado.length : 0;
  const total = built
    ? previas + pasosAnim
    : Math.max(1, pagHoja.length, pagLado.length);
  const [pasoPedido, setPaso] = useState(0);
  const paso = Math.min(pasoPedido, total - 1);
  const [reproduciendo, setReproduciendo] = useState(true);
  const beatMs = anim?.beatMs ?? built?.beatMs ?? 5600;
  const enAnim = Boolean(built) && paso >= previas;
  const beat = enAnim ? paso - previas : 0;
  const activo = enAnim && reproduciendo && !reducido && paso < total - 1;

  useEffect(() => {
    if (!activo) return;
    const t = window.setTimeout(
      () => setPaso((p) => Math.min(total - 1, p + 1)),
      beatMs,
    );
    return () => window.clearTimeout(t);
  }, [activo, paso, beatMs, total]);

  const iLado = built ? paso : Math.min(paso, pagLado.length - 1);
  const iHoja = Math.min(paso, pagHoja.length - 1);
  const ladoAhora = enAnim ? [] : (pagLado[iLado] ?? []);
  const hojaAhora = pagHoja[iHoja] ?? [];
  const texto = built?.captions[beat] ?? "";

  return (
    <section
      className="grid h-full min-h-0 gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8"
      data-testid="slide-pizarra"
      data-beat={beat}
      data-paso={paso}
    >
      <div
        className="hoja-libreta relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden"
        data-testid="slide-pizarra-tablero"
      >
        <div
          className="pointer-events-none invisible absolute inset-x-0 inset-y-6 pl-16 pr-6"
          aria-hidden
          inert
        >
          <div ref={medHoja} className="flex h-full flex-col">
            {hojaBloques.map((b, i) => (
              <div
                key={i}
                className={SOLO.has(b.kind) ? "h-full w-full" : CAJA_HOJA}
              >
                {SOLO.has(b.kind) ? null : <SlideBlockView block={b} />}
              </div>
            ))}
          </div>
        </div>
        <div className="pizarra-tinta flex max-h-full w-full min-w-0 flex-col justify-center overflow-hidden py-6 pl-16 pr-6">
          <div ref={refCabe} style={{ zoom: escala }}>
            {built ? (
              <div className="w-full" role="img" aria-label={built.label}>
                {built.render(beat)}
              </div>
            ) : (
              <div
                key={iHoja}
                className="lesson-idea-enter flex flex-col gap-5"
              >
                {hojaAhora.map((b, i) => (
                  <div
                    key={i}
                    className={SOLO.has(b.kind) ? "w-full" : CAJA_HOJA}
                  >
                    <SlideBlockView block={b} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col py-2">
        <div className="relative flex min-h-0 flex-1 flex-col pt-[3%]">
          <div
            className="pointer-events-none invisible absolute inset-x-0 bottom-0 top-[3%] pr-1"
            aria-hidden
            inert
          >
            <div ref={medLado} className="flex h-full flex-col">
              {lado.map((b, i) => (
                <div key={i}>
                  <SlideBlockView block={b} />
                </div>
              ))}
            </div>
          </div>
          <div
            key={iLado}
            className="lesson-idea-enter flex min-h-0 flex-1 flex-col gap-4 overflow-hidden pr-1"
            data-testid="slide-pizarra-texto"
          >
            {ladoAhora.map((b, i) => (
              <SlideBlockView key={i} block={b} />
            ))}
            {enAnim ? (
              <MathRenderer
                text={texto}
                emphasis="mark-alternate"
                className={`block font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty] ${texto.length > 300 ? "text-[1.3rem]" : "text-[1.5rem]"}`}
              />
            ) : null}
          </div>
        </div>

        {total > 1 ? (
          <div
            className="flex shrink-0 flex-wrap items-center gap-3 pt-3"
            data-testid="slide-pizarra-nav"
          >
            <button
              type="button"
              className={BTN}
              disabled={paso === 0}
              onClick={() => {
                setReproduciendo(false);
                setPaso(paso - 1);
              }}
              data-testid="slide-pizarra-anterior"
            >
              <ChevronLeftIcon className="size-4" aria-hidden />
              Anterior
            </button>
            <span
              className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--stage-accent,#58c4dd)]"
              data-testid="slide-pizarra-paso"
            >
              Paso {paso + 1} de {total}
            </span>
            <button
              type="button"
              className={BTN}
              disabled={paso === total - 1}
              onClick={() => {
                setReproduciendo(false);
                setPaso(paso + 1);
              }}
              data-testid="slide-pizarra-siguiente"
            >
              Siguiente
              <ChevronRightIcon className="size-4" aria-hidden />
            </button>
            {built ? (
              <>
                <button
                  type="button"
                  className={BTN}
                  onClick={() => setReproduciendo((v) => !v)}
                  aria-label={
                    activo ? "Pausar la animación" : "Reanudar la animación"
                  }
                >
                  {activo ? (
                    <PauseIcon className="size-4" aria-hidden />
                  ) : (
                    <PlayIcon className="size-4" aria-hidden />
                  )}
                </button>
                <button
                  type="button"
                  className={BTN}
                  onClick={() => {
                    setPaso(0);
                    setReproduciendo(true);
                  }}
                  aria-label="Repetir la animación"
                >
                  <RotateCcwIcon className="size-4" aria-hidden />
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

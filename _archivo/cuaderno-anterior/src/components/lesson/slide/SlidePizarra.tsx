"use client";

import { useEffect, useMemo, useState } from "react";
import { buildSlideAnim } from "@/components/lesson/anim/registry";
import {
  CUADERNO_ROTULO,
  CuadernoShell,
} from "@/components/lesson/cuaderno/CuadernoShell";
import { useCuaderno } from "@/components/lesson/cuaderno/context";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { SlideBlockView } from "@/components/lesson/slide/SlideBlocks";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import type { SlideBlock, SlideStep } from "@/lib/lesson/types";

/**
 * Alias de compatibilidad: delega en `useCuaderno()`, que activa el Cuaderno de Matemáticas
 * únicamente en cursos `matematicas-*` (salvo override explícito `?cuaderno=0/1` o `?pizarra=0/1`).
 */
export function usePizarra(): boolean {
  return useCuaderno();
}

/** Bloques que se «escriben en la hoja» cuando la diapositiva no trae visual propia. */
const DE_HOJA = new Set<SlideBlock["kind"]>([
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

/** Bloques visuales grandes que ocupan la hoja ellos solos. */
const SOLO = new Set<SlideBlock["kind"]>(["tool", "figure", "anim", "bench"]);

function repartir(step: SlideStep): {
  hoja: SlideBlock[];
  lado: SlideBlock[];
} {
  if (step.visual) return { hoja: [step.visual], lado: step.blocks };
  let hoja = step.blocks.filter((b) => DE_HOJA.has(b.kind));
  if (hoja.length === 0) {
    const clave =
      step.blocks.find((b) => b.kind === "definition" || b.kind === "rule") ??
      step.blocks[0];
    hoja = clave ? [clave] : [];
  }
  return { hoja, lado: step.blocks.filter((b) => !hoja.includes(b)) };
}

/**
 * Peso aproximado de un bloque para paginar de forma determinista y sin CSS `zoom` ni
 * oscilaciones de `ResizeObserver`. Cada página admite hasta peso 2.
 */
function pesoBloque(block: SlideBlock): number {
  if (SOLO.has(block.kind)) return 3;
  if (block.kind === "compare" || block.kind === "steps") return 2;
  if (block.kind === "example" && block.lines.length >= 3) return 2;
  if (block.kind === "relations" && block.items.length >= 4) return 2;
  if (
    (block.kind === "text" ||
      block.kind === "definition" ||
      block.kind === "warning") &&
    block.text.length > 210
  ) {
    return 2;
  }
  return 1;
}

function paginarBloques(blocks: SlideBlock[], limite = 2): SlideBlock[][] {
  if (blocks.length === 0) return [];
  const paginas: SlideBlock[][] = [];
  let actual: SlideBlock[] = [];
  let peso = 0;

  for (const block of blocks) {
    const p = pesoBloque(block);
    const solo = SOLO.has(block.kind);
    if (actual.length > 0 && (solo || peso + p > limite)) {
      paginas.push(actual);
      actual = [block];
      peso = p;
    } else {
      actual.push(block);
      peso += p;
    }
    if (solo) {
      paginas.push(actual);
      actual = [];
      peso = 0;
    }
  }
  if (actual.length > 0) paginas.push(actual);
  return paginas;
}

/**
 * Diapositiva del Cuaderno de Matemáticas: hoja cuadriculada con tinta nativa a la izquierda
 * (animación, fórmula, ejemplo, figura o procedimiento) y explicación a la derecha, siempre
 * en dos columnas sin scroll y con Anterior / Siguiente anclados abajo.
 */
export function SlidePizarra({ step }: { step: SlideStep }) {
  const { hoja, lado } = useMemo(() => repartir(step), [step]);
  const anim = hoja.length === 1 && hoja[0].kind === "anim" ? hoja[0] : null;
  const built = useMemo(
    () => (anim ? buildSlideAnim(anim.scene, anim.params, anim.captions) : null),
    [anim],
  );
  const reducido = useReducedMotion();
  const pasosAnim = built ? Math.max(1, built.captions.length) : 0;

  const pagHoja = useMemo(() => (built ? [] : paginarBloques(hoja, 2)), [built, hoja]);
  const pagLado = useMemo(() => paginarBloques(lado, 2), [lado]);

  // Con animación: primero las páginas de teoría (con la escena lista en el primer fotograma)
  // y después los pasos animados con su explicación sincronizada. Sin animación: hoja y texto avanzan juntos.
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

  const iLado = built ? paso : Math.min(paso, Math.max(0, pagLado.length - 1));
  const iHoja = Math.min(paso, Math.max(0, pagHoja.length - 1));
  const ladoAhora = enAnim ? [] : (pagLado[iLado] ?? []);
  const hojaAhora = pagHoja[iHoja] ?? [];
  const textoAnim = built?.captions[beat] ?? "";

  const ir = (siguiente: number) => {
    setReproduciendo(false);
    setPaso(Math.max(0, Math.min(total - 1, siguiente)));
  };

  return (
    <CuadernoShell
      testId="slide-pizarra"
      hojaTestId="slide-pizarra-tablero"
      dataAttrs={{ "data-beat": beat, "data-paso": paso }}
      cabeceraHoja={
        built ? null : (
          <MathRenderer
            text={step.title}
            className={`${CUADERNO_ROTULO} block text-[#1d5bbf] [&_.katex]:normal-case`}
          />
        )
      }
      hoja={
        built ? (
          <div
            className="flex min-h-0 flex-1 items-center justify-center"
            role="img"
            aria-label={built.label}
          >
            <div className="flex max-h-full w-full items-center justify-center [&>svg]:max-h-[58vh] [&>svg]:w-full">
              {built.render(beat)}
            </div>
          </div>
        ) : (
          <div
            key={iHoja}
            className="lesson-idea-enter mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col justify-center gap-5"
          >
            {hojaAhora.map((block, index) => (
              <div
                key={index}
                className={SOLO.has(block.kind) ? "w-full" : "w-full text-[1.08rem]"}
              >
                <SlideBlockView block={block} />
              </div>
            ))}
          </div>
        )
      }
      lado={
        <div
          key={enAnim ? `anim-${beat}` : `lado-${iLado}`}
          className="lesson-idea-enter flex flex-col gap-4"
          data-testid="slide-pizarra-texto"
          aria-live="polite"
        >
          {ladoAhora.map((block, index) => (
            <SlideBlockView key={index} block={block} />
          ))}
          {enAnim ? (
            <>
              <p className={`${CUADERNO_ROTULO} text-[#58c4dd]`}>
                Paso {beat + 1} de {pasosAnim}
              </p>
              <MathRenderer
                text={textoAnim}
                emphasis="mark-alternate"
                className={`block font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty] ${
                  textoAnim.length > 260 ? "text-[1.2rem]" : "text-[1.45rem]"
                }`}
              />
            </>
          ) : null}
          {!enAnim && ladoAhora.length === 0 ? (
            <p className="text-[1.1rem] font-medium leading-relaxed text-[color:var(--stage-muted,#b8c2d0)]">
              Revisa las notas en la hoja del cuaderno y continúa cuando estés listo.
            </p>
          ) : null}
        </div>
      }
      repro={
        built
          ? {
              activo,
              onAlternar: () => {
                if (!enAnim) {
                  setPaso(previas);
                  setReproduciendo(true);
                } else {
                  setReproduciendo((v) => !v);
                }
              },
              onRepetir: () => {
                setPaso(previas);
                setReproduciendo(true);
              },
            }
          : null
      }
      nav={
        total > 1
          ? {
              paso,
              total,
              onIr: ir,
              testIdPrefix: "slide-pizarra",
            }
          : null
      }
    />
  );
}

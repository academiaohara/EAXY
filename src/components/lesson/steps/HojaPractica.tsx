"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { buildSlideAnim } from "@/components/lesson/anim/registry";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { PredictCheckButton } from "@/components/lesson/steps/predict-step-ui";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import type { HelpBranch, SlideBlock } from "@/lib/lesson/types";
import { cn } from "@/lib/utils";

/** Una parte de la explicación: ocupa la hoja entera, a tamaño grande. */
export type ParteHoja = { rotulo: string; tono: string; tachado?: string; destacado?: string; texto?: string };

export const ROTULO_HOJA = "text-xs font-bold uppercase tracking-[0.14em]";

const BTN =
  "inline-flex items-center gap-1 rounded-lg border border-[color:var(--stage-border,#3d4f66)] px-3 py-1.5 text-sm font-semibold text-[color:var(--stage-ink,#fff)] hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35";

/** Partes habituales tras comprobar: lo que falló, la respuesta con su explicación y las ayudas del paso. */
export function partesExplicacion(o: {
  isCorrect: boolean;
  respuesta?: string;
  fallo?: string;
  correcta?: string;
  explicacion?: string;
  ayudas?: HelpBranch[];
}): ParteHoja[] {
  const out: ParteHoja[] = [];
  if (!o.isCorrect && o.respuesta) {
    out.push({ rotulo: "Tu respuesta", tono: "text-[#fc6255]", tachado: o.respuesta, texto: o.fallo ?? "No es la respuesta correcta." });
  }
  if (o.correcta || o.explicacion) {
    out.push({ rotulo: o.isCorrect ? "Correcto" : "La respuesta", tono: "text-[#83c167]", destacado: o.correcta, texto: o.explicacion });
  }
  if (!o.isCorrect) {
    for (const h of (o.ayudas ?? []).slice(0, 3)) out.push({ rotulo: h.label, tono: "text-[#58c4dd]", texto: h.message });
  }
  return out;
}

type Props = {
  testId: string;
  pregunta: string;
  /** El enunciado se escribe en la hoja (encima del trabajo) en vez de a la derecha. */
  preguntaEnHoja?: boolean;
  /** Lo que el alumno hace sobre la hoja; tras comprobar sigue ahí, corregido, como primera parte. */
  trabajo: ReactNode;
  /** Material de la columna derecha (p. ej. las tarjetas por colocar). */
  lado?: ReactNode;
  /** Qué tiene que hacer el alumno ahora. */
  consigna: string;
  checked: boolean;
  isCorrect: boolean;
  /** Explicación por partes que se escribe en la hoja tras comprobar. */
  partes: ParteHoja[];
  /** Solución animada paso a paso: tras comprobar se reproduce en la hoja antes del resto de la explicación. */
  solucion?: Omit<Extract<SlideBlock, { kind: "anim" }>, "kind">;
  control: { onClick: () => void; disabled?: boolean } | null;
};

/**
 * PROTOTIPO (?pizarra=1): ejercicio que se hace sobre la hoja de libreta. A la izquierda, la hoja con el trabajo del alumno; a la
 * derecha, la consigna y el botón. Tras comprobar, la hoja muestra primero el trabajo corregido y después la explicación por partes,
 * con Anterior / Siguiente siempre abajo y sin scroll.
 */
export function HojaPractica({ testId, pregunta, preguntaEnHoja = false, trabajo, lado, consigna, checked, isCorrect, partes: partesTexto, solucion, control }: Props) {
  const built = useMemo(() => (solucion ? buildSlideAnim(solucion.scene, solucion.params, solucion.captions) : null), [solucion]);
  const reducido = useReducedMotion();
  const pasosAnim = built ? Math.max(1, built.captions.length) : 0;
  // Con solución animada, sus pasos sustituyen a la parte «La respuesta» (la animación ya llega al resultado).
  const partes = useMemo(() => (built ? partesTexto.filter((p) => !p.destacado) : partesTexto), [built, partesTexto]);
  // Orden tras comprobar: trabajo corregido → pasos de la solución animada → resto de la explicación.
  const total = checked ? 1 + pasosAnim + partes.length : 1;
  const [paso, setPaso] = useState(0);
  const [auto, setAuto] = useState(true);
  const i = Math.min(paso, total - 1);
  const enAnim = Boolean(built) && i >= 1 && i <= pasosAnim;
  const beat = enAnim ? i - 1 : 0;
  const parte = i > pasosAnim ? partes[i - 1 - pasosAnim] : null;
  const beatMs = solucion?.beatMs ?? built?.beatMs ?? 5200;
  const reproduce = checked && Boolean(built) && auto && !reducido && i < pasosAnim;

  useEffect(() => {
    if (!reproduce) return;
    const t = window.setTimeout(() => setPaso((p) => p + 1), i === 0 ? 2200 : beatMs);
    return () => window.clearTimeout(t);
  }, [reproduce, i, beatMs]);

  const ir = (n: number) => {
    setAuto(false);
    setPaso(n);
  };

  return (
    <section className="grid h-full min-h-0 gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8" data-testid={testId} data-arrange="pizarra">
      <div className="hoja-libreta flex min-h-0 min-w-0 overflow-hidden" data-testid="practica-hoja">
        <div className="pizarra-tinta flex h-full w-full flex-col gap-6 overflow-hidden py-8 pl-20 pr-8 text-white">
          {enAnim && built ? (
            <div className="flex min-h-0 flex-1 flex-col justify-center" role="img" aria-label={built.label} data-testid="practica-hoja-solucion" data-beat={beat}>
              {built.render(beat)}
            </div>
          ) : parte ? (
            <div key={i} className="lesson-idea-enter flex min-h-0 flex-1 flex-col justify-center gap-3" data-testid="practica-hoja-porque" data-parte={i} aria-live="polite">
              <MathRenderer text={parte.rotulo} className={`${ROTULO_HOJA} block ${parte.tono}`} />
              {parte.tachado ? <MathRenderer text={parte.tachado} className="block text-[1.5rem] font-semibold text-[#fc6255] line-through decoration-2" /> : null}
              {parte.destacado ? <MathRenderer text={parte.destacado} className="block text-[1.7rem] font-bold text-[#83c167]" /> : null}
              {parte.texto ? (
                <MathRenderer
                  text={parte.texto}
                  emphasis="mark-alternate"
                  className={cn("block font-semibold leading-relaxed [text-wrap:pretty]", parte.texto.length > 260 ? "text-[1.25rem]" : "text-[1.5rem]")}
                />
              ) : null}
            </div>
          ) : (
            <>
              {preguntaEnHoja ? (
                <div className="shrink-0">
                  <p className={`${ROTULO_HOJA} text-[#58c4dd]`}>Ejercicio</p>
                  <MathRenderer text={pregunta} emphasis="mark-alternate" className="mt-2 block text-[1.4rem] font-semibold leading-snug [text-wrap:pretty]" />
                </div>
              ) : null}
              <div className="flex min-h-0 flex-1 flex-col">{trabajo}</div>
            </>
          )}
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col py-2">
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden pr-1 pt-[3%]">
          {preguntaEnHoja ? null : (
            <MathRenderer text={pregunta} emphasis="mark-alternate" className="block text-[1.3rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]" />
          )}
          {checked ? (
            <p className={cn("text-[1.3rem] font-semibold leading-snug", isCorrect ? "text-[#83c167]" : "text-[#ffd866]")} role="status" data-testid="lesson-practice-feedback">
              {isCorrect ? "Correcto." : "No del todo."}{" "}
              <span className="text-[color:var(--stage-ink,#fff)]">
                {built ? "Mira en la hoja cómo se hace, paso a paso." : partes.length > 0 ? "En la hoja tienes la corrección y el porqué." : "En la hoja tienes la corrección."}
              </span>
            </p>
          ) : null}
          {enAnim && built ? (
            <MathRenderer
              key={beat}
              text={built.captions[beat] ?? ""}
              emphasis="mark-alternate"
              className="lesson-idea-enter block text-[1.35rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
            />
          ) : null}
          {checked ? null : (
            <>
              <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#ffd866] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1b2433]">
                <span aria-hidden className="inline-block size-2 animate-pulse rounded-full bg-[#1b2433]" />
                Tu turno
              </p>
              <p className="text-[1.15rem] font-semibold leading-snug text-[color:var(--stage-muted,#b8c2d0)]" data-testid="practica-consigna">
                {consigna}
              </p>
              {lado}
              {control ? (
                <div className="[&>div]:mt-0 [&>div]:justify-start">
                  <PredictCheckButton disabled={Boolean(control.disabled)} onClick={control.onClick} testId="lesson-practice-check" />
                </div>
              ) : null}
            </>
          )}
        </div>

        {total > 1 ? (
          <div className="flex shrink-0 items-center gap-3 pt-3" data-testid="practica-hoja-nav">
            <button type="button" className={BTN} disabled={i === 0} onClick={() => ir(i - 1)} data-testid="practica-hoja-anterior">
              <ChevronLeftIcon className="size-4" aria-hidden />
              Anterior
            </button>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--stage-accent,#58c4dd)]" data-testid="practica-hoja-paso">
              Paso {i + 1} de {total}
            </span>
            <button type="button" className={BTN} disabled={i === total - 1} onClick={() => ir(i + 1)} data-testid="practica-hoja-siguiente">
              Siguiente
              <ChevronRightIcon className="size-4" aria-hidden />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

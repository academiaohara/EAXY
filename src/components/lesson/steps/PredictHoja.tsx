"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { buildSlideAnim } from "@/components/lesson/anim/registry";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import type { PredictChoice, PredictStep } from "@/lib/lesson/types";
import { cn } from "@/lib/utils";

type Props = {
  step: PredictStep;
  /** Opciones ya en el orden en que se muestran. */
  choices: PredictChoice[];
  choiceId: string;
  numericValue: string;
  onNumericChange: (value: string) => void;
  checked: boolean;
  isCorrect: boolean;
  disabled?: boolean;
  /** Columna derecha, bajo el enunciado: opciones (tipo test) y botón Comprobar. */
  children?: ReactNode;
};

type Parte = { rotulo: string; tono: string; tachado?: string; destacado?: string; texto?: string; beat?: number };

const ROTULO = "text-xs font-bold uppercase tracking-[0.14em]";
const BTN =
  "inline-flex items-center gap-1 rounded-lg border border-[color:var(--stage-border,#3d4f66)] px-3 py-1.5 text-sm font-semibold text-[color:var(--stage-ink,#fff)] hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35";

/** La explicación troceada: cada parte ocupa la hoja entera y se pasa con Anterior / Siguiente (sin scroll). */
function partes(step: PredictStep, isCorrect: boolean, respuesta: string, fallo: string | undefined, correcta: string): Parte[] {
  const out: Parte[] = [];
  if (!isCorrect && respuesta) {
    out.push({ rotulo: "Tu respuesta", tono: "text-[#fc6255]", tachado: respuesta, texto: fallo ?? "No es la respuesta correcta." });
  }
  out.push({ rotulo: isCorrect ? "Correcto" : "La respuesta", tono: "text-[#83c167]", destacado: correcta, texto: step.explanation });
  if (!isCorrect) {
    for (const h of (step.help ?? []).slice(0, 3)) {
      out.push({ rotulo: h.label, tono: "text-[#58c4dd]", texto: h.message });
    }
  }
  return out;
}

/**
 * PROTOTIPO (?pizarra=1): ejercicio con hoja de libreta.
 * - Tipo test: el enunciado y las opciones van fuera, a la derecha. La hoja queda para la explicación.
 * - Respuesta numérica: el enunciado va en la hoja y el número se escribe en su hueco.
 * Al comprobar, la hoja explica el porqué **por partes**: una cada vez, a tamaño grande, con Anterior / Siguiente en la columna
 * derecha (siempre abajo, como en la mesa de dibujo).
 */
export function PredictHoja({ step, choices, choiceId, numericValue, onNumericChange, checked, isCorrect, disabled, children }: Props) {
  const numerica = step.mode === "numeric";
  const elegida = choices.find((c) => c.id === choiceId);
  const correcta = numerica ? (step.correctAnswers?.[0] ?? "") : (choices.find((c) => c.id === step.correctChoiceId)?.label ?? "");
  const solucion = step.solution;
  const built = useMemo(() => (solucion ? buildSlideAnim(solucion.scene, solucion.params, solucion.captions) : null), [solucion]);
  const reducido = useReducedMotion();
  const base = checked ? partes(step, isCorrect, numerica ? numericValue : (elegida?.label ?? ""), elegida?.incorrectFeedback, correcta) : [];
  // Con solución animada: tras la respuesta van sus pasos (dibujo en la hoja, texto a la derecha) en lugar de la explicación escrita.
  const lista: Parte[] =
    built && checked
      ? base.flatMap((p) =>
          p.destacado
            ? [{ ...p, texto: undefined }, ...built.captions.map((texto, beat) => ({ rotulo: "Cómo se hace", tono: "text-[#ffd866]", texto, beat }))]
            : [p],
        )
      : base;
  const [paso, setPaso] = useState(0);
  const [auto, setAuto] = useState(true);
  const i = Math.min(paso, Math.max(0, lista.length - 1));
  const parte = lista[i];
  const largo = (parte?.texto?.length ?? 0) > 260;
  const ultimoBeat = lista.reduce((u, p, k) => (p.beat !== undefined ? k : u), -1);
  const reproduce = checked && Boolean(built) && auto && !reducido && i < ultimoBeat;
  const beatMs = solucion?.beatMs ?? built?.beatMs ?? 5200;
  const enBeat = parte?.beat !== undefined;

  useEffect(() => {
    if (!reproduce) return;
    const t = window.setTimeout(() => setPaso((p) => p + 1), enBeat ? beatMs : 2600);
    return () => window.clearTimeout(t);
  }, [reproduce, i, enBeat, beatMs]);

  const ir = (n: number) => {
    setAuto(false);
    setPaso(n);
  };

  return (
    <section className="grid h-full min-h-0 gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8" data-testid="lesson-predict-step" data-arrange="pizarra">
      <div className="hoja-libreta flex min-h-0 min-w-0 overflow-hidden" data-testid="predict-hoja">
        <div className="pizarra-tinta flex h-full w-full flex-col gap-6 overflow-hidden py-8 pl-20 pr-10 text-white">
          {numerica ? (
            <div className="shrink-0">
              <p className={`${ROTULO} text-[#58c4dd]`}>Pregunta</p>
              <MathRenderer text={step.question} emphasis="mark-alternate" className="mt-2 block text-[1.4rem] font-semibold leading-snug [text-wrap:pretty]" />
              <div className="mt-4 flex items-end gap-3 text-[1.4rem] font-semibold">
                <span aria-hidden>Respuesta:</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={numericValue}
                  onChange={(event) => onNumericChange(event.target.value)}
                  disabled={disabled || checked}
                  className={cn(
                    "w-40 border-0 border-b-[3px] border-white/70 bg-transparent px-1 pb-0.5 text-center text-[1.6rem] font-bold text-[#58c4dd] outline-none placeholder:text-white/25 focus:border-[#58c4dd]",
                    checked && (isCorrect ? "border-[#83c167] text-[#83c167]" : "border-[#fc6255] text-[#fc6255] line-through"),
                  )}
                  placeholder="…"
                  autoComplete="off"
                  aria-label="Tu respuesta"
                  aria-invalid={checked && !isCorrect ? true : undefined}
                  data-testid="predict-hoja-numero"
                />
              </div>
            </div>
          ) : null}

          {parte && parte.beat !== undefined && built ? (
            <div
              className={cn("flex min-h-0 flex-1 flex-col justify-center", numerica && "border-t-2 border-dashed border-white/30 pt-5")}
              role="img"
              aria-label={built.label}
              data-testid="predict-hoja-solucion"
              data-beat={parte.beat}
            >
              {built.render(parte.beat)}
            </div>
          ) : parte ? (
            <div
              key={i}
              className={cn("lesson-idea-enter flex min-h-0 flex-1 flex-col gap-3", numerica ? "border-t-2 border-dashed border-white/30 pt-5" : "justify-center")}
              data-testid="predict-hoja-porque"
              data-parte={i}
              aria-live="polite"
            >
              <MathRenderer text={parte.rotulo} className={`${ROTULO} block ${parte.tono}`} />
              {parte.tachado ? <MathRenderer text={parte.tachado} className="block text-[1.5rem] font-semibold text-[#fc6255] line-through decoration-2" /> : null}
              {parte.destacado ? <MathRenderer text={parte.destacado} className="block text-[1.7rem] font-bold text-[#83c167]" /> : null}
              {parte.texto ? (
                <MathRenderer
                  text={parte.texto}
                  emphasis="mark-alternate"
                  className={cn("block font-semibold leading-relaxed [text-wrap:pretty]", largo ? "text-[1.25rem]" : "text-[1.5rem]")}
                />
              ) : null}
            </div>
          ) : numerica ? null : (
            <div className="flex flex-1 items-center justify-center">
              <p className="max-w-sm text-center text-[1.15rem] font-semibold text-white/35">Responde a la derecha. Aquí se explicará el porqué, paso a paso.</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col py-2">
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1 pt-[3%]">
          {numerica ? (
            checked ? null : (
              <>
                <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#ffd866] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1b2433]">
                  <span aria-hidden className="inline-block size-2 animate-pulse rounded-full bg-[#1b2433]" />
                  Tu turno
                </p>
                <p className="text-[1.5rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)]">Escribe el resultado en el hueco de la hoja.</p>
              </>
            )
          ) : (
            <MathRenderer text={step.question} emphasis="mark-alternate" className="block text-[1.3rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]" />
          )}
          {enBeat ? null : <div className="[&>div]:mt-0 [&>div]:justify-start">{children}</div>}
          {checked ? (
            <p className={cn("text-[1.15rem] font-semibold leading-snug", isCorrect ? "text-[#83c167]" : "text-[#ffd866]")} role="status" data-testid="lesson-predict-feedback">
              {isCorrect ? "Correcto." : "No es esa."} <span className="text-[color:var(--stage-ink,#fff)]">{built ? "Mira en la hoja cómo se hace, paso a paso." : "La hoja te cuenta el porqué."}</span>
            </p>
          ) : null}
          {enBeat && parte?.texto ? (
            <MathRenderer
              key={i}
              text={parte.texto}
              emphasis="mark-alternate"
              className="lesson-idea-enter block text-[1.2rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
            />
          ) : null}
        </div>

        {lista.length > 1 ? (
          <div className="flex shrink-0 items-center gap-3 pt-3" data-testid="predict-hoja-nav">
            <button type="button" className={BTN} disabled={i === 0} onClick={() => ir(i - 1)} data-testid="predict-hoja-anterior">
              <ChevronLeftIcon className="size-4" aria-hidden />
              Anterior
            </button>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--stage-accent,#58c4dd)]" data-testid="predict-hoja-paso">
              Paso {i + 1} de {lista.length}
            </span>
            <div className={cn("items-center gap-1.5", lista.length > 6 ? "hidden" : "flex")} aria-hidden>
              {lista.map((_, k) => (
                <span key={k} className={`size-2 rounded-full ${k === i ? "bg-[#58c4dd]" : k < i ? "bg-[#58c4dd]/50" : "bg-white/20"}`} />
              ))}
            </div>
            <button type="button" className={BTN} disabled={i === lista.length - 1} onClick={() => ir(i + 1)} data-testid="predict-hoja-siguiente">
              Siguiente
              <ChevronRightIcon className="size-4" aria-hidden />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

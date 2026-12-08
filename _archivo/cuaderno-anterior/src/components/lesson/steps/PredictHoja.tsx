"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, PlayCircleIcon, XIcon } from "lucide-react";
import { buildSlideAnim } from "@/components/lesson/anim/registry";
import { CalculatorPopover } from "@/components/lesson/CalculatorPopover";
import { CUADERNO_ROTULO } from "@/components/lesson/cuaderno/CuadernoShell";
import { VisualConceptual } from "@/components/lesson/cuaderno/VisualConceptual";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { tallFractions } from "@/components/lesson/steps/PracticeShell";
import { predictChoiceCardState } from "@/components/lesson/steps/predict-step-ui";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import type { PredictChoice, PredictStep } from "@/lib/lesson/types";
import { cn } from "@/lib/utils";

type Props = {
  step: PredictStep;
  /** Opciones ya en el orden en que se muestran. */
  choices: PredictChoice[];
  choiceId: string;
  onSelectChoice: (id: string) => void;
  numericValue: string;
  onNumericChange: (value: string) => void;
  onCheck: () => void;
  canSubmit: boolean;
  checked: boolean;
  isCorrect: boolean;
  disabled?: boolean;
};

/** Detecta si las opciones son breves (números, fracciones, expresiones cortas) para usar cuadrícula 2×2 estilo Brilliant. */
function sonOpcionesCortas(choices: PredictChoice[]): boolean {
  if (choices.length < 2 || choices.length > 4) return false;
  return choices.every((c) => {
    const limpio = c.label
      .replace(/\\d?frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2")
      .replace(/\$|\\[a-z]+|\{|\}/gi, "")
      .trim();
    return limpio.length <= 22;
  });
}

/**
 * Pregunta interactiva estilo Brilliant.org sobre una tarjeta de cuaderno centrada y limpia:
 * - Un solo foco visual (sin hoja vacía a la izquierda ni opciones apartadas a la derecha).
 * - Cuadrícula 2×2 para opciones cortas (fracciones, números, fórmulas) o lista limpia para frases.
 * - Al comprobar, las opciones permanecen a la vista con su corrección y la explicación aparece
 *   inmediatamente debajo (sin obligar a paginar dos líneas en varios pasos).
 */
export function PredictHoja({
  step,
  choices,
  choiceId,
  onSelectChoice,
  numericValue,
  onNumericChange,
  onCheck,
  canSubmit,
  checked,
  isCorrect,
  disabled,
}: Props) {
  const numerica = step.mode === "numeric";
  const elegida = choices.find((c) => c.id === choiceId);
  const correcta = numerica
    ? (step.correctAnswers?.[0] ?? "")
    : (choices.find((c) => c.id === step.correctChoiceId)?.label ?? "");
  const solucion = step.solution;
  const built = useMemo(
    () => (solucion ? buildSlideAnim(solucion.scene, solucion.params, solucion.captions) : null),
    [solucion],
  );
  const reducido = useReducedMotion();
  const [verPasos, setVerPasos] = useState(false);
  const [beat, setBeat] = useState(0);
  const [auto, setAuto] = useState(true);
  const totalBeats = built ? Math.max(1, built.captions.length) : 0;
  const beatMs = solucion?.beatMs ?? built?.beatMs ?? 4800;
  const reproduce = verPasos && Boolean(built) && auto && !reducido && beat < totalBeats - 1;

  useEffect(() => {
    if (!reproduce) return;
    const t = window.setTimeout(() => setBeat((b) => Math.min(totalBeats - 1, b + 1)), beatMs);
    return () => window.clearTimeout(t);
  }, [reproduce, beat, beatMs, totalBeats]);

  const usarCuadricula = !numerica && (step.choiceLayout === "grid" || sonOpcionesCortas(choices));
  const preguntaFormateada = tallFractions(step.question);

  return (
    <section
      className="flex h-full min-h-0 w-full items-center justify-center overflow-y-auto px-2 py-2"
      data-testid="lesson-predict-step"
      data-arrange="cuaderno"
    >
      <div
        className={cn(
          "hoja-cuaderno relative my-auto w-full max-w-3xl overflow-hidden px-6 text-[#1b2433]",
          step.visual ? "py-5" : "py-7",
        )}
        data-testid="predict-hoja"
        data-layout="brilliant"
      >
        <div className="flex items-center justify-between gap-4">
          <span className={`${CUADERNO_ROTULO} text-[#1d5bbf]`}>
            {numerica ? "Calcula" : "Elige la respuesta"}
          </span>
          {step.calculator ? <CalculatorPopover /> : null}
        </div>

        <h3
          className="mt-2.5 text-[1.35rem] font-semibold leading-[1.6] text-[#1b2433] [text-wrap:pretty]"
          data-testid="lesson-predict-question"
        >
          <MathRenderer text={preguntaFormateada} emphasis="mark-alternate" />
        </h3>

        {step.content?.length || step.math?.length ? (
          <div className="mt-3 space-y-2 text-[1.08rem] leading-relaxed text-[#526077]">
            {step.content?.map((p, idx) => (
              <MathRenderer key={idx} text={tallFractions(p)} emphasis="mark-alternate" className="block" />
            ))}
            {step.math?.map((m, idx) => (
              <div key={idx} className="text-[1.35rem] text-[#1b2433]">
                <MathRenderer text={m} display />
              </div>
            ))}
          </div>
        ) : null}

        {step.visual ? (
          <div className="mt-2.5 flex justify-center">
            <VisualConceptual visual={step.visual} />
          </div>
        ) : null}

        {numerica ? (
          <form
            className="mt-6 flex flex-wrap items-center gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (canSubmit && !checked && !disabled) onCheck();
            }}
          >
            <input
              type="text"
              inputMode="numeric"
              value={numericValue}
              onChange={(event) => onNumericChange(event.target.value)}
              disabled={disabled || checked}
              className={cn(
                "w-56 rounded-xl border-2 border-[#cbd5e1] bg-white px-4 py-3 text-center text-[1.45rem] font-bold tabular-nums text-[#1b2433] shadow-sm outline-none transition-all placeholder:text-[#94a3b8] focus:border-[#1d5bbf] focus:ring-4 focus:ring-[#1d5bbf]/15",
                checked &&
                  (isCorrect
                    ? "border-[#167a3f] bg-[#167a3f]/10 text-[#167a3f]"
                    : "border-[#c53030] bg-[#c53030]/10 text-[#c53030]"),
              )}
              placeholder="Tu respuesta"
              autoComplete="off"
              aria-label="Tu respuesta"
              aria-invalid={checked && !isCorrect ? true : undefined}
              data-testid="predict-hoja-numero"
            />
            {!checked ? (
              <button
                type="submit"
                data-testid="lesson-check-button"
                disabled={!canSubmit || disabled}
                className="min-h-[48px] rounded-xl bg-[#1d5bbf] px-7 py-2.5 text-base font-bold text-white shadow-sm transition hover:bg-[#174a9e] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Comprobar
              </button>
            ) : null}
          </form>
        ) : (
          <div className={step.visual ? "mt-3.5" : "mt-6"}>
            <div
              className={cn(
                "grid gap-3",
                usarCuadricula ? "grid-cols-2" : "grid-cols-1",
              )}
              role="group"
              aria-label="Opciones"
            >
              {choices.map((choice, index) => {
                const state = predictChoiceCardState({
                  selected: choiceId === choice.id,
                  checked,
                  isCorrectOption: choice.id === step.correctChoiceId,
                  answerCorrect: isCorrect,
                });
                const letter = String.fromCharCode(65 + index);

                return (
                  <button
                    key={choice.id}
                    type="button"
                    data-testid={`predict-choice-${choice.id}`}
                    data-state={state}
                    disabled={disabled || checked}
                    onClick={() => onSelectChoice(choice.id)}
                    aria-pressed={choiceId === choice.id}
                    className={cn(
                      "group relative flex items-center gap-3.5 rounded-xl border-2 text-left transition-all duration-150",
                      usarCuadricula
                        ? step.visual
                          ? "min-h-[4.2rem] px-5 py-3"
                          : "min-h-[5.25rem] px-5 py-4"
                        : "min-h-[3.75rem] px-4 py-3",
                      state === "idle" &&
                        "border-[#d5d0be] bg-white/95 text-[#1b2433] shadow-[0_2px_0_#d5d0be] hover:-translate-y-0.5 hover:border-[#1d5bbf] hover:shadow-[0_4px_12px_rgba(29,91,191,0.14)]",
                      state === "selected" &&
                        "-translate-y-0.5 border-[#1d5bbf] bg-[#1d5bbf]/8 text-[#1b2433] shadow-[0_0_0_3px_rgba(29,91,191,0.18)]",
                      state === "correct" &&
                        "border-[#167a3f] bg-[#167a3f]/12 text-[#14532d]",
                      state === "wrong" &&
                        "border-[#c53030] bg-[#c53030]/10 text-[#991b1b]",
                      state === "dimmed" &&
                        "border-[#e4dfd0] bg-white/55 text-[#526077] opacity-60",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors",
                        state === "idle" &&
                          "bg-[#eef2f7] text-[#526077] group-hover:bg-[#1d5bbf] group-hover:text-white",
                        state === "selected" && "bg-[#1d5bbf] text-white",
                        state === "correct" && "bg-[#167a3f] text-white",
                        state === "wrong" && "bg-[#c53030] text-white",
                        state === "dimmed" && "bg-[#eef2f7] text-[#94a3b8]",
                      )}
                      aria-hidden
                    >
                      {state === "correct" ? (
                        <CheckIcon className="size-4" strokeWidth={3} />
                      ) : state === "wrong" ? (
                        <XIcon className="size-4" strokeWidth={3} />
                      ) : (
                        letter
                      )}
                    </span>
                    <span
                      className={cn(
                        "min-w-0 flex-1 font-semibold leading-snug",
                        usarCuadricula ? "text-center text-[1.28rem]" : "text-[1.08rem]",
                      )}
                    >
                      <MathRenderer text={tallFractions(choice.label)} />
                    </span>
                  </button>
                );
              })}
            </div>

            {!checked ? (
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  data-testid="lesson-check-button"
                  disabled={!canSubmit || disabled}
                  onClick={onCheck}
                  className="min-h-[44px] rounded-xl bg-[#1d5bbf] px-7 py-2.5 text-base font-bold text-white shadow-sm transition hover:bg-[#174a9e] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Comprobar
                </button>
              </div>
            ) : null}
          </div>
        )}

        {checked ? (
          <div
            className={cn(
              "lesson-idea-enter mt-5 rounded-xl border-2 px-5 py-4",
              isCorrect
                ? "border-[#167a3f]/45 bg-[#167a3f]/8"
                : "border-[#c53030]/40 bg-[#c53030]/7",
            )}
            role="status"
            data-testid="lesson-predict-feedback"
          >
            <div className="flex items-start gap-3" data-testid="predict-hoja-porque">
              <span
                className={cn(
                  "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-white",
                  isCorrect ? "bg-[#167a3f]" : "bg-[#c53030]",
                )}
                aria-hidden
              >
                {isCorrect ? <CheckIcon className="size-4" strokeWidth={3} /> : <XIcon className="size-4" strokeWidth={3} />}
              </span>
              <div className="min-w-0 flex-1 space-y-1.5 text-[1.04rem] leading-[1.6] text-[#1b2433]">
                <p className={cn("font-bold", isCorrect ? "text-[#167a3f]" : "text-[#c53030]")}>
                  {isCorrect ? "¡Correcto!" : "No es esa."}
                  {!isCorrect && numerica && correcta ? (
                    <span className="ml-2 font-semibold text-[#1b2433]">
                      La respuesta correcta es{" "}
                      <span className="text-[#167a3f]">
                        <MathRenderer text={correcta} />
                      </span>
                      .
                    </span>
                  ) : null}
                </p>

                {!isCorrect && elegida?.incorrectFeedback ? (
                  <MathRenderer
                    text={tallFractions(elegida.incorrectFeedback)}
                    emphasis="mark-alternate"
                    className="block font-medium text-[#1b2433]"
                  />
                ) : null}

                {step.explanation ? (
                  <MathRenderer
                    text={tallFractions(step.explanation)}
                    emphasis="mark-alternate"
                    className="block text-[#334155]"
                  />
                ) : null}
              </div>
            </div>

            {built ? (
              <div className="mt-3 border-t border-[#1b2433]/12 pt-3">
                {!verPasos ? (
                  <button
                    type="button"
                    onClick={() => {
                      setBeat(0);
                      setAuto(true);
                      setVerPasos(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1d5bbf] hover:underline"
                    data-testid="predict-hoja-ver-pasos"
                  >
                    <PlayCircleIcon className="size-4" aria-hidden />
                    Ver resolución paso a paso
                  </button>
                ) : (
                  <div className="space-y-3" data-testid="predict-hoja-solucion" data-beat={beat}>
                    <div
                      className="flex items-center justify-center [&>svg]:max-h-[34vh] [&>svg]:w-full"
                      role="img"
                      aria-label={built.label}
                    >
                      {built.render(beat)}
                    </div>
                    <MathRenderer
                      text={built.captions[beat] ?? ""}
                      emphasis="mark-alternate"
                      className="block text-sm font-semibold text-[#1b2433]"
                    />
                    <div className="flex items-center gap-2.5" data-testid="predict-hoja-nav">
                      <button
                        type="button"
                        disabled={beat <= 0}
                        onClick={() => {
                          setAuto(false);
                          setBeat((b) => Math.max(0, b - 1));
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#cbd5e1] bg-white px-2.5 py-1 text-xs font-bold text-[#1b2433] hover:bg-[#f1f5f9] disabled:opacity-40"
                        data-testid="predict-hoja-anterior"
                      >
                        <ChevronLeftIcon className="size-3.5" aria-hidden />
                        Anterior
                      </button>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1d5bbf]" data-testid="predict-hoja-paso">
                        Paso {beat + 1} de {totalBeats}
                      </span>
                      <button
                        type="button"
                        disabled={beat >= totalBeats - 1}
                        onClick={() => {
                          setAuto(false);
                          setBeat((b) => Math.min(totalBeats - 1, b + 1));
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#cbd5e1] bg-white px-2.5 py-1 text-xs font-bold text-[#1b2433] hover:bg-[#f1f5f9] disabled:opacity-40"
                        data-testid="predict-hoja-siguiente"
                      >
                        Siguiente
                        <ChevronRightIcon className="size-3.5" aria-hidden />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

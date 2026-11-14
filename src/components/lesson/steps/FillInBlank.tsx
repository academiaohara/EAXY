"use client";

import { useCallback, useMemo, useState } from "react";
import { usePracticeSnapshotRestore } from "@/lib/lesson/use-practice-snapshot-restore";
import { useRegisterLessonStepControl } from "@/components/lesson/LessonStepControlContext";
import { HojaPractica, partesExplicacion } from "@/components/lesson/steps/HojaPractica";
import { PracticeShell, tallFractions } from "@/components/lesson/steps/PracticeShell";
import { usePizarra } from "@/components/lesson/slide/SlidePizarra";
import { checkFillInBlankAnswerFlexible } from "@/lib/lesson/check-answer";
import type { FillInBlankSnapshot, StepCheckResult } from "@/lib/lesson/step-attempt";
import { cn } from "@/lib/utils";
import type { FillInBlankStep } from "@/lib/lesson/types";

type FillInBlankProps = {
  step: FillInBlankStep;
  onCheck: (result: StepCheckResult) => void;
  disabled?: boolean;
  compact?: boolean;
  saved?: FillInBlankSnapshot | null;
};

const fractionInputClass =
  "w-24 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-center font-mono text-xl text-slate-900 placeholder:text-slate-400 disabled:opacity-100 outline-none transition-colors focus-visible:border-cobalt focus-visible:ring-2 focus-visible:ring-cobalt/20";

export function FillInBlank({
  step,
  onCheck,
  disabled = false,
  compact = false,
  saved = null,
}: FillInBlankProps) {
  const pizarra = usePizarra();
  const restored = saved?.kind === "fill_in_blank" ? saved : null;
  const isFraction = step.answerFormat === "fraction";
  const [value, setValue] = useState(restored?.value ?? "");
  const [checked, setChecked] = useState(Boolean(restored));
  const [isCorrect, setIsCorrect] = useState(restored?.isCorrect ?? false);

  usePracticeSnapshotRestore(restored, (snapshot) => {
    setValue(snapshot.value);
    setChecked(true);
    setIsCorrect(snapshot.isCorrect);
  });

  const [fracN = "", fracD = ""] = isFraction ? value.split("/") : [];
  const ready = isFraction ? Boolean(fracN.trim() && fracD.trim()) : Boolean(value.trim());
  const setFraction = (n: string, d: string) => setValue(n || d ? `${n}/${d}` : "");

  const handleCheck = useCallback(() => {
    if (!ready || checked) {
      return;
    }
    const correct = checkFillInBlankAnswerFlexible(value, step.correctAnswers);
    setIsCorrect(correct);
    setChecked(true);
    onCheck({
      correct,
      snapshot: { kind: "fill_in_blank", value, isCorrect: correct },
    });
  }, [checked, onCheck, ready, step.correctAnswers, value]);

  const control = useMemo(() => {
    if (checked) {
      return null;
    }
    return {
      label: "Comprobar",
      onClick: handleCheck,
      disabled: !ready || disabled,
      testId: "lesson-check-button",
    };
  }, [checked, disabled, handleCheck, ready]);

  useRegisterLessonStepControl(control);

  const stateClass = cn(
    checked && isCorrect && "border-emerald-500 bg-emerald-50 text-emerald-900",
    checked && !isCorrect && "border-amber-400 bg-amber-50 text-amber-900 animate-shake",
  );

  // Prototipo «hoja de libreta» (?pizarra=1): el enunciado y el hueco van escritos en la hoja.
  if (pizarra) {
    const hueco = (extra: string) =>
      cn(
        "border-0 border-b-[3px] border-white/70 bg-transparent px-1 pb-0.5 text-center text-[1.7rem] font-bold text-[#58c4dd] outline-none placeholder:text-white/25 focus:border-[#58c4dd]",
        checked && (isCorrect ? "border-[#83c167] text-[#83c167]" : "border-[#fc6255] text-[#fc6255] line-through"),
        extra,
      );
    const buena = step.correctAnswers[0] ?? "";
    const fraccion = /^(-?\d+)\/(\d+)$/.exec(buena);
    const buenaTexto = fraccion ? `$\\dfrac{${fraccion[1]}}{${fraccion[2]}}$` : /^-?[\d.,]+$/.test(buena) ? `$${buena.replace(",", "{,}")}$` : buena;
    return (
      <HojaPractica
        testId="lesson-fill-in-blank"
        pregunta={tallFractions(step.question)}
        preguntaEnHoja
        consigna={isFraction ? "Escribe el numerador y el denominador en la hoja." : "Escribe la respuesta en el hueco de la hoja."}
        checked={checked}
        isCorrect={isCorrect}
        control={control}
        solucion={step.solution}
        partes={
          checked
            ? partesExplicacion({
                isCorrect,
                correcta: isCorrect ? undefined : buenaTexto,
                explicacion: step.explanation ?? (isCorrect ? undefined : step.hint),
                ayudas: step.help,
              })
            : []
        }
        trabajo={
          <form
            className="flex items-center gap-4 text-[1.5rem] font-semibold"
            onSubmit={(event) => {
              event.preventDefault();
              handleCheck();
            }}
          >
            <span aria-hidden>Respuesta:</span>
            {isFraction ? (
              <div className="flex flex-col items-center gap-1.5" role="group" aria-label="Respuesta como fracción">
                <input
                  type="text"
                  inputMode="numeric"
                  value={fracN}
                  onChange={(event) => setFraction(event.target.value.replace(/[^0-9-]/g, ""), fracD)}
                  disabled={disabled || checked}
                  placeholder="?"
                  aria-label="Numerador"
                  autoComplete="off"
                  className={hueco("w-24 border-b-0")}
                  data-testid="lesson-fill-numerator"
                />
                <span aria-hidden className="h-[3px] w-28 rounded-full bg-white" />
                <input
                  type="text"
                  inputMode="numeric"
                  value={fracD}
                  onChange={(event) => setFraction(fracN, event.target.value.replace(/[^0-9-]/g, ""))}
                  disabled={disabled || checked}
                  placeholder="?"
                  aria-label="Denominador"
                  autoComplete="off"
                  className={hueco("w-24 border-b-0")}
                  data-testid="lesson-fill-denominator"
                />
              </div>
            ) : (
              <input
                type="text"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                disabled={disabled || checked}
                placeholder="…"
                aria-label="Respuesta"
                autoComplete="off"
                className={hueco("w-56")}
                data-testid="lesson-fill-input"
              />
            )}
          </form>
        }
      />
    );
  }

  return (
    <PracticeShell step={step} compact={compact} testId="lesson-fill-in-blank">
      <form
        className="flex justify-center"
        onSubmit={(event) => {
          event.preventDefault();
          handleCheck();
        }}
      >
        {isFraction ? (
          <div className="flex flex-col items-center gap-2" role="group" aria-label="Respuesta como fracción">
            <input
              type="text"
              inputMode="numeric"
              value={fracN}
              onChange={(event) => setFraction(event.target.value.replace(/[^0-9-]/g, ""), fracD)}
              disabled={disabled || checked}
              placeholder="?"
              aria-label="Numerador"
              autoComplete="off"
              className={cn(fractionInputClass, stateClass)}
              data-testid="lesson-fill-numerator"
            />
            <span
              aria-hidden
              className={cn(
                "h-0.5 w-24 rounded-full bg-[color:var(--stage-ink,#e8edf5)]",
                checked && isCorrect && "bg-emerald-500",
                checked && !isCorrect && "bg-amber-400",
              )}
            />
            <input
              type="text"
              inputMode="numeric"
              value={fracD}
              onChange={(event) => setFraction(fracN, event.target.value.replace(/[^0-9-]/g, ""))}
              disabled={disabled || checked}
              placeholder="?"
              aria-label="Denominador"
              autoComplete="off"
              className={cn(fractionInputClass, stateClass)}
              data-testid="lesson-fill-denominator"
            />
          </div>
        ) : (
          <input
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            disabled={disabled || checked}
            placeholder="Tu respuesta"
            aria-label="Respuesta"
            autoComplete="off"
            className={cn(
              "w-full max-w-xs rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-center font-mono text-lg text-slate-900 placeholder:text-slate-400 disabled:opacity-100 outline-none transition-colors focus-visible:border-cobalt focus-visible:ring-2 focus-visible:ring-cobalt/20",
              checked && isCorrect && "border-emerald-500 bg-emerald-50 text-emerald-900",
              checked && !isCorrect && "border-amber-400 bg-amber-50 text-amber-900 animate-shake",
            )}
            data-testid="lesson-fill-input"
          />
        )}
      </form>
    </PracticeShell>
  );
}

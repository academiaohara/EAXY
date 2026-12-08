"use client";

import { useCallback, useMemo, useState } from "react";
import {
  CUADERNO_ROTULO,
  CuadernoShell,
} from "@/components/lesson/cuaderno/CuadernoShell";
import {
  FALLOS_DESATASCO,
  FALLOS_GUIA,
  useAyudaFallos,
} from "@/components/lesson/cuaderno/ayuda-fallos";
import { LineaCuaderno } from "@/components/lesson/cuaderno/LineaCuaderno";
import { VisualConceptual } from "@/components/lesson/cuaderno/VisualConceptual";
import { useRegisterLessonStepControl } from "@/components/lesson/LessonStepControlContext";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { StageViewport } from "@/components/lesson/stage/StageViewport";
import { tallFractions } from "@/components/lesson/steps/PracticeShell";
import { PredictCheckButton } from "@/components/lesson/steps/predict-step-ui";
import {
  construirProcedimiento,
  etiquetaFicha,
  inputsDeCeldas,
  respuestasDePaso,
  revisarPasoCuaderno,
  valorFicha,
  type FichaCuaderno,
} from "@/lib/lesson/cuaderno/motor";
import type { MathWorkSnapshot, StepCheckResult } from "@/lib/lesson/step-attempt";
import type { MathWorkStep } from "@/lib/lesson/types";
import { usePracticeSnapshotRestore } from "@/lib/lesson/use-practice-snapshot-restore";
import { cn } from "@/lib/utils";

type CuadernoTrabajoProps = {
  step: MathWorkStep;
  onCheck: (result: StepCheckResult) => void;
  disabled?: boolean;
  saved?: MathWorkSnapshot | null;
};

/**
 * Práctica guiada línea a línea del Cuaderno de Matemáticas (`type: "math_work"`).
 * Equivalente matemático a `ConstruccionPractica` en Dibujo Técnico:
 * - Valida cada línea antes de abrir la siguiente.
 * - Ayudas progresivas por fallos: pista específica (1.º) → guía visual en la hoja (2.º) → «Ver este paso» (3.º).
 * - Al completar la última línea, el ejercicio se da por superado automáticamente.
 */
export function CuadernoTrabajo({
  step,
  onCheck,
  disabled = false,
  saved = null,
}: CuadernoTrabajoProps) {
  const proc = useMemo(() => construirProcedimiento(step.spec), [step.spec]);
  const restored = saved?.kind === "math_work" ? saved : null;

  const [idx, setIdx] = useState(restored ? proc.pasos.length : 0);
  const [valoresPorPaso, setValoresPorPaso] = useState<Record<string, Record<string, string>>>(() =>
    restored
      ? Object.fromEntries(proc.pasos.map((p) => [p.id, respuestasDePaso(p)]))
      : {},
  );
  const [error, setError] = useState<{ mal: string[]; pista: string } | null>(null);
  const [ayudados, setAyudados] = useState<string[]>(restored?.helpedSteps ?? []);
  const [campoElegido, setCampoElegido] = useState<string | null>(null);
  const ayudas = useAyudaFallos();

  usePracticeSnapshotRestore(restored, (snapshot) => {
    setValoresPorPaso(Object.fromEntries(proc.pasos.map((p) => [p.id, respuestasDePaso(p)])));
    setAyudados(snapshot.helpedSteps ?? []);
    setIdx(proc.pasos.length);
    setError(null);
  });

  const pasoActual = proc.pasos[idx];
  const terminado = pasoActual === undefined;
  const valoresActuales = useMemo(
    () => (pasoActual ? (valoresPorPaso[pasoActual.id] ?? {}) : {}),
    [pasoActual, valoresPorPaso],
  );
  const inputsActuales = useMemo(
    () => (pasoActual ? inputsDeCeldas(pasoActual.celdas) : []),
    [pasoActual],
  );
  const campoActivo = useMemo(() => {
    if (inputsActuales.length === 0) return null;
    if (campoElegido && inputsActuales.some((i) => i.id === campoElegido)) return campoElegido;
    const primerVacio = inputsActuales.find((i) => !(valoresActuales[i.id] ?? "").trim());
    return primerVacio?.id ?? inputsActuales[0]!.id;
  }, [campoElegido, inputsActuales, valoresActuales]);
  const fichasActivas: FichaCuaderno[] = useMemo(() => {
    if (!pasoActual) return [];
    const inpActivo = inputsActuales.find((i) => i.id === campoActivo);
    return inpActivo?.fichas ?? pasoActual.fichas ?? [];
  }, [campoActivo, inputsActuales, pasoActual]);
  const completo =
    pasoActual !== undefined &&
    inputsActuales.every((inp) => (valoresActuales[inp.id] ?? "").trim() !== "");

  const fallosPaso = pasoActual ? ayudas.de(pasoActual.id) : 0;
  const mostrarGuia = fallosPaso >= FALLOS_GUIA;
  const mostrarDesatasco = fallosPaso >= FALLOS_DESATASCO;

  const avanzar = useCallback(
    (siguienteAyudados: string[], pasoCerradoId: string) => {
      ayudas.acierta(pasoCerradoId);
      setError(null);
      setCampoElegido(null);
      const siguiente = idx + 1;
      setIdx(siguiente);
      if (siguiente >= proc.pasos.length) {
        onCheck({
          correct: true,
          snapshot: {
            kind: "math_work",
            isCorrect: true,
            helpedSteps: siguienteAyudados.length > 0 ? siguienteAyudados : undefined,
          },
        });
      }
    },
    [ayudas, idx, onCheck, proc.pasos.length],
  );

  const comprobar = useCallback(() => {
    if (!pasoActual || !completo || disabled) return;
    const rev = revisarPasoCuaderno(pasoActual, valoresActuales);
    if (!rev.ok) {
      ayudas.falla(pasoActual.id);
      setError({ mal: rev.mal, pista: rev.pista });
      return;
    }
    avanzar(ayudados, pasoActual.id);
  }, [avanzar, ayudados, ayudas, completo, disabled, pasoActual, valoresActuales]);

  const mostrarEstePaso = useCallback(() => {
    if (!pasoActual) return;
    const solucion = respuestasDePaso(pasoActual);
    setValoresPorPaso((prev) => ({ ...prev, [pasoActual.id]: solucion }));
    const siguientes = [...ayudados, pasoActual.id];
    setAyudados(siguientes);
    avanzar(siguientes, pasoActual.id);
  }, [avanzar, ayudados, pasoActual]);

  const control = useMemo(
    () =>
      terminado
        ? null
        : {
            label: "Comprobar",
            onClick: comprobar,
            disabled: !completo || disabled,
            testId: "lesson-check-button",
          },
    [completo, comprobar, disabled, terminado],
  );
  useRegisterLessonStepControl(control);

  const resumenFinal = step.explanation ?? proc.resumen;
  const visualActivo = terminado
    ? (proc.visualFinal ?? step.visual)
    : (pasoActual?.visual ?? step.visual);
  const fontSizeClass =
    proc.pasos.length >= 4 || Boolean(visualActivo)
      ? "text-[min(1.8rem,4.4vh,4vw)] gap-3.5"
      : "text-[min(2.15rem,5.4vh,4.6vw)] gap-5";

  return (
    <StageViewport
      theme="board"
      className="min-h-0 flex-1"
      stage={
        <div className="min-h-0 flex-1 pb-2">
          <CuadernoShell
            testId="lesson-math-work"
            hojaTestId="practica-hoja"
            dataAttrs={{ "data-paso-id": pasoActual?.id ?? "hecho" }}
            turno={terminado ? null : `Tu turno — paso ${idx + 1} de ${proc.pasos.length}`}
            cabeceraHoja={
              <div>
                <p className={`${CUADERNO_ROTULO} text-[#1d5bbf]`}>{proc.rotulo}</p>
                <MathRenderer
                  text={tallFractions(step.question)}
                  emphasis="mark-alternate"
                  className="mt-2 block text-[1.26rem] font-semibold leading-[1.7] text-[#1b2433] [text-wrap:pretty]"
                />
              </div>
            }
            hoja={
              <form
                className={cn(
                  "flex min-h-0 flex-1 flex-col justify-center font-semibold text-[#1b2433]",
                  fontSizeClass,
                )}
                onSubmit={(event) => {
                  event.preventDefault();
                  comprobar();
                }}
              >
                {visualActivo ? <VisualConceptual visual={visualActivo} /> : null}
                <LineaCuaderno celdas={proc.inicio} modo="fijo" esExplicacion testId="math-work-inicio" />

                {proc.pasos.slice(0, Math.min(idx + 1, proc.pasos.length)).map((p, k) => {
                  const esActivo = k === idx;
                  const conAyuda = ayudados.includes(p.id);
                  return (
                    <LineaCuaderno
                      key={p.id}
                      celdas={p.celdas}
                      modo={esActivo ? "activo" : "fijo"}
                      valores={valoresPorPaso[p.id]}
                      mal={esActivo ? error?.mal : undefined}
                      conAyuda={conAyuda}
                      disabled={disabled}
                      fichasPaso={p.fichas}
                      campoActivo={esActivo ? campoActivo : null}
                      onSelectCampo={esActivo ? setCampoElegido : undefined}
                      anotacion={!esActivo ? p.anotacion : undefined}
                      onChange={(fieldId, val) => {
                        setValoresPorPaso((prev) => ({
                          ...prev,
                          [p.id]: { ...(prev[p.id] ?? {}), [fieldId]: val },
                        }));
                        if (val === "") setCampoElegido(fieldId);
                        if (error) setError(null);
                      }}
                      testId={`math-work-fila-${p.id}`}
                    />
                  );
                })}

                {pasoActual && fichasActivas.length > 0 ? (
                  <div
                    className="lesson-idea-enter mt-2 flex flex-col gap-2 rounded-2xl border border-[#1b2433]/12 bg-white/85 px-4 py-3 shadow-xs"
                    data-testid="math-work-fichas"
                  >
                    <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[#526077]">
                      Toca una ficha para colocarla
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {fichasActivas.map((ficha, fIdx) => {
                        const val = valorFicha(ficha);
                        const etiq = etiquetaFicha(ficha);
                        const yaColocada = campoActivo ? valoresActuales[campoActivo] === val : false;
                        return (
                          <button
                            key={`${val}-${fIdx}`}
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                              if (!campoActivo) return;
                              const siguientesValores = { ...valoresActuales, [campoActivo]: val };
                              setValoresPorPaso((prev) => ({
                                ...prev,
                                [pasoActual.id]: siguientesValores,
                              }));
                              const siguienteVacio = inputsActuales.find(
                                (i) => i.id !== campoActivo && !(siguientesValores[i.id] ?? "").trim(),
                              );
                              setCampoElegido(siguienteVacio?.id ?? campoActivo);
                              if (error) setError(null);
                            }}
                            className={cn(
                              "rounded-xl border-2 border-b-[4px] px-4 py-2 text-[1.15rem] font-bold tabular-nums transition-all active:translate-y-[1px] active:border-b-2",
                              yaColocada
                                ? "border-[#1d5bbf] bg-[#1d5bbf]/12 text-[#1d5bbf]"
                                : "border-[#cbd5e1] bg-white text-[#1b2433] hover:border-[#1d5bbf]/65 hover:bg-[#f8fafc]",
                            )}
                            data-testid={`math-work-ficha-${val}`}
                          >
                            <MathRenderer text={etiq} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {pasoActual && mostrarGuia ? (
                  <div
                    className="lesson-idea-enter w-fit rounded-lg border border-[#d97706]/45 bg-[#fef3c7] px-3.5 py-2 text-[0.95rem] font-semibold text-[#92400e]"
                    data-testid="math-work-guia"
                  >
                    Guía: <MathRenderer text={pasoActual.guia} />
                  </div>
                ) : null}

                <button type="submit" hidden aria-hidden tabIndex={-1} />
              </form>
            }
            lado={
              terminado ? (
                <div
                  className="lesson-idea-enter flex flex-col gap-4"
                  role="status"
                  data-testid="lesson-practice-feedback"
                >
                  <p
                    className={cn(
                      "text-[1.35rem] font-semibold leading-snug",
                      ayudados.length === 0 ? "text-[#83c167]" : "text-[#ffd866]",
                    )}
                  >
                    {ayudados.length === 0
                      ? "Hecho: lo has resuelto tú, paso a paso."
                      : "Completado con ayuda en algún paso (marcado en ámbar en la hoja)."}
                  </p>
                  <MathRenderer
                    text={tallFractions(resumenFinal)}
                    emphasis="mark-alternate"
                    className="block text-[1.08rem] font-semibold leading-[1.85] text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <p className={`${CUADERNO_ROTULO} text-[#58c4dd]`} data-testid="math-work-titulo">
                      {pasoActual.titulo}
                    </p>
                    <MathRenderer
                      key={pasoActual.id}
                      text={pasoActual.consigna}
                      emphasis="mark-alternate"
                      className="lesson-idea-enter mt-2 block text-[1.25rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                      data-testid="practica-consigna"
                    />
                  </div>
                  {error ? (
                    <div
                      className="lesson-idea-enter border-l-4 border-[#fc6255] pl-3"
                      role="alert"
                      data-testid="math-work-pista"
                    >
                      <p className={`${CUADERNO_ROTULO} text-[#fc6255]`}>Revisa este paso</p>
                      <MathRenderer
                        text={error.pista}
                        emphasis="mark-alternate"
                        className="mt-1 block text-[1.08rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-4 [&>div]:mt-0">
                    <PredictCheckButton
                      disabled={!completo || disabled}
                      onClick={comprobar}
                      testId="lesson-practice-check"
                    />
                    {mostrarDesatasco ? (
                      <button
                        type="button"
                        onClick={mostrarEstePaso}
                        className="text-sm font-semibold text-[#ffd866] underline decoration-dotted underline-offset-4 hover:text-white"
                        data-testid="math-work-desatasco"
                      >
                        Ver este paso
                      </button>
                    ) : null}
                  </div>
                </>
              )
            }
          />
        </div>
      }
    />
  );
}

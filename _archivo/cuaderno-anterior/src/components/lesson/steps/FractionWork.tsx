"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import {
  CUADERNO_ROTULO,
  CuadernoShell,
} from "@/components/lesson/cuaderno/CuadernoShell";
import {
  FALLOS_DESATASCO,
  FALLOS_GUIA,
  useAyudaFallos,
} from "@/components/lesson/cuaderno/ayuda-fallos";
import { useRegisterLessonStepControl } from "@/components/lesson/LessonStepControlContext";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { StageViewport } from "@/components/lesson/stage/StageViewport";
import { tallFractions } from "@/components/lesson/steps/PracticeShell";
import { PredictCheckButton } from "@/components/lesson/steps/predict-step-ui";
import {
  CAMPOS_ETAPA,
  planFraccion,
  respuestasFraccion,
  revisarEtapa,
  type CampoFraccion,
  type EtapaFraccion,
} from "@/lib/lesson/fraction-work";
import type { FractionWorkSnapshot, StepCheckResult } from "@/lib/lesson/step-attempt";
import type { FractionWorkStep } from "@/lib/lesson/types";
import { usePracticeSnapshotRestore } from "@/lib/lesson/use-practice-snapshot-restore";
import { cn } from "@/lib/utils";

type Props = {
  step: FractionWorkStep;
  onCheck: (result: StepCheckResult) => void;
  disabled?: boolean;
  saved?: FractionWorkSnapshot | null;
};

type Valores = Partial<Record<CampoFraccion, string>>;

const NOMBRE_CAMPO: Record<CampoFraccion, string> = {
  m: "Denominador común",
  n1: "Numerador de la primera fracción",
  n2: "Numerador de la segunda fracción",
  res: "Numerador del resultado",
  sn: "Numerador simplificado",
  sd: "Denominador simplificado",
};

function valoresDe(plan: ReturnType<typeof planFraccion>): Valores {
  const r = respuestasFraccion(plan);
  return {
    m: String(r.m),
    n1: String(r.n1),
    n2: String(r.n2),
    res: String(r.res),
    sn: String(r.sn),
    sd: String(r.sd),
  };
}

/** Fracción apilada en tinta nativa, como se escribe en el cuaderno. */
function Fr({ n, d }: { n: ReactNode; d: ReactNode }) {
  return (
    <span className="inline-flex flex-col items-center gap-[0.1em] align-middle">
      <span className="flex min-h-[1.15em] items-end justify-center px-[0.2em] leading-none">
        {n}
      </span>
      <span aria-hidden className="h-[3px] w-full min-w-[1.5em] rounded-full bg-[#1b2433]" />
      <span className="flex min-h-[1.15em] items-start justify-center px-[0.2em] leading-none">
        {d}
      </span>
    </span>
  );
}

/** Primeros múltiplos hasta alcanzar el m.c.m. (para la guía visual de nivel 2). */
function listaMultiplos(n: number, hasta: number): string {
  const out: number[] = [];
  for (let v = n; v <= hasta && out.length < 6; v += n) out.push(v);
  return out.join(", ");
}

/**
 * Ejercicio guiado «hazlo en la hoja» para suma y resta de fracciones (`a/b ± c/d`).
 * Sigue la práctica guiada progresiva del Cuaderno de Matemáticas:
 *  - 1.er fallo: pista específica que explica el error cometido.
 *  - 2.º fallo: guía visual en la propia hoja (múltiplos, factores ×k, divisor común…).
 *  - 3.er fallo: botón «Ver este paso» para desatascar y continuar.
 * Al completar todas las líneas, el ejercicio se da por superado automáticamente.
 */
export function FractionWork({ step, onCheck, disabled = false, saved = null }: Props) {
  const restored = saved?.kind === "fraction_work" ? saved : null;
  const p = useMemo(
    () => ({ a: step.a, b: step.b, c: step.c, d: step.d, op: step.op }),
    [step.a, step.b, step.c, step.d, step.op],
  );
  const [elegido, setElegido] = useState<number | null>(restored?.m ?? null);
  const plan = useMemo(() => planFraccion(p, elegido), [p, elegido]);
  const [valores, setValores] = useState<Valores>(() =>
    restored ? valoresDe(planFraccion(p, restored.m)) : {},
  );
  const [idx, setIdx] = useState(restored ? plan.etapas.length : 0);
  const [error, setError] = useState<{ mal: CampoFraccion[]; pista: string } | null>(null);
  const ayudas = useAyudaFallos();
  const [escritos, setEscritos] = useState<EtapaFraccion[]>([]);

  usePracticeSnapshotRestore(restored, (snapshot) => {
    const hecho = planFraccion(p, snapshot.m);
    setElegido(snapshot.m);
    setValores(valoresDe(hecho));
    setIdx(hecho.etapas.length);
    setError(null);
  });

  const etapa: EtapaFraccion | undefined = plan.etapas[idx];
  const terminado = etapa === undefined;
  const signo = p.op === "+" ? "+" : "−";
  const operar = p.op === "+" ? "Suma" : "Resta";
  const lista = etapa ? CAMPOS_ETAPA[etapa].every((c) => (valores[c] ?? "").trim() !== "") : false;
  const fallosEtapa = etapa ? ayudas.de(etapa) : 0;
  const mostrarGuia = fallosEtapa >= FALLOS_GUIA;
  const mostrarDesatasco = fallosEtapa >= FALLOS_DESATASCO;

  const avanzar = useCallback(
    (m: number, conAyuda: EtapaFraccion[], etapaCerrada?: EtapaFraccion) => {
      const siguiente = planFraccion(p, m);
      if (etapaCerrada) ayudas.acierta(etapaCerrada);
      setError(null);
      setIdx(idx + 1);
      if (idx + 1 >= siguiente.etapas.length) {
        onCheck({
          correct: true,
          snapshot: { kind: "fraction_work", m: siguiente.m, isCorrect: true },
        });
      }
      return conAyuda;
    },
    [ayudas, idx, onCheck, p],
  );

  const comprobar = useCallback(() => {
    if (!etapa || !lista || disabled) return;
    const revision = revisarEtapa(p, plan, etapa, valores);
    if (!revision.ok) {
      ayudas.falla(etapa);
      setError({ mal: revision.mal, pista: revision.pista });
      return;
    }
    const m = etapa === "denominador" ? Number((valores.m ?? "").trim()) : plan.m;
    if (etapa === "denominador") setElegido(m);
    avanzar(m, escritos, etapa);
  }, [avanzar, ayudas, disabled, escritos, etapa, lista, p, plan, valores]);

  /** Desatasco (nivel 3): muestra esta línea en tinta ámbar y deja seguir con las demás. */
  const escribir = useCallback(() => {
    if (!etapa) return;
    const m = etapa === "denominador" ? plan.mcm : plan.m;
    const buenos = valoresDe(planFraccion(p, m));
    const conAyuda = [...escritos, etapa];
    setValores((v) => ({
      ...v,
      ...Object.fromEntries(CAMPOS_ETAPA[etapa].map((c) => [c, buenos[c]])),
    }));
    if (etapa === "denominador") setElegido(m);
    setEscritos(conAyuda);
    avanzar(m, conAyuda, etapa);
  }, [avanzar, escritos, etapa, p, plan]);

  const control = useMemo(
    () =>
      terminado
        ? null
        : {
            label: "Comprobar",
            onClick: comprobar,
            disabled: !lista || disabled,
            testId: "lesson-check-button",
          },
    [comprobar, disabled, lista, terminado],
  );
  useRegisterLessonStepControl(control);

  const hueco = (campo: CampoFraccion, de: EtapaFraccion, primero = false) => {
    const activa = etapa === de;
    const mal = activa && error?.mal.includes(campo);
    const dado = escritos.includes(de);
    if (!activa) {
      return (
        <span
          className={cn("font-bold", dado ? "text-[#b45309]" : "text-[#167a3f]")}
          data-testid={`fraction-work-${campo}`}
        >
          {(valores[campo] ?? "").replace("-", "−")}
        </span>
      );
    }
    return (
      <input
        type="text"
        inputMode="numeric"
        value={valores[campo] ?? ""}
        onChange={(event) => {
          const limpio = event.target.value.replace(/[^0-9-]/g, "").slice(0, 5);
          setValores((v) => ({ ...v, [campo]: limpio }));
          if (error) setError(null);
        }}
        disabled={disabled}
        placeholder="?"
        autoFocus={primero}
        autoComplete="off"
        aria-label={NOMBRE_CAMPO[campo]}
        aria-invalid={mal ? true : undefined}
        className={cn(
          "w-[2.1em] rounded-md border-0 border-b-[3px] border-dashed border-[#1d5bbf] bg-[#1d5bbf]/10 px-1 py-0.5 text-center font-bold text-[#1d5bbf] outline-none placeholder:text-[#526077]/45 focus:border-solid",
          mal && "animate-shake border-[#c53030] bg-[#c53030]/10 text-[#c53030]",
        )}
        data-testid={`fraction-work-${campo}`}
      />
    );
  };

  const visto = (de: EtapaFraccion) => plan.etapas.indexOf(de) !== -1 && idx >= plan.etapas.indexOf(de);
  const fijo = (texto: ReactNode, tono = "") => <span className={cn("font-bold", tono)}>{texto}</span>;
  const comun = fijo(plan.m, "text-[#b45309]");

  const consigna: Record<EtapaFraccion, string> = {
    denominador:
      p.b === p.d
        ? `Las dos fracciones ya tienen el mismo denominador. Escríbelo como **denominador común**.`
        : `Con denominadores distintos ($${p.b}$ y $${p.d}$) los trozos no son del mismo tamaño. Escribe en la hoja un **denominador común**: un múltiplo de los dos.`,
    equivalentes: `Pasa cada fracción a denominador $${plan.m}$. Lo que se multiplica abajo, se multiplica **también arriba**.`,
    numeradores: `Ya son trozos del mismo tamaño. ${operar} los **numeradores**; el denominador se queda como está.`,
    simplificar: `$\\dfrac{${plan.res}}{${plan.m}}$ todavía se puede simplificar. Escribe la fracción **irreducible**.`,
  };

  /** Guía visual en la propia hoja al alcanzar el 2.º fallo en la etapa actual. */
  const guiaEnHoja: Record<EtapaFraccion, string> = {
    denominador:
      p.b === p.d
        ? `El denominador común es el propio ${p.b}.`
        : `Múltiplos de ${p.b}: ${listaMultiplos(p.b, plan.mcm)} | de ${p.d}: ${listaMultiplos(p.d, plan.mcm)}`,
    equivalentes: `Multiplica arriba y abajo: ${p.a}×${plan.k1} y ${p.c}×${plan.k2}`,
    numeradores: `Calcula arriba: ${plan.n1} ${signo} ${plan.n2} (abajo sigue ${plan.m})`,
    simplificar: `Divide arriba y abajo entre ${plan.g}`,
  };

  const resumen =
    (plan.m === plan.mcm ? step.explanation : undefined) ??
    `$\\dfrac{${p.a}}{${p.b}} ${p.op} \\dfrac{${p.c}}{${p.d}} = \\dfrac{${plan.n1}}{${plan.m}} ${p.op} \\dfrac{${plan.n2}}{${plan.m}} = \\dfrac{${plan.sn}}{${plan.sd}}$.`;

  return (
    <StageViewport
      theme="board"
      className="min-h-0 flex-1"
      stage={
        <div className="min-h-0 flex-1 pb-2">
          <CuadernoShell
            testId="lesson-fraction-work"
            hojaTestId="practica-hoja"
            dataAttrs={{ "data-etapa": etapa ?? "hecho" }}
            turno={terminado ? null : `Tu turno — línea ${idx + 1} de ${plan.etapas.length}`}
            cabeceraHoja={
              <div>
                <p className={`${CUADERNO_ROTULO} text-[#1d5bbf]`}>Ejercicio</p>
                <MathRenderer
                  text={tallFractions(step.question)}
                  emphasis="mark-alternate"
                  className="mt-2 block text-[1.32rem] font-semibold leading-snug text-[#1b2433] [text-wrap:pretty]"
                />
              </div>
            }
            hoja={
              <form
                className="flex min-h-0 flex-1 flex-col justify-center gap-6 text-[min(2.25rem,5.8vh,4.8vw)] font-semibold text-[#1b2433]"
                onSubmit={(event) => {
                  event.preventDefault();
                  comprobar();
                }}
              >
                <div className="flex flex-wrap items-center gap-[0.45em]" data-testid="fraction-work-fila-1">
                  <Fr
                    n={fijo(p.a)}
                    d={fijo(p.b, visto("denominador") && idx <= 1 ? "text-[#b45309]" : "")}
                  />
                  <span>{signo}</span>
                  <Fr
                    n={fijo(p.c)}
                    d={fijo(p.d, visto("denominador") && idx <= 1 ? "text-[#b45309]" : "")}
                  />
                  <span className="ml-[0.6em] flex items-center gap-[0.45em] text-[0.56em] text-[#526077]">
                    denominador común:
                    <span className="text-[1.6em]">{hueco("m", "denominador", true)}</span>
                  </span>
                </div>

                {idx >= 1 ? (
                  <div
                    className="lesson-idea-enter flex flex-wrap items-center gap-[0.45em]"
                    data-testid="fraction-work-fila-2"
                  >
                    <span>=</span>
                    <Fr n={hueco("n1", "equivalentes", true)} d={comun} />
                    <span>{signo}</span>
                    <Fr n={hueco("n2", "equivalentes")} d={comun} />
                    {idx >= 2 && (plan.k1 !== 1 || plan.k2 !== 1) ? (
                      <span className="ml-[0.5em] text-[0.48em] font-bold text-[#b45309]">
                        {plan.k1 === 1
                          ? `la segunda ×${plan.k2}`
                          : plan.k2 === 1
                            ? `la primera ×${plan.k1}`
                            : `×${plan.k1} y ×${plan.k2}`}
                        , arriba y abajo
                      </span>
                    ) : null}
                  </div>
                ) : null}

                {idx >= 2 ? (
                  <div
                    className="lesson-idea-enter flex flex-wrap items-center gap-[0.45em]"
                    data-testid="fraction-work-fila-3"
                  >
                    <span>=</span>
                    <Fr
                      n={
                        <span className="whitespace-nowrap font-bold text-[#1d5bbf]">
                          {plan.n1} {signo} {plan.n2}
                        </span>
                      }
                      d={comun}
                    />
                    <span>=</span>
                    <Fr n={hueco("res", "numeradores", true)} d={comun} />
                    {plan.etapas.includes("simplificar") && idx >= 3 ? (
                      <>
                        <span>=</span>
                        <Fr n={hueco("sn", "simplificar", true)} d={hueco("sd", "simplificar")} />
                      </>
                    ) : null}
                  </div>
                ) : null}

                {etapa && mostrarGuia ? (
                  <div
                    className="lesson-idea-enter w-fit rounded-lg border border-[#d97706]/45 bg-[#fef3c7] px-3.5 py-2 text-[0.95rem] font-semibold text-[#92400e]"
                    data-testid="fraction-work-guia"
                  >
                    Guía: {guiaEnHoja[etapa]}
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
                      escritos.length === 0 ? "text-[#83c167]" : "text-[#ffd866]",
                    )}
                  >
                    {escritos.length === 0
                      ? "Hecho: lo has resuelto tú, línea a línea."
                      : "Completado con ayuda en algún paso (marcado en ámbar en la hoja)."}
                  </p>
                  <MathRenderer
                    text={tallFractions(resumen)}
                    emphasis="mark-alternate"
                    className="block text-[1.18rem] font-semibold leading-relaxed text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                  />
                  {plan.m !== plan.mcm ? (
                    <MathRenderer
                      text={`Has usado $${plan.m}$ como denominador común y es válido. Con el m.c.m., $${plan.mcm}$, salen números más pequeños y hay menos que simplificar.`}
                      className="block text-[1.02rem] font-semibold leading-snug text-[color:var(--stage-muted,#b8c2d0)] [text-wrap:pretty]"
                    />
                  ) : null}
                </div>
              ) : (
                <>
                  <MathRenderer
                    key={etapa}
                    text={consigna[etapa]}
                    emphasis="mark-alternate"
                    className="lesson-idea-enter block text-[1.25rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                    data-testid="practica-consigna"
                  />
                  {error ? (
                    <div
                      className="lesson-idea-enter border-l-4 border-[#fc6255] pl-3"
                      role="alert"
                      data-testid="fraction-work-pista"
                    >
                      <p className={`${CUADERNO_ROTULO} text-[#fc6255]`}>Revisa esta línea</p>
                      <MathRenderer
                        text={error.pista}
                        emphasis="mark-alternate"
                        className="mt-1 block text-[1.08rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-4 [&>div]:mt-0">
                    <PredictCheckButton
                      disabled={!lista || disabled}
                      onClick={comprobar}
                      testId="lesson-practice-check"
                    />
                    {mostrarDesatasco ? (
                      <button
                        type="button"
                        onClick={escribir}
                        className="text-sm font-semibold text-[#ffd866] underline decoration-dotted underline-offset-4 hover:text-white"
                        data-testid="fraction-work-escribir"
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

"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { useRegisterLessonStepControl } from "@/components/lesson/LessonStepControlContext";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { ROTULO_HOJA } from "@/components/lesson/steps/HojaPractica";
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

/** A partir de cuántos fallos en una línea se ofrece verla escrita. */
const FALLOS_PARA_AYUDA = 2;

function valoresDe(plan: ReturnType<typeof planFraccion>): Valores {
  const r = respuestasFraccion(plan);
  return { m: String(r.m), n1: String(r.n1), n2: String(r.n2), res: String(r.res), sn: String(r.sn), sd: String(r.sd) };
}

/** Fracción apilada, como se escribe en la libreta. */
function Fr({ n, d }: { n: ReactNode; d: ReactNode }) {
  return (
    <span className="inline-flex flex-col items-center gap-[0.1em] align-middle">
      <span className="flex min-h-[1.15em] items-end justify-center px-[0.2em] leading-none">{n}</span>
      <span aria-hidden className="h-[3px] w-full min-w-[1.5em] rounded-full bg-white" />
      <span className="flex min-h-[1.15em] items-start justify-center px-[0.2em] leading-none">{d}</span>
    </span>
  );
}

/**
 * Ejercicio «hazlo en la hoja»: una suma o resta de fracciones que el alumno escribe línea a línea. Cada línea se comprueba al
 * momento; si falla, la pista dice qué ha pasado y puede corregir. Tras dos fallos en una línea puede pedir que se la escriban.
 */
export function FractionWork({ step, onCheck, disabled = false, saved = null }: Props) {
  const restored = saved?.kind === "fraction_work" ? saved : null;
  const p = useMemo(() => ({ a: step.a, b: step.b, c: step.c, d: step.d, op: step.op }), [step.a, step.b, step.c, step.d, step.op]);
  const [elegido, setElegido] = useState<number | null>(restored?.m ?? null);
  const plan = useMemo(() => planFraccion(p, elegido), [p, elegido]);
  const [valores, setValores] = useState<Valores>(() => (restored ? valoresDe(planFraccion(p, restored.m)) : {}));
  const [idx, setIdx] = useState(restored ? plan.etapas.length : 0);
  const [error, setError] = useState<{ mal: CampoFraccion[]; pista: string } | null>(null);
  const [fallos, setFallos] = useState(0);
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

  /** Cierra la etapa actual con `m` como denominador común y pasa a la siguiente (o termina). */
  const avanzar = useCallback(
    (m: number, conAyuda: EtapaFraccion[]) => {
      const siguiente = planFraccion(p, m);
      setError(null);
      setFallos(0);
      setIdx(idx + 1);
      if (idx + 1 >= siguiente.etapas.length) {
        const correct = conAyuda.length === 0;
        onCheck({ correct, snapshot: { kind: "fraction_work", m: siguiente.m, isCorrect: correct } });
      }
    },
    [idx, onCheck, p],
  );

  const comprobar = useCallback(() => {
    if (!etapa || !lista || disabled) return;
    const revision = revisarEtapa(p, plan, etapa, valores);
    if (!revision.ok) {
      setError({ mal: revision.mal, pista: revision.pista });
      setFallos((n) => n + 1);
      return;
    }
    const m = etapa === "denominador" ? Number((valores.m ?? "").trim()) : plan.m;
    if (etapa === "denominador") setElegido(m);
    avanzar(m, escritos);
  }, [avanzar, disabled, escritos, etapa, lista, p, plan, valores]);

  /** «Escríbemelo»: la línea aparece resuelta y el ejercicio sigue, pero ya no cuenta como hecho sin ayuda. */
  const escribir = useCallback(() => {
    if (!etapa) return;
    const m = etapa === "denominador" ? plan.mcm : plan.m;
    const buenos = valoresDe(planFraccion(p, m));
    const conAyuda = [...escritos, etapa];
    setValores((v) => ({ ...v, ...Object.fromEntries(CAMPOS_ETAPA[etapa].map((c) => [c, buenos[c]])) }));
    if (etapa === "denominador") setElegido(m);
    setEscritos(conAyuda);
    avanzar(m, conAyuda);
  }, [avanzar, escritos, etapa, p, plan]);

  const control = useMemo(
    () => (terminado ? null : { label: "Comprobar", onClick: comprobar, disabled: !lista || disabled, testId: "lesson-check-button" }),
    [comprobar, disabled, lista, terminado],
  );
  useRegisterLessonStepControl(control);

  const hueco = (campo: CampoFraccion, de: EtapaFraccion, primero = false) => {
    const activa = etapa === de;
    const mal = activa && error?.mal.includes(campo);
    const dado = escritos.includes(de);
    if (!activa) {
      return (
        <span className={cn("font-bold", dado ? "text-[#ff9f43]" : "text-[#83c167]")} data-testid={`fraction-work-${campo}`}>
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
          "w-[2em] rounded-md border-0 border-b-[3px] border-dashed border-[#58c4dd] bg-[#58c4dd]/10 px-1 py-0.5 text-center font-bold text-[#58c4dd] outline-none placeholder:text-white/30 focus:border-solid",
          mal && "animate-shake border-[#fc6255] bg-[#fc6255]/10 text-[#fc6255]",
        )}
        data-testid={`fraction-work-${campo}`}
      />
    );
  };

  const visto = (de: EtapaFraccion) => plan.etapas.indexOf(de) !== -1 && idx >= plan.etapas.indexOf(de);
  const fijo = (texto: ReactNode, tono = "") => <span className={cn("font-bold", tono)}>{texto}</span>;
  const comun = fijo(plan.m, "text-[#ffd866]");

  const consigna: Record<EtapaFraccion, string> = {
    denominador:
      p.b === p.d
        ? `Las dos fracciones ya tienen el mismo denominador. Escríbelo como **denominador común**.`
        : `Con denominadores distintos ($${p.b}$ y $${p.d}$) los trozos no son del mismo tamaño. Escribe en la hoja un **denominador común**: un múltiplo de los dos.`,
    equivalentes: `Pasa cada fracción a denominador $${plan.m}$. Lo que se multiplica abajo, se multiplica **también arriba**.`,
    numeradores: `Ya son trozos del mismo tamaño. ${operar} los **numeradores**; el denominador se queda como está.`,
    simplificar: `$\\dfrac{${plan.res}}{${plan.m}}$ todavía se puede simplificar. Escribe la fracción **irreducible**.`,
  };

  // La explicación escrita en la lección cuenta el camino del m.c.m.; con otro denominador común se resume lo que hizo el alumno.
  const resumen =
    (plan.m === plan.mcm ? step.explanation : undefined) ??
    `$\\dfrac{${p.a}}{${p.b}} ${p.op} \\dfrac{${p.c}}{${p.d}} = \\dfrac{${plan.n1}}{${plan.m}} ${p.op} \\dfrac{${plan.n2}}{${plan.m}} = \\dfrac{${plan.sn}}{${plan.sd}}$.`;

  return (
    <section
      className="grid h-full min-h-0 gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8"
      data-testid="lesson-fraction-work"
      data-arrange="pizarra"
      data-etapa={etapa ?? "hecho"}
    >
      <div className="hoja-libreta flex min-h-0 min-w-0 overflow-hidden [container-type:size]" data-testid="practica-hoja">
        <form
          className="pizarra-tinta flex h-full w-full flex-col gap-[3cqh] overflow-hidden py-8 pl-20 pr-8 text-white"
          onSubmit={(event) => {
            event.preventDefault();
            comprobar();
          }}
        >
          <div className="shrink-0">
            <p className={`${ROTULO_HOJA} text-[#58c4dd]`}>Ejercicio</p>
            <MathRenderer text={tallFractions(step.question)} emphasis="mark-alternate" className="mt-2 block text-[min(1.3rem,3.6cqh)] font-semibold leading-snug [text-wrap:pretty]" />
          </div>

          <div className="flex min-h-0 flex-1 flex-col justify-center gap-[0.6em] text-[min(2.3rem,6.4cqh,5.4cqw)] font-semibold">
            <div className="flex items-center gap-[0.45em] whitespace-nowrap" data-testid="fraction-work-fila-1">
              <Fr n={fijo(p.a)} d={fijo(p.b, visto("denominador") && idx <= 1 ? "text-[#ffd866]" : "")} />
              <span>{signo}</span>
              <Fr n={fijo(p.c)} d={fijo(p.d, visto("denominador") && idx <= 1 ? "text-[#ffd866]" : "")} />
              <span className="ml-[0.8em] flex items-center gap-[0.5em] text-[0.58em] text-white/80">
                denominador común:
                <span className="text-[1.6em]">{hueco("m", "denominador", true)}</span>
              </span>
            </div>

            {idx >= 1 ? (
              <div className="lesson-idea-enter flex items-center gap-[0.45em] whitespace-nowrap" data-testid="fraction-work-fila-2">
                <span>=</span>
                <Fr n={hueco("n1", "equivalentes", true)} d={comun} />
                <span>{signo}</span>
                <Fr n={hueco("n2", "equivalentes")} d={comun} />
                {idx >= 2 && (plan.k1 !== 1 || plan.k2 !== 1) ? (
                  <span className="ml-[0.6em] text-[0.5em] text-[#ff9f43]">
                    {plan.k1 === 1 ? `la segunda ×${plan.k2}` : plan.k2 === 1 ? `la primera ×${plan.k1}` : `×${plan.k1} y ×${plan.k2}`}, arriba y abajo
                  </span>
                ) : null}
              </div>
            ) : null}

            {idx >= 2 ? (
              <div className="lesson-idea-enter flex items-center gap-[0.45em] whitespace-nowrap" data-testid="fraction-work-fila-3">
                <span>=</span>
                <Fr
                  n={
                    <span className="whitespace-nowrap font-bold text-[#58c4dd]">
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
          </div>
          {/* Sin botón propio en la hoja: Intro envía la línea. */}
          <button type="submit" hidden aria-hidden tabIndex={-1} />
        </form>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col py-2">
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden pr-1 pt-[3%]">
          {terminado ? (
            <div className="lesson-idea-enter flex flex-col gap-4" role="status" data-testid="lesson-practice-feedback">
              <p className={cn("text-[1.4rem] font-semibold leading-snug", escritos.length === 0 ? "text-[#83c167]" : "text-[#ffd866]")}>
                {escritos.length === 0 ? "Hecho: lo has resuelto tú, línea a línea." : "Terminado, con alguna línea escrita por mí (en naranja)."}
              </p>
              <MathRenderer text={tallFractions(resumen)} emphasis="mark-alternate" className="block text-[1.2rem] font-semibold leading-relaxed text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]" />
              {plan.m !== plan.mcm ? (
                <MathRenderer
                  text={`Has usado $${plan.m}$ como denominador común y es válido. Con el m.c.m., $${plan.mcm}$, salen números más pequeños y hay menos que simplificar.`}
                  className="block text-[1.05rem] font-semibold leading-snug text-[color:var(--stage-muted,#b8c2d0)] [text-wrap:pretty]"
                />
              ) : null}
            </div>
          ) : (
            <>
              <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#ffd866] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1b2433]">
                <span aria-hidden className="inline-block size-2 animate-pulse rounded-full bg-[#1b2433]" />
                Tu turno · línea {idx + 1} de {plan.etapas.length}
              </p>
              <MathRenderer
                key={etapa}
                text={consigna[etapa]}
                emphasis="mark-alternate"
                className="lesson-idea-enter block text-[1.3rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                data-testid="practica-consigna"
              />
              {error ? (
                <div className="lesson-idea-enter border-l-4 border-[#fc6255] pl-3" role="alert" data-testid="fraction-work-pista">
                  <p className={`${ROTULO_HOJA} text-[#fc6255]`}>No es eso</p>
                  <MathRenderer text={error.pista} emphasis="mark-alternate" className="mt-1 block text-[1.1rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]" />
                </div>
              ) : null}
              <div className="flex flex-wrap items-center gap-4 [&>div]:mt-0">
                <PredictCheckButton disabled={!lista || disabled} onClick={comprobar} testId="lesson-practice-check" />
                {fallos >= FALLOS_PARA_AYUDA ? (
                  <button
                    type="button"
                    onClick={escribir}
                    className="text-sm font-semibold text-[color:var(--stage-muted,#b8c2d0)] underline decoration-dotted underline-offset-4 hover:text-[color:var(--stage-ink,#fff)]"
                    data-testid="fraction-work-escribir"
                  >
                    Escríbeme esta línea
                  </button>
                ) : null}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

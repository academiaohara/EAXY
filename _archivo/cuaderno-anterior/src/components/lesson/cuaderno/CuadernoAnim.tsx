"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CUADERNO_ROTULO,
  CuadernoShell,
} from "@/components/lesson/cuaderno/CuadernoShell";
import { LineaCuaderno } from "@/components/lesson/cuaderno/LineaCuaderno";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { tallFractions } from "@/components/lesson/steps/PracticeShell";
import {
  construirProcedimiento,
  respuestasDePaso,
  type MathWorkSpec,
} from "@/lib/lesson/cuaderno/motor";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { cn } from "@/lib/utils";

type CuadernoAnimProps = {
  spec: MathWorkSpec;
  titulo?: string;
  beatMs?: number;
};

/**
 * Explicación animada paso a paso sobre la hoja cuadriculada (`{ kind: "cuaderno", spec }`).
 * Consume exactamente el mismo `MathWorkSpec` que `CuadernoTrabajo` (análogo a `ConstruccionAnim`
 * frente a `ConstruccionPractica` en Dibujo Técnico).
 */
export function CuadernoAnim({ spec, titulo, beatMs = 4600 }: CuadernoAnimProps) {
  const proc = useMemo(() => construirProcedimiento(spec), [spec]);
  const reducido = useReducedMotion();
  // Paso 0 = enunciado inicial; pasos 1..N = cada línea del procedimiento.
  const total = 1 + proc.pasos.length;
  const [paso, setPaso] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(true);
  const activo = reproduciendo && !reducido && paso < total - 1;

  useEffect(() => {
    if (!activo) return;
    const t = window.setTimeout(() => setPaso((p) => Math.min(total - 1, p + 1)), beatMs);
    return () => window.clearTimeout(t);
  }, [activo, beatMs, paso, total]);

  const pasoActual = paso > 0 ? proc.pasos[paso - 1] : null;
  const textoLado = pasoActual
    ? (pasoActual.explicacion ?? pasoActual.consigna)
    : (proc.notaInicio ?? "Observa el enunciado de partida y cómo se transforma línea a línea.");

  const fontSizeClass =
    proc.pasos.length >= 4
      ? "text-[min(1.85rem,4.6vh,4.2vw)] gap-4"
      : "text-[min(2.15rem,5.4vh,4.6vw)] gap-5";

  return (
    <CuadernoShell
      testId="cuaderno-anim"
      hojaTestId="cuaderno-anim-hoja"
      dataAttrs={{ "data-paso": paso }}
      cabeceraHoja={
        <MathRenderer
          text={titulo ?? proc.rotulo}
          className={`${CUADERNO_ROTULO} block text-[#1d5bbf] [&_.katex]:normal-case`}
        />
      }
      hoja={
        <div
          className={cn(
            "flex min-h-0 flex-1 flex-col justify-center font-semibold text-[#1b2433]",
            fontSizeClass,
          )}
        >
          <LineaCuaderno celdas={proc.inicio} modo="fijo" esExplicacion testId="cuaderno-anim-inicio" />
          {proc.pasos.slice(0, paso).map((p) => (
            <LineaCuaderno
              key={p.id}
              celdas={p.celdas}
              modo="fijo"
              esExplicacion
              valores={respuestasDePaso(p)}
              fichasPaso={p.fichas}
              anotacion={p.anotacion}
              testId={`cuaderno-anim-fila-${p.id}`}
            />
          ))}
        </div>
      }
      lado={
        <div key={paso} className="lesson-idea-enter flex flex-col gap-3" aria-live="polite">
          <p className={`${CUADERNO_ROTULO} text-[#58c4dd]`}>
            {pasoActual ? pasoActual.titulo : "Punto de partida"}
          </p>
          <MathRenderer
            text={tallFractions(textoLado)}
            emphasis="mark-alternate"
            className="block text-[1.35rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
          />
          {paso === total - 1 ? (
            <MathRenderer
              text={tallFractions(proc.resumen)}
              emphasis="mark-alternate"
              className="mt-2 block border-l-4 border-[#83c167] pl-3 text-[1.12rem] font-semibold leading-relaxed text-[#83c167]"
            />
          ) : null}
        </div>
      }
      repro={{
        activo,
        onAlternar: () => {
          if (paso >= total - 1) {
            setPaso(0);
            setReproduciendo(true);
          } else {
            setReproduciendo((v) => !v);
          }
        },
        onRepetir: () => {
          setPaso(0);
          setReproduciendo(true);
        },
      }}
      nav={{
        paso,
        total,
        onIr: (n) => {
          setReproduciendo(false);
          setPaso(Math.max(0, Math.min(total - 1, n)));
        },
        testIdPrefix: "cuaderno-anim",
      }}
    />
  );
}

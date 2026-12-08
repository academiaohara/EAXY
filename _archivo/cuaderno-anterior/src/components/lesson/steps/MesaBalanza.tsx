"use client";

import { useState } from "react";
import { RotateCcwIcon, Undo2Icon } from "lucide-react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { useRegisterLessonStepControl } from "@/components/lesson/LessonStepControlContext";
import { Balanza } from "@/components/lesson/anim/scenes/balanza-dibujo";
import { CUADERNO_BTN, CUADERNO_ROTULO, CuadernoShell } from "@/components/lesson/cuaderno/CuadernoShell";
import { StageViewport } from "@/components/lesson/stage/StageViewport";
import { MANIM } from "@/components/lesson/anim/palette";
import { PredictCheckButton } from "@/components/lesson/steps/predict-step-ui";
import {
  ecuacion,
  equilibrada,
  estadoInicial,
  pesoCaja,
  platoQueBaja,
  quitar,
  resuelta,
  type EstadoBalanza,
  type RetoBalanza,
} from "@/lib/lesson/mesa-balanza";
import { cn } from "@/lib/utils";
import type { MesaSnapshot, StepCheckResult } from "@/lib/lesson/step-attempt";
import type { MesaStep } from "@/lib/lesson/types";

type Props = {
  step: MesaStep;
  onCheck: (result: StepCheckResult) => void;
  disabled?: boolean;
  saved?: MesaSnapshot | null;
};

const textoReto = (r: RetoBalanza) => `${r.a > 1 ? r.a : ""}x${r.b ? ` + ${r.b}` : ""} = ${r.c}`;

/** Qué decir según cómo ha quedado la balanza tras el último movimiento. */
function guia(
  e: EstadoBalanza,
  x: number,
  movido: boolean,
  cajasIniciales: number,
): { tono: "info" | "aviso" | "ok"; texto: string } {
  if (resuelta(e, x)) {
    return { tono: "ok", texto: `**Equilibrada con la caja sola.** La caja pesa lo mismo que las bolitas del otro plato: $x = ${x}$.` };
  }
  const baja = platoQueBaja(e, x);
  if (baja) {
    const sube = baja === "izq" ? "derecho" : "izquierdo";
    const quitoCaja = e.izq.cajas + e.der.cajas < cajasIniciales;
    const extra = quitoCaja
      ? " Has quitado una caja: quita bolitas del otro plato **hasta que vuelva al equilibrio**. Así sabrás cuánto pesa una caja."
      : " Quita lo mismo del otro plato.";
    return {
      tono: "aviso",
      texto: `**Se ha inclinado**: el plato ${sube} pesa menos. Los dos platos ya no pesan lo mismo.${extra} Si te has pasado, usa «Deshacer».`,
    };
  }
  if (!movido) {
    return {
      tono: "info",
      texto: "Deja **una caja sola** en un plato con la balanza **equilibrada**. Toca una caja o una bolita para quitarla.",
    };
  }
  const p = e.izq.cajas > 0 ? e.izq : e.der;
  if (p.bolas > 0) {
    return { tono: "info", texto: `Equilibrada. Aún hay bolitas junto a la caja: la balanza dice $${ecuacion(e, x)}$.` };
  }
  return {
    tono: "info",
    texto: `Equilibrada: $${ecuacion(e, x)}$. Las cajas son iguales. Quita **una** y mira cuántas bolitas tienes que quitar del otro plato para equilibrar.`,
  };
}

/** Mesa de la balanza: el alumno resuelve `a·x + b = c` quitando objetos con las manos; la balanza se inclina si no es igual. */
export function MesaBalanza({ step, onCheck, disabled = false, saved = null }: Props) {
  const retos = step.mesa.retos;
  const yaHecho = saved?.kind === "mesa";
  const [indice, setIndice] = useState(yaHecho ? retos.length - 1 : 0);
  const reto = retos[indice]!;
  const x = pesoCaja(reto);
  // Al volver a una práctica ya hecha se enseña la última balanza resuelta, no su posición de partida.
  const [historia, setHistoria] = useState<EstadoBalanza[]>(() => [
    yaHecho ? { izq: { cajas: 1, bolas: 0 }, der: { cajas: 0, bolas: pesoCaja(reto) } } : estadoInicial(reto),
  ]);
  const [aviso, setAviso] = useState<string | null>(null);
  const [comprobado, setComprobado] = useState(yaHecho);
  const estado = historia[historia.length - 1]!;
  const hecha = resuelta(estado, x);
  const terminado = (hecha && indice === retos.length - 1) || yaHecho;
  const bloqueado = disabled || comprobado || hecha;

  const onToque = (lado: "izq" | "der", tipo: "caja" | "bola") => {
    if (bloqueado) return;
    const r = quitar(estado, lado, tipo);
    if (r.estado === null) {
      setAviso(r.aviso);
      return;
    }
    const nuevo = r.estado;
    setAviso(null);
    setHistoria((h) => [...h, nuevo]);
  };

  const siguiente = () => {
    const n = indice + 1;
    setIndice(n);
    setHistoria([estadoInicial(retos[n]!)]);
    setAviso(null);
  };

  const handleCheck = () => {
    if (!terminado || comprobado) return;
    setComprobado(true);
    onCheck({ correct: true, snapshot: { kind: "mesa", isCorrect: true } });
  };

  // El registro del control se renueva por su firma (texto, estado); el manejador se lee del último render.
  useRegisterLessonStepControl(
    comprobado
      ? null
      : { label: "Comprobar", onClick: handleCheck, disabled: !terminado || disabled, testId: "lesson-check-button" },
  );

  const g = guia(estado, x, historia.length > 1, reto.a);
  const huecos = {
    izq: { cajas: reto.a, bolas: reto.b },
    der: { cajas: 0, bolas: reto.c },
  };

  return (
    <StageViewport
      theme="board"
      className="min-h-0 flex-1"
      stage={
        <div className="min-h-0 flex-1 pb-2">
          <CuadernoShell
            testId="lesson-mesa-balanza"
            dataAttrs={{ "data-reto": indice, "data-resuelta": hecha ? "1" : "0" }}
            hojaTestId="mesa-hoja"
            turno={comprobado ? null : "Tu turno"}
            cabeceraHoja={
              <div className="flex items-baseline justify-between gap-4">
                <p className={cn(CUADERNO_ROTULO, "text-[#1d5bbf]")}>
                  Balanza {indice + 1} de {retos.length}
                </p>
                <MathRenderer text={`$${textoReto(reto)}$`} className="text-lg font-semibold text-[#526077]" />
              </div>
            }
            hoja={
              <div className="flex min-h-0 flex-1 flex-col items-center justify-center [&_svg]:max-h-[58vh]">
                <Balanza
                  key={indice}
                  izq={estado.izq}
                  der={estado.der}
                  x={x}
                  huecos={huecos}
                  arriba={hecha ? `x = ${x}` : ecuacion(estado, x).replace("\\neq", "≠")}
                  arribaColor={hecha ? MANIM.green : equilibrada(estado, x) ? MANIM.yellow : MANIM.red}
                  onToque={bloqueado ? undefined : (l, t) => onToque(l, t)}
                />
              </div>
            }
            lado={
              <div className="flex flex-col gap-4">
                <div
                  className={cn(
                    "rounded-xl border px-4 py-3 text-sm leading-relaxed sm:text-base",
                    g.tono === "info" && "border-[#3d4f66] text-[color:var(--stage-ink,#fff)]",
                    g.tono === "aviso" && "border-[#fc6255]/60 bg-[#fc6255]/12 text-[color:var(--stage-ink,#fff)]",
                    g.tono === "ok" && "border-[#83c167]/60 bg-[#83c167]/12 text-[color:var(--stage-ink,#fff)]",
                  )}
                  aria-live="polite"
                  data-testid="mesa-guia"
                >
                  <MathRenderer text={g.texto} />
                </div>
                {aviso ? (
                  <p className="text-sm text-[#ffd866]" data-testid="mesa-aviso">
                    {aviso}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={CUADERNO_BTN}
                    disabled={bloqueado || historia.length < 2}
                    onClick={() => setHistoria((h) => h.slice(0, -1))}
                    data-testid="mesa-deshacer"
                  >
                    <Undo2Icon className="size-4" aria-hidden />
                    Deshacer
                  </button>
                  <button
                    type="button"
                    className={CUADERNO_BTN}
                    disabled={bloqueado || historia.length < 2}
                    onClick={() => setHistoria((h) => h.slice(0, 1))}
                    data-testid="mesa-reiniciar"
                  >
                    <RotateCcwIcon className="size-4" aria-hidden />
                    Empezar de nuevo
                  </button>
                </div>
                {hecha && indice < retos.length - 1 ? (
                  <button
                    type="button"
                    onClick={siguiente}
                    className="w-fit rounded-xl bg-[#ffd866] px-5 py-2.5 text-base font-bold text-[#1b2433] shadow hover:brightness-105"
                    data-testid="mesa-siguiente"
                  >
                    Siguiente balanza →
                  </button>
                ) : null}
                {terminado && !comprobado ? (
                  <div className="[&>div]:mt-0 [&>div]:justify-start">
                    <PredictCheckButton disabled={disabled} onClick={handleCheck} testId="lesson-practice-check" />
                  </div>
                ) : null}
                {comprobado && step.explanation ? (
                  <MathRenderer text={step.explanation} className="block text-sm text-[color:var(--stage-ink,#fff)]" />
                ) : null}
              </div>
            }
          />
        </div>
      }
    />
  );
}

"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { buildSlideAnim } from "@/components/lesson/anim/registry";
import {
  CUADERNO_ROTULO,
  CuadernoShell,
  TINTA_TEXTO,
  type TintaTone,
} from "@/components/lesson/cuaderno/CuadernoShell";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { StageViewport } from "@/components/lesson/stage/StageViewport";
import { PredictCheckButton } from "@/components/lesson/steps/predict-step-ui";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import type { HelpBranch, SlideBlock } from "@/lib/lesson/types";
import { cn } from "@/lib/utils";

/** Una parte de la explicación: ocupa la hoja entera con tinta nativa a tamaño grande. */
export type ParteHoja = {
  rotulo: string;
  tono: TintaTone;
  tachado?: string;
  destacado?: string;
  texto?: string;
};

export const ROTULO_HOJA = CUADERNO_ROTULO;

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
    out.push({
      rotulo: "Tu respuesta",
      tono: "red",
      tachado: o.respuesta,
      texto: o.fallo ?? "No es la respuesta correcta.",
    });
  }
  if (o.correcta || o.explicacion) {
    out.push({
      rotulo: o.isCorrect ? "Correcto" : "La respuesta",
      tono: "green",
      destacado: o.correcta,
      texto: o.explicacion,
    });
  }
  if (!o.isCorrect) {
    for (const h of (o.ayudas ?? []).slice(0, 3)) {
      out.push({ rotulo: h.label, tono: "blue", texto: h.message });
    }
  }
  return out;
}

type Props = {
  testId: string;
  pregunta: string;
  /** El enunciado se escribe en la hoja (encima del trabajo) en vez de a la derecha. */
  preguntaEnHoja?: boolean;
  /** Rótulo de cabecera en la hoja cuando `preguntaEnHoja` está activo. */
  rotuloHoja?: string;
  /** Lo que el alumno hace sobre la hoja; tras comprobar sigue ahí, corregido, como primera parte. */
  trabajo: ReactNode;
  /** Material de la columna derecha (p. ej. tarjetas por colocar, controles de división o explicación). */
  lado?: ReactNode;
  /** Material de la columna derecha que se muestra también tras comprobar (p. ej. lectura del resultado). */
  ladoTrasComprobar?: ReactNode;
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
 * Ejercicio del Cuaderno de Matemáticas sobre hoja cuadriculada con tinta nativa.
 * Envuelto en `StageViewport` para garantizar la misma altura sin scroll que las diapositivas.
 */
export function HojaPractica({
  testId,
  pregunta,
  preguntaEnHoja = false,
  rotuloHoja = "Ejercicio",
  trabajo,
  lado,
  ladoTrasComprobar,
  consigna,
  checked,
  isCorrect,
  partes: partesTexto,
  solucion,
  control,
}: Props) {
  const built = useMemo(
    () => (solucion ? buildSlideAnim(solucion.scene, solucion.params, solucion.captions) : null),
    [solucion],
  );
  const reducido = useReducedMotion();
  const pasosAnim = built ? Math.max(1, built.captions.length) : 0;
  // Con solución animada, sus pasos sustituyen a la parte «La respuesta» (la animación ya llega al resultado).
  const partes = useMemo(
    () => (built ? partesTexto.filter((p) => !p.destacado) : partesTexto),
    [built, partesTexto],
  );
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
    setPaso(Math.max(0, Math.min(total - 1, n)));
  };

  return (
    <StageViewport
      theme="board"
      className="min-h-0 flex-1"
      stage={
        <div className="min-h-0 flex-1 pb-2">
          <CuadernoShell
            testId={testId}
            hojaTestId="practica-hoja"
            turno={checked ? null : "Tu turno"}
            cabeceraHoja={
              !enAnim && !parte && preguntaEnHoja ? (
                <div>
                  <p className={`${CUADERNO_ROTULO} text-[#1d5bbf]`}>{rotuloHoja}</p>
                  <MathRenderer
                    text={pregunta}
                    emphasis="mark-alternate"
                    className="mt-2 block text-[1.35rem] font-semibold leading-snug text-[#1b2433] [text-wrap:pretty]"
                  />
                </div>
              ) : null
            }
            hoja={
              enAnim && built ? (
                <div
                  className="flex min-h-0 flex-1 flex-col items-center justify-center [&>svg]:max-h-[56vh] [&>svg]:w-full"
                  role="img"
                  aria-label={built.label}
                  data-testid="practica-hoja-solucion"
                  data-beat={beat}
                >
                  {built.render(beat)}
                </div>
              ) : parte ? (
                <div
                  key={i}
                  className="lesson-idea-enter flex min-h-0 flex-1 flex-col justify-center gap-3"
                  data-testid="practica-hoja-porque"
                  data-parte={i}
                  aria-live="polite"
                >
                  <MathRenderer
                    text={parte.rotulo}
                    className={cn(CUADERNO_ROTULO, "block", TINTA_TEXTO[parte.tono])}
                  />
                  {parte.tachado ? (
                    <MathRenderer
                      text={parte.tachado}
                      className="block text-[1.5rem] font-semibold text-[#c53030] line-through decoration-2"
                    />
                  ) : null}
                  {parte.destacado ? (
                    <MathRenderer
                      text={parte.destacado}
                      className="block text-[1.75rem] font-bold text-[#167a3f]"
                    />
                  ) : null}
                  {parte.texto ? (
                    <MathRenderer
                      text={parte.texto}
                      emphasis="mark-alternate"
                      className={cn(
                        "block font-semibold leading-relaxed text-[#1b2433] [text-wrap:pretty]",
                        parte.texto.length > 260 ? "text-[1.2rem]" : "text-[1.4rem]",
                      )}
                    />
                  ) : null}
                </div>
              ) : (
                <div className="flex min-h-0 flex-1 flex-col">{trabajo}</div>
              )
            }
            lado={
              <>
                {preguntaEnHoja ? null : (
                  <MathRenderer
                    text={pregunta}
                    emphasis="mark-alternate"
                    className="block text-[1.28rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                  />
                )}
                {checked ? (
                  <p
                    className={cn(
                      "text-[1.25rem] font-semibold leading-snug",
                      isCorrect ? "text-[#83c167]" : "text-[#ffd866]",
                    )}
                    role="status"
                    data-testid="lesson-practice-feedback"
                  >
                    {isCorrect ? "Correcto." : "No del todo."}{" "}
                    <span className="text-[color:var(--stage-ink,#fff)]">
                      {built
                        ? "Mira en la hoja cómo se hace, paso a paso."
                        : partes.length > 0
                          ? "En la hoja tienes la corrección y el porqué."
                          : "En la hoja tienes la corrección."}
                    </span>
                  </p>
                ) : null}
                {enAnim && built ? (
                  <MathRenderer
                    key={beat}
                    text={built.captions[beat] ?? ""}
                    emphasis="mark-alternate"
                    className="lesson-idea-enter block text-[1.3rem] font-semibold leading-snug text-[color:var(--stage-ink,#fff)] [text-wrap:pretty]"
                  />
                ) : null}
                {checked ? ladoTrasComprobar : null}
                {checked ? null : (
                  <>
                    <p
                      className="text-[1.1rem] font-semibold leading-snug text-[color:var(--stage-muted,#b8c2d0)]"
                      data-testid="practica-consigna"
                    >
                      {consigna}
                    </p>
                    {lado}
                    {control ? (
                      <div className="[&>div]:mt-0 [&>div]:justify-start">
                        <PredictCheckButton
                          disabled={Boolean(control.disabled)}
                          onClick={control.onClick}
                          testId="lesson-practice-check"
                        />
                      </div>
                    ) : null}
                  </>
                )}
              </>
            }
            repro={
              checked && built
                ? {
                    activo: reproduce,
                    onAlternar: () => {
                      if (i >= pasosAnim) {
                        setPaso(1);
                        setAuto(true);
                      } else {
                        setAuto((v) => !v);
                      }
                    },
                    onRepetir: () => {
                      setPaso(1);
                      setAuto(true);
                    },
                  }
                : null
            }
            nav={
              total > 1
                ? {
                    paso: i,
                    total,
                    onIr: ir,
                    testIdPrefix: "practica-hoja",
                  }
                : null
            }
          />
        </div>
      }
    />
  );
}

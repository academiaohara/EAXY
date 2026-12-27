"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { HandMath, HandText, renderHandKatex } from "@/components/lesson/notebook/ejercicios/hand-math";
import { StepNote } from "@/components/lesson/notebook/ejercicios/step-note";
import type { Doubt, DoubtAnchor } from "@/lib/tutor/doubts";
import "./doubt-explanation.css";

/** Tiempo entre un paso y el siguiente mientras se escribe la explicación. */
export const DOUBT_STEP_MS = 1500;

export function anchorLabel(at: DoubtAnchor): string {
  return at === "enunciado" ? "Enunciado" : at === "resultado" ? "Resultado" : `Paso ${at}`;
}

/**
 * Líneas de desarrollo de una cuenta: cada salto de línea del TeX es una línea nueva en la pizarra, una debajo de
 * otra (por ejemplo, la fórmula y, debajo, la misma fórmula ya sustituida).
 */
export function texLines(tex: string): string[] {
  return tex
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Frase a mano que puede llevar fórmulas entre `$…$` (las dudas de las lecciones): el texto con `HandText` y cada
 * fórmula en línea con la letra manuscrita de las cuentas. Sin `$`, es lo mismo que `HandText`.
 */
export function HandRich({ text }: { text: string }) {
  if (!text.includes("$")) return <HandText text={text} />;
  return (
    <>
      {text.split(/(\$[^$]+\$)/g).map((part, index) =>
        part.length > 2 && part.startsWith("$") && part.endsWith("$") ? (
          <span key={index} className="pz-math pz-math-inline">
            <span className="sr-only">{part.slice(1, -1)}</span>
            <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: renderHandKatex(part.slice(1, -1), false) }} />
          </span>
        ) : part ? (
          <HandText key={index} text={part} />
        ) : null,
      )}
    </>
  );
}

/** Cuenta de un paso: una HandMath por línea de desarrollo. */
export function HandMathLines({ tex }: { tex: string }) {
  return (
    <>
      {texLines(tex).map((line, k) => (
        <HandMath key={k} tex={line} />
      ))}
    </>
  );
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
}

/**
 * Cabecera de una duda: el trozo de la resolución al que se refiere (la frase
 * del paso y su cuenta, en pequeño) y, debajo, la pregunta.
 */
export function DoubtHeading({
  at,
  say,
  tex,
  question,
  topic,
  children,
}: {
  at: DoubtAnchor;
  /** Lo que se lee en lugar de «Paso n» (la hoja de la lección, por ejemplo). */
  topic?: string;
  say?: string;
  tex?: string;
  question: string;
  /** Lo que se cita además de la frase y la cuenta (el enunciado, por ejemplo). */
  children?: ReactNode;
}) {
  return (
    <div className="tz-heading">
      <div className="tz-anchor" data-testid="doubt-anchor">
        <p className="tz-topic">
          {topic ?? anchorLabel(at)}
          {say && <span className="tz-anchor-say">; <HandRich text={say} /></span>}
        </p>
        {children}
        {tex && <HandMathLines tex={tex} />}
      </div>
      <p className="tz-question-text" data-testid="doubt-question-text">
        <HandRich text={question} />
      </p>
    </div>
  );
}

/**
 * Explicación de una duda, con el estilo de los ejercicios resueltos (todo a
 * mano con Caveat): negro, qué hacemos; azul, las cuentas; morado, las
 * aclaraciones tras ⓘ o ?; verde, la conclusión. Los pasos se escriben de uno
 * en uno y la pizarra que la contiene baja con ellos.
 */
export function DoubtExplanation({ doubt, instant = false }: { doubt: Doubt; /** Toda la explicación de golpe, sin escribirla paso a paso. */ instant?: boolean }) {
  const { steps, result } = doubt;
  const total = steps.length + 1;
  const [shown, setShown] = useState(() => (instant || prefersReducedMotion() ? total : 1));
  const [startedAt] = useState(shown);
  const latest = useRef<HTMLElement | null>(null);
  const done = shown >= total;

  useEffect(() => {
    if (done) return;
    const timer = window.setTimeout(() => setShown((value) => Math.min(total, value + 1)), DOUBT_STEP_MS);
    return () => window.clearTimeout(timer);
  }, [done, shown, total]);

  useEffect(() => {
    if (shown <= 1 || shown === startedAt) return;
    const frame = requestAnimationFrame(() => latest.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }));
    return () => cancelAnimationFrame(frame);
  }, [shown, startedAt]);

  return (
    <div className="tz-explain" data-instant={instant || undefined}>
      <ol className="pz-steps" aria-label="Explicación paso a paso" data-testid="doubt-steps">
        {steps.slice(0, shown).map((step, index) => {
          const current = index === shown - 1;
          return (
            <li
              key={index}
              ref={current && !done ? (node) => void (latest.current = node) : undefined}
              className="pz-chunk pz-step-chunk"
              data-current={current || undefined}
            >
              <div className="pz-text pz-line">
                <p className="pz-lead">
                  <span className="pz-lead-n">{index + 1}.</span> <span className="pz-lead-say"><HandRich text={step.say} /></span>
                  {step.note && <StepNote note={step.note} />}
                </p>
                {step.tex && <HandMathLines tex={step.tex} />}
              </div>
            </li>
          );
        })}
      </ol>
      {done && (
        <div className="tz-result" data-testid="doubt-result" ref={(node) => void (latest.current = node)}>
          <p className="tz-result-say"><HandRich text={result.say} /></p>
          {result.tex && (
            <div className="pz-answer tz-answer">
              <HandMathLines tex={result.tex} />
            </div>
          )}
        </div>
      )}
      {!done && (
        <button
          type="button"
          className="tz-skip"
          onClick={() => setShown(total)}
          data-notebook-interactive="true"
          data-testid="doubt-show-all"
        >
          Ver toda la explicación
        </button>
      )}
    </div>
  );
}

"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { HandText } from "./hand-math";
import type { ExerciseNote } from "./ExerciseSheet";

/**
 * Aclaración: una ⓘ dibujada a mano al final de la frase del paso (la «?» queda para las dudas del tutor,
 * que abren un menú). Si es `{ q, a }`, el globo muestra la pregunta y su respuesta. Al pasar por encima, enfocarlo o pulsarlo se abre la explicación en morado; al pulsarlo queda fija.
 */
export function StepNote({ note }: { note: ExerciseNote }) {
  const [pinned, setPinned] = useState(false);
  const [hover, setHover] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const tipId = useId();
  const question = typeof note !== "string";
  const open = pinned || hover;

  // El globo va a la derecha de la ⓘ; si ahí no cabe dentro de la pizarra, baja bajo la frase.
  // Se mide sobre el DOM antes de pintar, así el globo nunca llega a verse cortado.
  useLayoutEffect(() => {
    const box = wrap.current;
    if (!open || !box || !tip.current) return;
    box.removeAttribute("data-below");
    const frame = box.closest(".pz-scroll, .pz-board") ?? document.documentElement;
    if (tip.current.getBoundingClientRect().right > frame.getBoundingClientRect().right - 6) box.setAttribute("data-below", "true");
  }, [open]);

  useEffect(() => {
    if (!pinned) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !wrap.current?.contains(event.target as Node)) setPinned(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [pinned]);

  return (
    <span
      ref={wrap}
      className="pz-note"
      data-testid="exercise-step-note"
      data-open={open || undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        type="button"
        className="pz-note-mark"
        aria-label={question ? note.q : "Aclaración"}
        aria-expanded={open}
        aria-controls={tipId}
        onClick={() => setPinned((value) => !value)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        data-notebook-interactive="true"
      >
        <HandMark />
      </button>
      <span ref={tip} id={tipId} role="tooltip" className="pz-note-tip" hidden={!open}>
        {question ? (
          <>
            <span className="pz-note-q"><HandText text={note.q} /></span>
            <span className="pz-note-a"><HandText text={note.a} /></span>
          </>
        ) : (
          <HandText text={note} />
        )}
      </span>
    </span>
  );
}

/**
 * Círculo trazado a mano con una «i» dentro. Todo son trazos (no texto), para que el signo quede
 * centrado en el círculo sea cual sea la fuente.
 */
function HandMark() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden className="pz-note-svg">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M12.4 2.7c5.1.1 9 4.2 8.9 9.4-.1 5.1-4.2 9.1-9.4 9-5.1-.1-9.1-4.3-9-9.4.1-4.6 3.5-8.3 8-8.9 1.4-.2 2.7 0 3.9.5"
          strokeWidth={1.6}
        />
        <path d="M12.1 11c-.1 2-.2 4.1-.1 6.3" strokeWidth={2} />
      </g>
      <circle cx={12.1} cy={7.8} r={1.25} fill="currentColor" />
    </svg>
  );
}

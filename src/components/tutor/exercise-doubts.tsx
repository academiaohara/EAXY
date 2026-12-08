"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, X } from "lucide-react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { HandText } from "@/components/lesson/notebook/ejercicios/hand-math";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { DoubtExplanation, DoubtHeading, anchorLabel } from "@/components/tutor/doubt-explanation";
import { TutorMascot } from "@/components/tutor/tutor-mascot";
import "./doubt-board.css";
import type { Doubt, DoubtAnchor, ExerciseDoubts } from "@/lib/tutor/doubts";

/** Duda abierta en la pizarra del ejercicio; `beat` es el paso del cuaderno en que se abrió. */
export type OpenDoubt = { at: DoubtAnchor; doubt: Doubt; beat: number };

/** Dudas de una parte de la resolución (enunciado, paso o resultado). */
export function doubtsAt(doubts: ExerciseDoubts | null | undefined, at: DoubtAnchor): Doubt[] {
  return doubts?.sections.find((section) => section.at === at)?.doubts ?? [];
}

/**
 * «¿por qué?» al final de la frase de un paso (o tras la fórmula del enunciado
 * o junto al resultado). Se ve al pasar por encima de esa parte y abre, en
 * morado, las preguntas de un alumno sobre ella; cada una se explica en una
 * pizarra por encima del ejercicio.
 */
export function DoubtsMark({
  doubts,
  onPick,
  label = "¿por qué?",
  className,
}: {
  doubts: Doubt[];
  onPick: (doubt: Doubt) => void;
  /** Lo que se lee al pasar por encima de esa parte. */
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLSpanElement>(null);
  const menuId = useId();

  // El desplegable se abre hacia la izquierda; si así lo corta el borde de la pizarra, se abre hacia la derecha.
  useLayoutEffect(() => {
    const el = menu.current;
    if (!open || !el) return;
    delete el.dataset.align;
    const clip = el.closest<HTMLElement>(".pz-scroll, .pz-board");
    const minLeft = clip ? clip.getBoundingClientRect().left : 0;
    if (el.getBoundingClientRect().left < minLeft + 4) el.dataset.align = "start";
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !wrap.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (doubts.length === 0) return null;
  return (
    <span ref={wrap} className={className ? `tz-doubts ${className}` : "tz-doubts"} data-open={open || undefined} data-testid="exercise-doubts">
      <button
        type="button"
        className="tz-doubts-mark"
        aria-label={`Dudas sobre esta parte (${doubts.length})`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        data-notebook-interactive="true"
      >
        {label}
      </button>
      {open && (
        // Spans: el desplegable vive dentro de la frase del paso (un <p>), donde no cabe una lista <ul>.
        <span ref={menu} id={menuId} className="tz-doubts-menu" role="list" aria-label="Dudas de esta parte">
          {doubts.map((doubt) => (
            <span key={doubt.id} role="listitem" className="tz-doubts-item">
              <button
                type="button"
                className="tz-doubt-option"
                onClick={() => {
                  setOpen(false);
                  onPick(doubt);
                }}
                data-notebook-interactive="true"
              >
                <HandText text={doubt.question} />
              </button>
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

/**
 * Índice de dudas del ejercicio, al pulsar a Illi: un panel a la derecha con
 * las preguntas de las partes ya escritas en la pizarra, en secciones
 * encabezadas por el paso. Elegir una abre su pizarra por encima del ejercicio.
 */
export function ExerciseDoubtIndex({
  exercise,
  doubts,
  beat,
  onPick,
  onClose,
}: {
  exercise: ExerciseSpec;
  doubts: ExerciseDoubts;
  /** Paso del cuaderno: solo se ofrecen las dudas de lo que ya está escrito. */
  beat: number;
  onPick: (at: DoubtAnchor, doubt: Doubt) => void;
  onClose: () => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    closeButton.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close.current();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const final = beat >= exercise.steps.length;
  const sections = doubts.sections.filter((section) =>
    section.at === "enunciado" ? true : section.at === "resultado" ? final : section.at <= beat,
  );
  const pending = doubts.sections.length - sections.length;

  return createPortal(
    <div
      className="tz-index-backdrop"
      data-notebook-interactive="true"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside className="tz-index" role="dialog" aria-modal="true" aria-labelledby={titleId} data-testid="exercise-doubt-index">
        <header className="tz-index-head">
          <TutorMascot mood="idle" size={44} label={null} />
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="tz-index-title">
              ¿Qué no te encaja?
            </h2>
            <p className="tz-index-sub">{exercise.title}</p>
          </div>
          <button ref={closeButton} type="button" className="tz-overlay-close" onClick={onClose} aria-label="Cerrar las dudas">
            <X size={18} aria-hidden />
          </button>
        </header>
        <nav className="tz-index-body" aria-label="Dudas por paso">
          {sections.map((section) => {
            const step = typeof section.at === "number" ? exercise.steps[section.at - 1] : undefined;
            return (
              <section key={String(section.at)} className="tz-index-section" data-testid="exercise-doubt-index-section">
                <h3 className="tz-index-anchor">
                  {anchorLabel(section.at)}
                  {step && <span className="tz-index-say">{step.say}</span>}
                </h3>
                <ul>
                  {section.doubts.map((doubt) => (
                    <li key={doubt.id}>
                      <button type="button" className="tz-index-option" onClick={() => onPick(section.at, doubt)}>
                        <HandText text={doubt.question} />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          {pending > 0 && (
            <p className="tz-index-more">Al avanzar en la pizarra aparecerán las dudas de los pasos siguientes.</p>
          )}
        </nav>
      </aside>
    </div>,
    document.body,
  );
}

/**
 * La duda abierta: una pizarra nueva por encima del ejercicio, con el trozo de
 * la resolución del que habla, la pregunta y la explicación. Al cerrarla
 * («Volver al ejercicio», ✕, Escape o pulsando fuera) se vuelve al ejercicio
 * tal como estaba.
 */
export function ExerciseDoubtView({
  exercise,
  open,
  onClose,
  backLabel = "Volver al ejercicio",
  instant = false,
}: {
  exercise: ExerciseSpec;
  open: OpenDoubt;
  onClose: () => void;
  /** Texto del botón de vuelta («Volver a la pregunta» en los test). */
  backLabel?: string;
  /** Sin animaciones: la pizarra aparece con toda la explicación escrita (los test). */
  instant?: boolean;
}) {
  const back = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const step = typeof open.at === "number" ? exercise.steps[open.at - 1] : undefined;
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    back.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close.current();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div
      className="tz-overlay"
      data-instant={instant || undefined}
      data-notebook-interactive="true"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="pz-board tz-board tz-overlay-board"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-testid="exercise-doubt"
      >
        <div className="tz-overlay-bar">
          <button ref={back} type="button" className="tz-back" onClick={onClose} data-testid="exercise-doubt-back">
            <ArrowLeft size={14} aria-hidden className="mr-1 inline align-[-2px]" />
            {backLabel}
          </button>
          <button type="button" className="tz-overlay-close" onClick={onClose} aria-label="Cerrar la duda">
            <X size={18} aria-hidden />
          </button>
        </div>
        <header className="pz-chunk pz-statement tz-question" id={titleId}>
          <div className="tz-question-body">
            <DoubtHeading
              at={open.at}
              say={step?.say}
              tex={step?.tex ?? (open.at === "resultado" ? exercise.answerTex : undefined)}
              question={open.doubt.question}
            >
              {open.at === "enunciado" && typeof exercise.statement === "string" && (
                <div className="tz-anchor-statement">
                  <MathRenderer text={exercise.statement.replace(/\$\$/g, "$")} />
                </div>
              )}
            </DoubtHeading>
          </div>
        </header>
        <div className="pz-body">
          <div className="pz-scroll tz-scroll" tabIndex={0} aria-label="Explicación">
            <DoubtExplanation key={open.doubt.id} doubt={open.doubt} instant={instant} />
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}

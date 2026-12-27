"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, X } from "lucide-react";
import type { NotebookDoubt } from "@/components/lesson/notebook/tutor";
import { DoubtExplanation, DoubtHeading } from "@/components/tutor/doubt-explanation";
import type { Doubt } from "@/lib/tutor/doubts";
import "@/components/lesson/notebook/ejercicios/ejercicios.css";
import "./doubt-board.css";

/**
 * Duda de una hoja de lección en el formato de la pizarra: cada párrafo de apoyo es un paso que se escribe a mano y
 * la primera frase del tutor, la respuesta, queda al final en verde.
 */
export function notebookDoubtToBoard(doubt: NotebookDoubt): Doubt {
  return {
    id: doubt.id,
    question: doubt.label,
    steps: (doubt.detail ?? []).map((say) => ({ say })),
    result: { say: doubt.message },
  };
}

/**
 * La duda de la lección abierta en una pizarra por encima de la hoja, como las de los ejercicios resueltos: arriba la
 * hoja de la que se habla y la pregunta; debajo, la explicación escrita paso a paso. Al cerrarla («Volver a la
 * lección», ✕, Escape o pulsando fuera) se vuelve a la hoja tal como estaba.
 */
export function NotebookDoubtView({
  doubt,
  pageLabel,
  onClose,
}: {
  doubt: NotebookDoubt;
  /** «Hoja 2 · Título de la hoja». */
  pageLabel: string;
  onClose: () => void;
}) {
  const back = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    back.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // Escape cierra solo la pizarra; el panel de Illi sigue abierto debajo.
        event.stopImmediatePropagation();
        close.current();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      previous?.focus({ preventScroll: true });
    };
  }, []);

  const board = notebookDoubtToBoard(doubt);

  return createPortal(
    <div
      className="tz-overlay"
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
        data-testid="notebook-doubt"
      >
        <div className="tz-overlay-bar">
          <button ref={back} type="button" className="tz-back" onClick={onClose} data-testid="notebook-doubt-back">
            <ArrowLeft size={14} aria-hidden className="mr-1 inline align-[-2px]" />
            Volver a la lección
          </button>
          <button type="button" className="tz-overlay-close" onClick={onClose} aria-label="Cerrar la duda">
            <X size={18} aria-hidden />
          </button>
        </div>
        <header className="pz-chunk pz-statement tz-question" id={titleId}>
          <div className="tz-question-body">
            <DoubtHeading at="enunciado" topic={pageLabel} question={board.question} />
          </div>
        </header>
        <div className="pz-body">
          <div className="pz-scroll tz-scroll" tabIndex={0} aria-label="Explicación">
            <DoubtExplanation key={board.id} doubt={board} />
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}

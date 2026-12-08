"use client";

import { HandMath, HandText } from "@/components/lesson/notebook/ejercicios/hand-math";
import { StatementText, StepNote, type ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { DoubtExplanation, DoubtHeading } from "@/components/tutor/doubt-explanation";
import type { Doubt, DoubtAnchor } from "@/lib/tutor/doubts";
import "@/components/lesson/notebook/ejercicios/ejercicios.css";
import "./doubt-board.css";

/**
 * Pizarra de la página del tutor. Sin duda elegida muestra la resolución del
 * ejercicio; con una duda, arriba el trozo de la resolución al que se refiere
 * y debajo la explicación paso a paso.
 */
export function DoubtBoard({
  exercise,
  number,
  selected,
}: {
  exercise: ExerciseSpec;
  /** Número del ejercicio en su cuaderno (desde 1). */
  number: number;
  selected: { at: DoubtAnchor; doubt: Doubt } | null;
}) {
  if (selected === null) {
    return (
      <section className="pz-board tz-board" aria-label="Pizarra del tutor" data-testid="doubt-board">
        <Resolution exercise={exercise} number={number} />
      </section>
    );
  }
  const step = typeof selected.at === "number" ? exercise.steps[selected.at - 1] : undefined;
  return (
    <section className="pz-board tz-board" aria-label="Pizarra del tutor" data-testid="doubt-board">
      <header className="pz-chunk pz-statement tz-question" data-testid="doubt-question">
        <div className="tz-question-body">
          <DoubtHeading
            at={selected.at}
            say={step?.say}
            tex={step?.tex ?? (selected.at === "resultado" ? exercise.answerTex : undefined)}
            question={selected.doubt.question}
          >
            {selected.at === "enunciado" && typeof exercise.statement === "string" && (
              <div className="tz-anchor-statement">
                <StatementText text={exercise.statement} />
              </div>
            )}
          </DoubtHeading>
        </div>
      </header>
      <div className="pz-body">
        <div className="pz-scroll tz-scroll" tabIndex={0} aria-label="Explicación">
          <DoubtExplanation key={selected.doubt.id} doubt={selected.doubt} />
        </div>
      </div>
    </section>
  );
}

/** La resolución entera, como queda al final en la pizarra del ejercicio. */
function Resolution({ exercise, number }: { exercise: ExerciseSpec; number: number }) {
  return (
    <>
      <header className="pz-chunk pz-statement tz-question" data-testid="doubt-resolution-statement">
        <div className="tz-question-body">
          <p className="tz-topic">
            Ejercicio {number} · {exercise.title}
          </p>
          <div className="pz-text pz-statement-body">
            {typeof exercise.statement === "string" ? <StatementText text={exercise.statement} /> : exercise.statement}
          </div>
        </div>
      </header>
      <div className="pz-body">
        <div className="pz-scroll tz-scroll" tabIndex={0} aria-label="Resolución">
          <ol className="pz-steps" aria-label="Resolución" data-testid="doubt-resolution">
            {exercise.steps.map((step, index) => (
              <li key={index} className="pz-chunk pz-step-chunk">
                <div className="pz-text pz-line">
                  <p className="pz-lead">
                    <span className="pz-lead-n">Paso {index + 1}.</span> <span className="pz-lead-say"><HandText text={step.say} /></span>
                    {step.note && <StepNote note={step.note} />}
                  </p>
                  {step.tex && <HandMath tex={step.tex} />}
                </div>
              </li>
            ))}
          </ol>
          <div className="pz-answer" aria-label={exercise.answer}>
            {exercise.answerTex ? <HandMath tex={exercise.answerTex} /> : <HandText text={exercise.answer} />}
          </div>
          <p className="tz-pick">¿Algún paso no te encaja? Elige tu duda en la barra de la izquierda.</p>
        </div>
      </div>
    </>
  );
}

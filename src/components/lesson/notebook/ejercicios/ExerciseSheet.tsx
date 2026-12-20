"use client";

import { cloneElement, createContext, isValidElement, useContext, useEffect, useId, useRef, useState, type ComponentType, type PointerEvent, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronUp } from "lucide-react";
import { HandMath, HandText } from "./hand-math";
import { StepNote } from "./step-note";
import { FigureWindow } from "./figure-window";
import { TableWalkView, type TableWalk } from "./table-walk";
import { ExerciseLayoutBar, useExerciseLayout, type ExerciseLayout } from "./exercise-layout";
import { MathRenderer } from "../../MathRenderer";
import { Notebook, type NotebookPage } from "../notebook";
import { PageHeading } from "../primitives";
import { NotebookInstant, useNotebookInstant } from "../tween";
import { DoubtsMark, ExerciseDoubtIndex, ExerciseDoubtView, doubtsAt, type OpenDoubt } from "@/components/tutor/exercise-doubts";
import type { ExerciseDoubts } from "@/lib/tutor/doubts";
import { doubtsFor } from "@/lib/tutor/dudas";
import "./ejercicios.css";

export { StepNote };

export type ExerciseLevel = "basico" | "medio" | "reto";

/**
 * Aclaración de un paso: un símbolo al final de la frase que, al pasar por
 * encima o pulsarlo, muestra la explicación en morado. Con `q` y `a` es una
 * pregunta (símbolo «?»). Es complementaria: lo imprescindible
 * para seguir la resolución va en `say`.
 */
export type ExerciseNote = string | { q: string; a: string };

/**
 * Un paso de la resolución, de arriba abajo: qué se va a hacer (`say`, frase
 * breve en negro), la operación (`tex`, a mano en azul, protagonista del paso)
 * y, si hace falta, una aclaración en morado tras un símbolo (`note`). Si ayuda, el dibujo.
 */
export type ExerciseStep = {
  tex?: string;
  /** Qué se hace en este paso: una frase breve y clara. */
  say: string;
  /** Aclaración o curiosidad complementaria, tras un símbolo al final de la frase. */
  note?: ExerciseNote;
  /** Dibuja aquí la figura del ejercicio, animándola desde el estado del paso `from`. */
  fig?: { from: number };
  /** Apartado del enunciado que empieza en este paso («a) Tensión de alimentación»): se rotula encima. */
  part?: string;
  /**
   * Tablas que se rellenan casilla a casilla dentro del paso, con el cálculo de cada casilla al lado y un controlador
   * propio (`table-walk.tsx`). Para los problemas de tablas: MRP, MPS, capacidad…
   */
  walk?: TableWalk;
};

export type ExerciseSpec = {
  title: string;
  level: ExerciseLevel;
  /**
   * Lección del tema que practica (su número dentro del tema, desde 1). En la página del tema agrupa los ejercicios
   * por lección; si mezcla varias, se omite y el ejercicio va a «Repaso del tema».
   */
  lesson?: number;
  /**
   * Enunciado. Como texto, las fórmulas van en TeX: `$…$` dentro de la frase y
   * `$$…$$` para la ecuación o expresión que se pide trabajar, que se destaca en
   * su propia línea (ver `StatementText`).
   */
  statement: ReactNode;
  /** Dibuja junto al enunciado la figura con los datos (paso 0: nada de la solución). */
  datos?: boolean;
  /** De dónde sale el problema (por ejemplo «Problemas de clase; A.1»), si es de unos apuntes. */
  source?: string;
  /** Tipo de problema (los que se resuelven con el mismo esquema); agrupa la lista de ejercicios en secciones. */
  kind?: string;
  steps: ExerciseStep[];
  /** Resultado final, recuadrado en rojo con el último paso. */
  answer: string;
  /** El mismo resultado en TeX, cuando lleva potencias, raíces o fracciones (se dibuja a mano). */
  answerTex?: string;
};

export type ExerciseFigure = ComponentType<{ beat: number }>;

/** Pasos de la hoja: el 0 es solo el enunciado y cada paso de la solución suma uno. */
export const exerciseBeats = (spec: ExerciseSpec) => spec.steps.length + 1;

/**
 * Ejercicio resuelto como un vídeo de pizarra: todo en una sola superficie,
 * escrito a lo ancho y de arriba abajo. En el paso 0 solo está el enunciado;
 * cada paso escribe una línea más (cuenta, comentario y, a veces, dibujo). Al
 * final queda la resolución entera y se recorre con la barra de la pizarra.
 */
export function ExerciseSheet({
  number,
  spec,
  beat,
  Figure,
  doubts = null,
  indexOpen = false,
  onIndexClose,
}: {
  number: number;
  spec: ExerciseSpec;
  beat: number;
  Figure?: ExerciseFigure | null;
  /** Dudas de alumno del tutor (`src/lib/tutor/dudas`): «¿por qué?» en cada parte y su explicación en una pizarra encima. */
  doubts?: ExerciseDoubts | null;
  /** Índice de dudas abierto (se abre pulsando a Illi). */
  indexOpen?: boolean;
  onIndexClose?: () => void;
}) {
  const final = beat === spec.steps.length;
  const instant = useNotebookInstant();
  const layout = useExerciseLayout();
  // Solo se anima el paso que acaba de entrar al avanzar. Los anteriores quedan asentados: si aún se estaban
  // escribiendo (el alumno pasa rápido), saltan a su estado final en vez de seguir a la vez que el nuevo. Al
  // retroceder no se repite la animación del paso que vuelve a ser el último.
  const [lastBeat, setLastBeat] = useState(beat);
  const [writing, setWriting] = useState(beat - 1);
  if (beat !== lastBeat) {
    setLastBeat(beat);
    setWriting(beat > lastBeat ? beat - 1 : -1);
  }
  const [opened, setOpened] = useState<OpenDoubt | null>(null);
  // La duda se cierra sola al avanzar o retroceder en el cuaderno.
  const doubt = opened && opened.beat === beat ? opened : null;
  const mark = (at: OpenDoubt["at"], label?: string) => (
    <DoubtsMark doubts={doubtsAt(doubts, at)} label={label} onPick={(picked) => setOpened({ at, doubt: picked, beat })} />
  );
  return (
    <>
      <div className="pz-head">
        <PageHeading eyebrow={spec.source ? `Ejercicio ${number}; ${spec.source}` : `Ejercicio ${number}`}>{spec.title}</PageHeading>
        <ExerciseLayoutBar />
      </div>
      <Board
        follow={beat}
        final={final}
        layout={layout}
        statement={
          <StatementBar
            statement={spec.statement}
            hasDatosFigure={Boolean(spec.datos && Figure)}
            Figure={Figure}
            canCollapse={beat > 0 && layout === "arriba"}
            aside={mark("enunciado", "¿qué nos piden?")}
          />
        }
      >
        {doubt && <ExerciseDoubtView exercise={spec} open={doubt} onClose={() => setOpened(null)} />}
        {indexOpen && doubts && !doubt && (
          <ExerciseDoubtIndex
            exercise={spec}
            doubts={doubts}
            beat={beat}
            onClose={() => onIndexClose?.()}
            onPick={(at, picked) => {
              onIndexClose?.();
              setOpened({ at, doubt: picked, beat });
            }}
          />
        )}
        {beat === 0 && (
          <p className="pz-hint">Hazlo primero en tu libreta. Cuando quieras, pulsa → y lo resolvemos en la pizarra.</p>
        )}
        {beat > 0 && (
          <ol className="pz-steps" aria-label="Resolución" data-testid="exercise-steps">
            {spec.steps.slice(0, beat).map((step, index) => (
              <li
                key={index}
                className="pz-chunk pz-step-chunk"
                data-current={index === beat - 1 || undefined}
                data-settled={index !== writing || undefined}
              >
                <NotebookInstant value={instant || index !== writing}>
                  {/* La figura flota a la derecha: lo que viene después (más pasos, la solución) sube a su lado. */}
                  {step.fig && Figure && (
                    <div className="pz-fig">
                      <FigureWindow title={`Dibujo; paso ${index + 1}`}>
                        <Drawn Figure={Figure} from={step.fig.from} to={index + 1} />
                      </FigureWindow>
                    </div>
                  )}
                  <div className="pz-text pz-line">
                    {step.part && (
                      <p className="pz-part" data-testid="exercise-part">
                        <HandText text={step.part} />
                      </p>
                    )}
                    <p className="pz-lead">
                      <span className="pz-lead-n">Paso {index + 1}.</span> <span className="pz-lead-say"><HandText text={step.say} /></span>
                      {step.note && <StepNote note={step.note} />}
                      {mark(index + 1)}
                    </p>
                    {step.tex && <HandMath tex={step.tex} />}
                  </div>
                  {step.walk && <TableWalkView walk={step.walk} />}
                </NotebookInstant>
              </li>
            ))}
          </ol>
        )}
        {final && (
          <div className="pz-answer-row">
            <div className="pz-answer" data-testid="exercise-answer" aria-label={spec.answer}>
              {spec.answerTex ? <HandMath tex={spec.answerTex} /> : <HandText text={spec.answer} />}
            </div>
            {mark("resultado")}
          </div>
        )}
      </Board>
    </>
  );
}

/** Enunciado fijo arriba de la pizarra; si es largo o lleva figura, se contrae al empezar a resolver y se puede volver a abrir. */
function StatementBar({
  statement,
  hasDatosFigure,
  Figure,
  canCollapse,
  aside,
}: {
  statement: ReactNode;
  hasDatosFigure: boolean;
  Figure?: ExerciseFigure | null;
  canCollapse: boolean;
  /** Lo que va al final del enunciado, tras su fórmula (la «?» de las dudas del tutor). */
  aside?: ReactNode;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(true);
  const [wasCollapsible, setWasCollapsible] = useState(canCollapse);
  if (canCollapse !== wasCollapsible) {
    setWasCollapsible(canCollapse);
    if (canCollapse) setCollapsed(true);
  }
  const [bodyScrollHeight, setBodyScrollHeight] = useState(0);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => setBodyScrollHeight(el.scrollHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isTall = hasDatosFigure || bodyScrollHeight > 96;
  const effectiveCollapsed = canCollapse && isTall && collapsed;

  return (
    <div
      className="pz-chunk pz-statement"
      data-testid="exercise-statement"
      data-collapsed={effectiveCollapsed || undefined}
    >
      <div ref={bodyRef} className="pz-text pz-statement-body">
        {typeof statement === "string" ? (
          <StatementText text={statement} after={aside} />
        ) : (
          <StatementNode statement={statement} after={aside} />
        )}
      </div>
      {hasDatosFigure && Figure && !effectiveCollapsed && (
        <div className="pz-fig">
          <FigureWindow title="Datos">
            <Figure beat={0} />
          </FigureWindow>
        </div>
      )}
      {canCollapse && isTall && (
        <button
          type="button"
          className="pz-statement-toggle"
          aria-expanded={!effectiveCollapsed}
          aria-label={effectiveCollapsed ? "Ver el enunciado entero" : "Contraer el enunciado"}
          title={effectiveCollapsed ? "Ver enunciado" : "Contraer"}
          onClick={() => setCollapsed((value) => !value)}
          data-notebook-interactive="true"
          data-testid="exercise-statement-toggle"
        >
          {effectiveCollapsed ? <ChevronDown size={15} aria-hidden /> : <ChevronUp size={15} aria-hidden />}
        </button>
      )}
    </div>
  );
}

/**
 * Enunciado escrito en texto: la prosa con sus fórmulas en línea (`$…$`) y, en
 * renglón aparte, las expresiones destacadas (`$$…$$`), como en un libro.
 */
export function StatementText({ text, after }: { text: string; after?: ReactNode }) {
  const parts = text
    .split(/(\$\$[\s\S]+?\$\$)/g)
    .map((part) => part.trim())
    .filter(Boolean);
  const last = parts.length - 1;
  return (
    <>
      {parts.map((part, index) => {
        // `after` se pega al final del enunciado: tras su última fórmula o al final de su última frase.
        const tail = index === last && after ? after : null;
        if (part.startsWith("$$") && part.endsWith("$$")) {
          const eq = <MathRenderer key={index} text={part.slice(2, -2)} display className="pz-statement-eq" />;
          return tail ? (
            <div key={index} className="pz-statement-tail">
              {eq}
              {tail}
            </div>
          ) : (
            eq
          );
        }
        return (
          <p key={index}>
            <MathRenderer text={part} />
            {tail}
          </p>
        );
      })}
    </>
  );
}

/**
 * Enunciado dado como JSX: si es un párrafo, `after` va dentro, al final de su frase; si no, detrás.
 */
function StatementNode({ statement, after }: { statement: ReactNode; after?: ReactNode }) {
  if (after && isValidElement<{ children?: ReactNode }>(statement) && statement.type === "p") {
    return cloneElement(statement, undefined, statement.props.children, after);
  }
  return (
    <>
      {statement}
      {after}
    </>
  );
}

/** La figura aparece como estaba en el paso `from` y se anima hasta el paso `to`. */
function Drawn({ Figure, from, to }: { Figure: ExerciseFigure; from: number; to: number }) {
  const instant = useNotebookInstant();
  const [beat, setBeat] = useState(instant ? to : from);
  useEffect(() => {
    if (instant) return;
    const frame = requestAnimationFrame(() => setBeat(to));
    return () => cancelAnimationFrame(frame);
  }, [to, instant]);
  return <Figure beat={instant ? to : beat} />;
}

/**
 * Superficie de la pizarra. Mientras se resuelve, sigue a lo último que se
 * escribe; al final aparece su barra propia para recorrer la resolución.
 */
function Board({
  follow,
  final,
  layout,
  statement,
  children,
}: {
  follow: number;
  final: boolean;
  layout: ExerciseLayout;
  statement: ReactNode;
  children: ReactNode;
}) {
  const instant = useNotebookInstant();
  const scroller = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const boardId = useId();
  const [m, setM] = useState({ top: 0, height: 1, client: 1 });
  const drag = useRef<{ y: number; top: number; id: number } | null>(null);

  const read = (el: HTMLDivElement) => ({ top: el.scrollTop, height: el.scrollHeight, client: el.clientHeight });
  const measure = () => {
    const el = scroller.current;
    if (el) setM(read(el));
  };

  useEffect(() => {
    const el = scroller.current;
    if (!el || follow === 0) return;
    // Espera a que se pinte la línea nueva y baja hasta ella.
    const frame = requestAnimationFrame(() =>
      el.scrollTo?.({ top: el.scrollHeight, behavior: instant ? "instant" : "smooth" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [follow, instant]);

  useEffect(() => {
    const el = scroller.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => setM(read(el)));
    observer.observe(el);
    if (content.current) observer.observe(content.current);
    return () => observer.disconnect();
  }, []);

  const overflow = m.height - m.client > 8;
  const span = Math.max(1, m.height - m.client);
  const fraction = Math.min(1, Math.max(0, m.top / span));
  // Tamaño y posición del tirador en proporción al carril (CSS), sin medirlo.
  const size = `max(32px, ${((100 * m.client) / Math.max(1, m.height)).toFixed(2)}%)`;

  const onThumbDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drag.current = { y: event.clientY, top: m.top, id: event.pointerId };
  };
  const onThumbMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    const el = scroller.current;
    const track = rail.current;
    const thumb = event.currentTarget;
    if (!start || !el || !track || start.id !== event.pointerId) return;
    const room = Math.max(1, track.clientHeight - thumb.offsetHeight);
    el.scrollTop = start.top + ((event.clientY - start.y) * span) / room;
  };
  const onRailDown = (event: PointerEvent<HTMLDivElement>) => {
    const el = scroller.current;
    if (!el || event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    el.scrollTo({ top: ((event.clientY - box.top) / Math.max(1, box.height)) * m.height - m.client / 2, behavior: "smooth" });
  };

  return (
    <div className="pz-board" data-layout={layout} data-final={final || undefined} data-at-top={m.top < 4 || undefined}>
      {statement}
      <div className="pz-body">
        <div
          ref={scroller}
          id={boardId}
          className="pz-scroll"
          onScroll={measure}
          tabIndex={final ? 0 : -1}
          aria-label="Pizarra"
        >
          <div ref={content}>{children}</div>
        </div>
        {final && overflow && (
          <div className="pz-rail-wrap" data-notebook-interactive="true">
            <button
              className="pz-rail-btn"
              aria-label="Ir al principio de la resolución"
              onClick={() => scroller.current?.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp size={10} aria-hidden />
            </button>
            <div ref={rail} className="pz-rail" onPointerDown={onRailDown}>
              <div
                className="pz-thumb"
                role="scrollbar"
                aria-controls={boardId}
                aria-orientation="vertical"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(fraction * 100)}
                aria-label="Recorrer la resolución"
                style={{ height: size, top: `calc((100% - ${size}) * ${fraction.toFixed(4)})` }}
                onPointerDown={onThumbDown}
                onPointerMove={onThumbMove}
                onPointerUp={() => (drag.current = null)}
                onPointerCancel={() => (drag.current = null)}
              />
            </div>
            <button
              className="pz-rail-btn"
              aria-label="Ir al final de la resolución"
              onClick={() => scroller.current?.scrollTo({ top: span, behavior: "smooth" })}
            >
              <ArrowDown size={10} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Índice (desde 0) del único ejercicio que se abre, cuando se entra a un ejercicio suelto desde la página del tema.
 * Sin valor, el cuaderno lleva todos los ejercicios seguidos.
 */
export const ExerciseFocus = createContext<number | null>(null);

/** Cuaderno de ejercicios de un tema: una hoja de pizarra por ejercicio (o solo una, con `ExerciseFocus`). */
export function ExerciseNotebook({
  id,
  title,
  level,
  exercises,
  figures,
}: {
  id: string;
  title: string;
  level: string;
  exercises: ExerciseSpec[];
  /** Dibujo de cada ejercicio (null si el ejercicio va sin dibujo). */
  figures: (ExerciseFigure | null)[];
}) {
  const focus = useContext(ExerciseFocus);
  const only = focus !== null && exercises[focus] ? focus : null;
  const shown = only === null ? exercises : [exercises[only]!];
  const first = only ?? 0;
  // Illi solo está en los ejercicios con dudas: al pulsarlo abre el índice de dudas, y habla al llegar a la solución.
  const [indexPage, setIndexPage] = useState<number | null>(null);
  const pages: NotebookPage[] = shown.map((spec, page) => ({
    title: spec.title,
    beats: exerciseBeats(spec),
    beatMs: 3600,
    tutor: doubtsFor(id, first + page)
      ? {
          finalSay: ["¿Algún paso no te encaja? Pasa el ratón por encima y pulsa «¿por qué?», o pregúntame a mí."],
          onOpen: () => setIndexPage(page),
          openLabel: "Dudas de este ejercicio",
        }
      : { off: true },
  }));
  return (
    <Notebook
      lessonId={only === null ? id : `${id}:${only + 1}`}
      // Suelto: el nombre del tema ya está en el enlace de vuelta; arriba, en qué ejercicio estás.
      title={only === null ? `Ejercicios; ${title}` : `Ejercicio ${only + 1} de ${exercises.length}`}
      level={level}
      pages={pages}
      onReset={() => {}}
    >
      {(page, beat) => (
        <ExerciseSheet
          key={first + page}
          number={first + page + 1}
          spec={exercises[first + page]!}
          beat={beat}
          Figure={figures[first + page] ?? null}
          doubts={doubtsFor(id, first + page)}
          indexOpen={indexPage === page}
          onIndexClose={() => setIndexPage(null)}
        />
      )}
    </Notebook>
  );
}

/** Parte de un dibujo SVG que aparece (con fundido) a partir del paso `at`. */
export function Show({ at, beat, children }: { at: number; beat: number; children: ReactNode }) {
  return (
    <g className="nb-reveal" data-on={beat >= at || undefined} aria-hidden={beat >= at ? undefined : true}>
      {children}
    </g>
  );
}

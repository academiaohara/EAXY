"use client";

import { Check, LayoutGrid, RotateCcw, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import {
  Notebook,
  type NotebookPage,
} from "@/components/lesson/notebook/notebook";
import { PageHeading } from "@/components/lesson/notebook/primitives";
import {
  notebookKey,
  useNotebookState,
} from "@/components/lesson/notebook/state";
import { StatementText } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { HandText } from "@/components/lesson/notebook/ejercicios/hand-math";
import "@/components/lesson/notebook/ejercicios/ejercicios.css";
import { HandMathLines } from "@/components/tutor/doubt-explanation";
import {
  DoubtsMark,
  ExerciseDoubtView,
  type OpenDoubt,
} from "@/components/tutor/exercise-doubts";
import {
  EMPTY_ROUND,
  readLegacyQuizRound,
  readQuizRound,
  readStoredQuizRound,
  type QuizRound,
} from "./quiz-storage";
import { TestFigure } from "./test-figures";
import "@/components/tutor/doubt-explanation.css";
import {
  TEST_SCORING,
  testScore,
  type TestStep,
} from "@/content/university/tests/types";
import type { DoubtAnchor, DoubtSection } from "@/lib/tutor/doubts";
import "./test-quiz.css";

/** Pregunta lista para pintar: enunciado y opciones (con fórmulas entre `$…$`), la correcta y su explicación. */
export type QuizItem = {
  id: string;
  q: string;
  options: string[];
  answer: number;
  steps: TestStep[];
  /** «¿por qué?» de cada paso (o del enunciado), que se explican en otra pizarra. */
  doubts?: DoubtSection[];
  /** «¿por qué no?» de cada opción, en su orden original (null en la correcta). */
  optionWhy?: (string | null)[];
  /** «Tema 3. Motores I», solo en el simulacro. */
  topicLabel?: string;
};

const LETTERS = ["a", "b", "c", "d"];
const noSubscribe = () => () => {};
const es2 = (n: number) =>
  n
    .toFixed(2)
    .replace(".", ",")
    .replace(/,00$/, "")
    .replace(/(,\d)0$/, "$1");
const plural = (n: number, one: string, many: string) =>
  `${n} ${n === 1 ? one : many}`;

function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Deja la libreta abierta en una hoja antes de montarla (la libreta guarda la hoja en el navegador). */
function openAt(lessonId: string, page: number) {
  try {
    window.localStorage.setItem(
      notebookKey(`reading:${lessonId}`),
      JSON.stringify({ page, visited: [page] }),
    );
  } catch {
    /* Sin almacenamiento: empieza por la primera. */
  }
}

/** Reiniciar a la vista, con un segundo toque para confirmar: borra las respuestas. */
function RestartButton({
  label,
  onRestart,
}: {
  label: string;
  onRestart: () => void;
}) {
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <button
      type="button"
      className="qz-restart"
      data-armed={armed || undefined}
      onClick={() => {
        if (timer.current) clearTimeout(timer.current);
        if (armed) {
          setArmed(false);
          onRestart();
          return;
        }
        setArmed(true);
        timer.current = setTimeout(() => setArmed(false), 3500);
      }}
    >
      <RotateCcw size={15} aria-hidden />
      {armed ? "Se borran las respuestas: pulsa otra vez" : label}
    </button>
  );
}

/** Franja sobre la pizarra: progreso, aciertos/fallos, salto al resumen y reiniciar. */
function QuizBar({
  done,
  total,
  counts,
  summary,
  restartLabel,
  onRestart,
}: {
  done: number;
  total: number;
  counts?: { right: number; wrong: number };
  summary?: { label: string; onClick: () => void };
  restartLabel: string;
  onRestart: () => void;
}) {
  return (
    <div className="qz-bar">
      <div className="qz-bar-status">
        <span className="qz-progress">{`Contestadas ${done} de ${total}`}</span>
        {counts && counts.right + counts.wrong > 0 && (
          <span className="qz-tally-group" aria-label="Recuento actual">
            <span className="qz-tally" data-state="right">
              <Check size={13} strokeWidth={2.75} aria-hidden />
              {`${counts.right} bien`}
            </span>
            <span className="qz-tally" data-state="wrong">
              <X size={13} strokeWidth={2.75} aria-hidden />
              {plural(counts.wrong, "fallada", "falladas")}
            </span>
          </span>
        )}
      </div>
      <div className="qz-bar-actions">
        {summary && (
          <button
            type="button"
            className="qz-summary-btn"
            data-testid="quiz-go-summary"
            onClick={summary.onClick}
          >
            <LayoutGrid size={15} aria-hidden />
            {summary.label}
          </button>
        )}
        <RestartButton label={restartLabel} onRestart={onRestart} />
      </div>
    </div>
  );
}

const doubtsOf = (sections: DoubtSection[] | undefined, at: DoubtAnchor) =>
  sections?.find((s) => s.at === at)?.doubts ?? [];

/**
 * La explicación, paso a paso y a mano, como la resolución de un problema. Al pasar por encima de un paso aparece su
 * «¿por qué?», con las dudas de un alumno sobre él.
 */
function Explanation({
  steps,
  doubts,
  onDoubt,
}: {
  steps: TestStep[];
  doubts?: DoubtSection[];
  onDoubt: (open: OpenDoubt) => void;
}) {
  return (
    <ol
      className="pz-steps qz-steps"
      aria-label="Explicación"
      data-testid="quiz-explanation"
    >
      {steps.map((step, index) => (
        <li key={index} className="pz-chunk pz-step-chunk">
          <div className="pz-text pz-line">
            <p className="pz-lead">
              <span className="pz-lead-n">Paso {index + 1}.</span>{" "}
              <span className="pz-lead-say">
                <HandText text={step.say} />
              </span>
              <DoubtsMark
                doubts={doubtsOf(doubts, index + 1)}
                onPick={(doubt) =>
                  onDoubt({ at: index + 1, doubt, beat: steps.length })
                }
              />
            </p>
            {step.tex && <HandMathLines tex={step.tex} />}
            {step.figure && <TestFigure id={step.figure} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Hoja de pizarra de una pregunta: enunciado arriba, opciones y, al corregir, la explicación por pasos. */
function QuestionSheet({
  eyebrow,
  number,
  item,
  options,
  answer,
  why,
  chosen,
  reveal,
  onPick,
  hint,
  bar,
}: {
  eyebrow: string;
  number: number;
  item: QuizItem;
  /** Opciones en el orden en que se enseñan y su correcta (el simulacro las baraja). */
  options: string[];
  answer: number;
  /** Por qué no vale cada opción, en el mismo orden que `options`. */
  why?: (string | null)[];
  chosen: number | null;
  reveal: boolean;
  onPick: (k: number) => void;
  hint: string;
  bar: ReactNode;
}) {
  const [doubt, setDoubt] = useState<OpenDoubt | null>(null);
  const [whyOpen, setWhyOpen] = useState<number | null>(null);
  return (
    <>
      <PageHeading eyebrow={eyebrow}>{`Pregunta ${number}`}</PageHeading>
      {bar}
      <div className="pz-board qz-board" data-testid="quiz-question">
        <div className="pz-scroll">
          <div className="pz-chunk pz-statement qz-statement">
            <StatementText text={item.q} />
          </div>
          <ol
            className="qz-options"
            data-why={(reveal && why?.some(Boolean)) || undefined}
          >
            {options.map((option, k) => {
              const picked = chosen === k;
              const state =
                reveal && k === answer
                  ? "right"
                  : reveal && picked
                    ? "wrong"
                    : picked
                      ? "picked"
                      : undefined;
              const whyNot = reveal && k !== answer ? why?.[k] : null;
              const whyShown = whyNot && whyOpen === k;
              return (
                <li key={k} className="qz-option-row">
                  <button
                    type="button"
                    className="qz-option"
                    data-state={state}
                    aria-pressed={picked}
                    disabled={reveal}
                    onClick={() => onPick(k)}
                  >
                    <span className="qz-letter">{`${LETTERS[k]})`}</span>
                    <span className="qz-text">
                      <MathRenderer text={option} />
                    </span>
                  </button>
                  {whyNot && (
                    <button
                      type="button"
                      className="qz-why"
                      aria-expanded={Boolean(whyShown)}
                      aria-label={`Por qué no es la ${LETTERS[k]})`}
                      onClick={() => setWhyOpen(whyShown ? null : k)}
                      data-notebook-interactive="true"
                      data-testid="quiz-why"
                    >
                      ¿por qué no?
                    </button>
                  )}
                  {whyShown && (
                    <p className="qz-whynot-text" data-testid="quiz-why-text">
                      <HandText text={whyNot} />
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          {reveal ? (
            <Explanation
              steps={item.steps}
              doubts={item.doubts}
              onDoubt={setDoubt}
            />
          ) : (
            <p className="pz-hint">{hint}</p>
          )}
        </div>
      </div>
      {doubt && (
        <ExerciseDoubtView
          exercise={{
            title: `Pregunta ${number}`,
            level: "medio",
            statement: item.q,
            steps: item.steps,
            answer: "",
          }}
          open={doubt}
          backLabel="Volver a la pregunta"
          instant
          onClose={() => setDoubt(null)}
        />
      )}
    </>
  );
}

/** Abre la libreta en otra hoja sin recargar: la libreta lee su hoja del navegador y escucha sus cambios. */
function jumpTo(lessonId: string, page: number) {
  try {
    const key = notebookKey(`reading:${lessonId}`);
    const saved = JSON.parse(window.localStorage.getItem(key) ?? "{}") as {
      visited?: unknown;
      seen?: unknown;
    };
    const visited = Array.isArray(saved.visited)
      ? saved.visited.filter((n): n is number => Number.isInteger(n))
      : [];
    const seen = Array.isArray(saved.seen)
      ? saved.seen.filter((n): n is number => Number.isInteger(n))
      : [];
    window.localStorage.setItem(
      key,
      JSON.stringify({
        page,
        visited: visited.includes(page) ? visited : [...visited, page],
        seen,
      }),
    );
    window.dispatchEvent(new StorageEvent("storage", { key }));
  } catch {
    /* Sin almacenamiento: se sigue con las flechas. */
  }
}

/** Cómo quedó cada pregunta en la hoja final. */
type CellState = "right" | "wrong" | "blank" | "answered";
const CELL_LABEL: Record<CellState, string> = {
  right: "bien",
  wrong: "fallada",
  blank: "sin contestar",
  answered: "contestada",
};
const RING_ORDER: CellState[] = ["right", "wrong", "answered"];

/** Anillo dibujado: un arco por estado (bien, mal, contestada) sobre el círculo punteado de las que faltan. */
function ScoreRing({
  cells,
  children,
}: {
  cells: CellState[];
  children: ReactNode;
}) {
  const r = 54;
  const length = 2 * Math.PI * r;
  const total = Math.max(1, cells.length);
  const arcs = RING_ORDER.map((state) => ({
    state,
    arc: (cells.filter((c) => c === state).length / total) * length,
  }));
  const segments = arcs
    .map((a, k) => ({
      ...a,
      start: arcs.slice(0, k).reduce((sum, b) => sum + b.arc, 0),
    }))
    .filter((a) => a.arc > 0);
  return (
    <div className="qz-ring">
      <svg viewBox="0 0 140 140" aria-hidden>
        <circle className="qz-ring-track" cx="70" cy="70" r={r} />
        {segments.map(({ state, arc, start }) => (
          <circle
            key={state}
            className="qz-ring-seg"
            data-state={state}
            cx="70"
            cy="70"
            r={r}
            strokeDasharray={`${arc} ${length}`}
            strokeDashoffset={-start}
          />
        ))}
      </svg>
      <div className="qz-ring-label">{children}</div>
    </div>
  );
}

/**
 * Resumen de la hoja final: el anillo con la cifra grande, la cuenta de cada estado y el mapa de preguntas, donde
 * cada casilla lleva a su pregunta.
 */
function ResultSummary({
  lessonId,
  cells,
  big,
  small,
  legend,
  children,
}: {
  lessonId: string;
  cells: CellState[];
  big: string;
  small: string;
  legend: { state: CellState; text: string }[];
  /** Lo que va debajo del mapa: el mensaje y los botones. */
  children?: ReactNode;
}) {
  return (
    <div className="qz-result">
      <div className="qz-result-side">
        <ScoreRing cells={cells}>
          <span className="qz-ring-big">{big}</span>{" "}
          <span className="qz-ring-small">{small}</span>
        </ScoreRing>
        <ul className="qz-legend">
          {legend.map(({ state, text }) => (
            <li key={state}>
              <span className="qz-swatch" data-state={state} aria-hidden />
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div className="qz-result-main">
        <p className="qz-map-title">Pulsa una pregunta para volver a ella</p>
        <ol className="qz-map" data-testid="quiz-map">
          {cells.map((state, k) => (
            <li key={k}>
              <button
                type="button"
                className="qz-cell"
                data-state={state}
                aria-label={`Pregunta ${k + 1}: ${CELL_LABEL[state]}`}
                title={`Pregunta ${k + 1}: ${CELL_LABEL[state]}`}
                onClick={() => jumpTo(lessonId, k)}
                data-notebook-interactive="true"
              >
                {k + 1}
              </button>
            </li>
          ))}
        </ol>
        {children}
      </div>
    </div>
  );
}

/** Hoja final: el resultado escrito en la pizarra y qué hacer después. */
function ResultSheet({
  heading,
  testId,
  bar,
  children,
}: {
  heading: string;
  testId: string;
  bar: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeading eyebrow="Resultado">{heading}</PageHeading>
      {bar}
      <div className="pz-board qz-board" data-testid={testId}>
        <div className="pz-scroll">{children}</div>
      </div>
    </>
  );
}

/**
 * Test de un tema en libreta de pizarra: una hoja por pregunta, corrección al momento y una hoja final con el
 * resultado. `start` (desde 0, o `items.length` para ir al resumen) abre la libreta en esa hoja.
 */
export function TopicQuiz({
  id,
  title,
  items,
  start,
}: {
  /** Clave del test en el navegador (respuestas y hoja abierta). */
  id: string;
  title: string;
  items: QuizItem[];
  start?: number;
}) {
  useState(() => {
    if (typeof window === "undefined" || start === undefined) return null;
    if (start < 0 || start > items.length) return null;
    const validIds = new Set(items.map((it) => it.id));
    const stored = readStoredQuizRound(id, validIds);
    // Si se pide abrir una pregunta concreta que no estaba en la vuelta de falladas, se vuelve al test completo
    // conservando las respuestas anteriores.
    if (
      stored.only &&
      start < items.length &&
      !stored.only.includes(items[start]!.id)
    ) {
      const restored: QuizRound = {
        round: stored.round,
        only: null,
        answers: stored.allAnswers ?? stored.answers,
        allAnswers: stored.allAnswers ?? stored.answers,
      };
      try {
        window.localStorage.setItem(
          notebookKey(`quiz:${id}`),
          JSON.stringify(restored),
        );
      } catch {
        /* Sin almacenamiento. */
      }
      openAt(`${id}:${stored.round}`, start);
      return null;
    }
    const targetPage = stored.only
      ? start === items.length
        ? stored.only.length
        : stored.only.indexOf(items[start]!.id)
      : start;
    if (targetPage >= 0) openAt(`${id}:${stored.round}`, targetPage);
    return null;
  });

  // La vuelta, las preguntas que entran en ella y sus respuestas se guardan juntas: al reiniciar o repetir las
  // falladas se empieza con las respuestas vacías, sin recoger las de una vuelta antigua con el mismo número.
  const [state, setState] = useNotebookState<QuizRound>(
    `quiz:${id}`,
    EMPTY_ROUND,
    (raw) => readQuizRound(raw, new Set(items.map((it) => it.id))),
  );
  useEffect(() => {
    // Una sola vez: si el test se guardó con el formato anterior, se recogen sus respuestas.
    if (window.localStorage.getItem(notebookKey(`quiz:${id}`)) !== null) return;
    const old = readLegacyQuizRound(id);
    if (old) setState(readQuizRound(old, new Set(items.map((it) => it.id))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  const round = { n: state.round, only: state.only };
  useEffect(() => {
    // La hoja de la dirección solo sirve para abrir: al recargar se sigue donde se estaba.
    if (start !== undefined)
      window.history.replaceState(null, "", window.location.pathname);
  }, [start]);

  const list = round.only
    ? items.filter((it) => round.only!.includes(it.id))
    : items;
  const answers = state.answers;
  const answered = list.filter((it) => answers[it.id] !== undefined);
  const right = answered.filter((it) => answers[it.id] === it.answer).length;
  const wrong = answered.length - right;
  const failed = list
    .filter(
      (it) => answers[it.id] !== undefined && answers[it.id] !== it.answer,
    )
    .map((it) => it.id);

  const pages: NotebookPage[] = [
    ...list.map((_, n) => ({ title: `Pregunta ${n + 1}` })),
    { title: "Resultado" },
  ];
  const again = (only: string[] | null) => {
    const next = round.n + 1;
    openAt(`${id}:${next}`, 0);
    setState((s) => ({
      round: next,
      only,
      answers: {},
      allAnswers: only ? { ...(s.allAnswers ?? s.answers) } : {},
    }));
  };
  const restartLabel = round.only
    ? "Volver al test completo"
    : "Reiniciar el test";
  const summaryBar = (
    <QuizBar
      done={answered.length}
      total={list.length}
      counts={{ right, wrong }}
      restartLabel={restartLabel}
      onRestart={() => again(null)}
    />
  );
  const questionBar = (
    <QuizBar
      done={answered.length}
      total={list.length}
      counts={{ right, wrong }}
      summary={{
        label: "Ver resumen",
        onClick: () => jumpTo(`${id}:${round.n}`, list.length),
      }}
      restartLabel={restartLabel}
      onRestart={() => again(null)}
    />
  );

  return (
    <Notebook
      key={round.n}
      lessonId={`${id}:${round.n}`}
      title={title}
      level="Test"
      pages={pages}
      hidePagination
      onReset={() => again(null)}
    >
      {(page) => {
        const item = list[page];
        if (!item)
          return (
            <ResultSheet heading={title} testId="quiz-summary" bar={summaryBar}>
              <ResultSummary
                lessonId={`${id}:${round.n}`}
                cells={list.map((it) =>
                  answers[it.id] === undefined
                    ? "blank"
                    : answers[it.id] === it.answer
                      ? "right"
                      : "wrong",
                )}
                big={String(right)}
                small={`de ${list.length}`}
                legend={[
                  { state: "right", text: `${right} bien` },
                  {
                    state: "wrong",
                    text: `${plural(wrong, "fallada", "falladas")}`,
                  },
                  {
                    state: "blank",
                    text: `${list.length - answered.length} sin contestar`,
                  },
                ]}
              >
                <p className="qz-why-text">
                  {answered.length < list.length
                    ? `Te quedan ${plural(list.length - answered.length, "pregunta", "preguntas")} sin contestar: pulsa una de las grises para ir a ella.`
                    : failed.length === 0
                      ? "Todas bien. Prueba el simulacro de la asignatura."
                      : `Te has dejado ${plural(failed.length, "pregunta", "preguntas")}: repítelas hasta que salgan todas.`}
                </p>
                <div className="qz-actions">
                  {failed.length > 0 && (
                    <button
                      type="button"
                      className="qz-button"
                      data-main
                      onClick={() => again(failed)}
                    >
                      Repetir las falladas
                    </button>
                  )}
                  <button
                    type="button"
                    className="qz-button"
                    onClick={() => again(null)}
                  >
                    Empezar de nuevo
                  </button>
                </div>
              </ResultSummary>
            </ResultSheet>
          );
        const chosen = answers[item.id] ?? null;
        return (
          <QuestionSheet
            key={item.id}
            eyebrow={title}
            number={page + 1}
            item={item}
            options={item.options}
            answer={item.answer}
            why={item.optionWhy}
            chosen={chosen}
            reveal={chosen !== null}
            hint="Elige una respuesta: se corrige al momento."
            bar={questionBar}
            onPick={(k) =>
              setState((s) =>
                s.answers[item.id] !== undefined
                  ? s
                  : {
                      ...s,
                      answers: { ...s.answers, [item.id]: k },
                      allAnswers: { ...(s.allAnswers ?? s.answers), [item.id]: k },
                    },
              )
            }
          />
        );
      }}
    </Notebook>
  );
}

type ExamState = {
  round: number;
  /** Preguntas del simulacro (ids) y orden en que se enseñan sus opciones. */
  ids: string[];
  order: Record<string, number[]>;
  answers: Record<string, number>;
  corrected: boolean;
};

const EMPTY_EXAM: ExamState = {
  round: 0,
  ids: [],
  order: {},
  answers: {},
  corrected: false,
};

/**
 * Sortea `size` preguntas repartidas por igual entre los temas (por turnos, cada tema con su orden al azar) y las
 * baraja: así ningún tema se queda fuera del simulacro ni lo llena.
 */
function pickByTopic(items: QuizItem[], size: number): QuizItem[] {
  const pools = new Map<string, QuizItem[]>();
  for (const it of shuffle(items)) {
    const key = it.topicLabel ?? "";
    pools.set(key, [...(pools.get(key) ?? []), it]);
  }
  const queues = shuffle([...pools.values()]);
  const picked: QuizItem[] = [];
  while (picked.length < size) {
    for (const queue of queues) {
      const next = queue.shift();
      if (next && picked.length < size) picked.push(next);
    }
  }
  return shuffle(picked);
}

/**
 * Simulacro en libreta de pizarra: preguntas al azar de todos los temas, una por hoja, y una hoja final donde se
 * corrige con la puntuación del examen. El simulacro se guarda en el navegador hasta que se pide otro.
 */
export function ExamQuiz({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: QuizItem[];
}) {
  const size = Math.min(TEST_SCORING.size, items.length);
  const byId = new Map(items.map((it) => [it.id, it]));
  const [exam, setExam] = useNotebookState<ExamState>(
    `exam:${id}`,
    EMPTY_EXAM,
    (raw) => {
      const saved = raw as Partial<ExamState> | null;
      const ids = Array.isArray(saved?.ids)
        ? saved.ids.filter(
            (x): x is string => typeof x === "string" && byId.has(x),
          )
        : [];
      const valid =
        ids.length === size &&
        ids.every((x) => Array.isArray(saved?.order?.[x]));
      return valid
        ? ({ ...EMPTY_EXAM, ...saved, ids } as ExamState)
        : { ...EMPTY_EXAM, round: Number(saved?.round) || 0 };
    },
  );
  // Solo en el navegador: el sorteo no puede salir igual en el servidor.
  const ready = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );

  const fresh = (round: number) => {
    const picked = pickByTopic(items, size);
    openAt(`${id}:${round}`, 0);
    setExam({
      round,
      ids: picked.map((it) => it.id),
      order: Object.fromEntries(
        picked.map((it) => [it.id, shuffle(it.options.map((_, k) => k))]),
      ),
      answers: {},
      corrected: false,
    });
  };
  useEffect(() => {
    // Sin simulacro guardado, se sortea uno al abrir la página.
    if (exam.ids.length === 0) fresh(exam.round + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const list = exam.ids
    .map((qid) => byId.get(qid))
    .filter((it): it is QuizItem => Boolean(it));
  if (!ready || list.length === 0) return null;

  const isRight = (it: QuizItem) =>
    exam.answers[it.id] !== undefined &&
    exam.order[it.id]![exam.answers[it.id]!] === it.answer;
  const right = list.filter(isRight).length;
  const blank = list.filter((it) => exam.answers[it.id] === undefined).length;
  const wrong = list.length - right - blank;

  const pages: NotebookPage[] = [
    ...list.map((_, n) => ({ title: `Pregunta ${n + 1}` })),
    { title: exam.corrected ? "Nota" : "Corregir" },
  ];
  const counts = exam.corrected ? { right, wrong } : undefined;
  const summaryBar = (
    <QuizBar
      done={list.length - blank}
      total={list.length}
      counts={counts}
      restartLabel="Empezar otro simulacro"
      onRestart={() => fresh(exam.round + 1)}
    />
  );
  const questionBar = (
    <QuizBar
      done={list.length - blank}
      total={list.length}
      counts={counts}
      summary={{
        label: exam.corrected ? "Ver resumen" : "Resumen y corregir",
        onClick: () => jumpTo(`${id}:${exam.round}`, list.length),
      }}
      restartLabel="Empezar otro simulacro"
      onRestart={() => fresh(exam.round + 1)}
    />
  );

  return (
    <Notebook
      key={exam.round}
      lessonId={`${id}:${exam.round}`}
      title={title}
      level="Simulacro"
      pages={pages}
      hidePagination
      onReset={() => fresh(exam.round + 1)}
    >
      {(page) => {
        const item = list[page];
        if (!item)
          return exam.corrected ? (
            <ResultSheet
              heading="Nota del simulacro"
              testId="exam-score"
              bar={summaryBar}
            >
              <ResultSummary
                lessonId={`${id}:${exam.round}`}
                cells={list.map((it) =>
                  exam.answers[it.id] === undefined
                    ? "blank"
                    : isRight(it)
                      ? "right"
                      : "wrong",
                )}
                big={es2(testScore(right, wrong))}
                small="sobre 10"
                legend={[
                  {
                    state: "right",
                    text: `${plural(right, "acierto", "aciertos")}; ${right ? "+" : ""}${es2(right * TEST_SCORING.right)}`,
                  },
                  {
                    state: "wrong",
                    text: `${plural(wrong, "fallo", "fallos")}; ${wrong ? "−" : ""}${es2(wrong * -TEST_SCORING.wrong)}`,
                  },
                  { state: "blank", text: `${blank} en blanco · 0` },
                ]}
              >
                <p className="qz-why-text">
                  Cada pregunta enseña ya su explicación: pulsa una para verla.
                </p>
                <div className="qz-actions">
                  <button
                    type="button"
                    className="qz-button"
                    data-main
                    onClick={() => fresh(exam.round + 1)}
                  >
                    Nuevo simulacro
                  </button>
                </div>
              </ResultSummary>
            </ResultSheet>
          ) : (
            <ResultSheet
              heading="Corregir el simulacro"
              testId="exam-correct"
              bar={summaryBar}
            >
              <ResultSummary
                lessonId={`${id}:${exam.round}`}
                cells={list.map((it) =>
                  exam.answers[it.id] === undefined ? "blank" : "answered",
                )}
                big={String(list.length - blank)}
                small={`de ${list.length}`}
                legend={[
                  {
                    state: "answered",
                    text: `${plural(list.length - blank, "contestada", "contestadas")}`,
                  },
                  { state: "blank", text: `${blank} en blanco` },
                ]}
              >
                <p className="qz-why-text">
                  {`Contestadas ${list.length - blank} de ${list.length}. Cada acierto suma ${es2(TEST_SCORING.right)}, cada fallo resta ${es2(-TEST_SCORING.wrong)} y en blanco no cuenta.`}
                </p>
                <div className="qz-actions">
                  <button
                    type="button"
                    className="qz-button"
                    data-main
                    onClick={() => setExam((s) => ({ ...s, corrected: true }))}
                  >
                    Corregir
                  </button>
                </div>
              </ResultSummary>
            </ResultSheet>
          );
        const order = exam.order[item.id]!;
        const chosen = exam.answers[item.id] ?? null;
        return (
          <QuestionSheet
            key={item.id}
            eyebrow={
              item.topicLabel ? `Simulacro; ${item.topicLabel}` : "Simulacro"
            }
            number={page + 1}
            item={item}
            options={order.map((k) => item.options[k]!)}
            answer={order.indexOf(item.answer)}
            why={item.optionWhy && order.map((k) => item.optionWhy![k] ?? null)}
            chosen={chosen}
            reveal={exam.corrected}
            hint="Pulsa otra vez una opción para dejarla en blanco. Se corrige en la última hoja."
            bar={questionBar}
            onPick={(k) =>
              setExam((s) => {
                const answers = { ...s.answers };
                if (answers[item.id] === k) delete answers[item.id];
                else answers[item.id] = k;
                return { ...s, answers };
              })
            }
          />
        );
      }}
    </Notebook>
  );
}

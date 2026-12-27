"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import {
  readLocalProgress,
  setLocalLessonStatus,
} from "@/lib/local-progress/storage";
import {
  ModelViewBar,
  SheetLayoutBar,
  layoutSheetProps,
  useSheetLayout,
} from "./sheet-layout";
import { useNotebookCourse } from "./course";
import "./notebook.css";
import { solutionFor, useSolution } from "./solution";
import { useNotebookState } from "./state";
import { NotebookTutorLayer, type NotebookTutor } from "./tutor";
import { NotebookInstant } from "./tween";

/**
 * Una hoja del cuaderno. `beats` > 1 activa el controlador de pasos: la hoja se
 * explica como una diapositiva animada (cada paso ilumina texto y dibujo a la
 * vez) y al final queda manipulable. `done` marca el reto como conseguido.
 */
export type NotebookPage =
  | string
  | {
      title: string;
      beats?: number;
      beatMs?: number;
      done?: boolean;
      resetChallenge?: () => void;
      /** Lo que dice Illi al abrir la hoja y las dudas que sabe resolver. */
      tutor?: NotebookTutor;
    };

/** Libretas montadas ahora mismo, por lección (para saber si al desmontar se ha salido de verdad). */
const mountedNotebooks = new Map<string, number>();

const pageTitle = (page: NotebookPage) =>
  typeof page === "string" ? page : page.title;
const pageBeats = (page: NotebookPage | undefined) =>
  page && typeof page !== "string" ? Math.max(1, page.beats ?? 1) : 1;

/**
 * Pasos que pide una pieza de la hoja (el desarrollo de «Cómo se calcula»): si la hoja no tiene
 * pasos propios, los lleva el reproductor de la hoja en vez de botones sueltos.
 */
type SheetSteps = { beat: number; register: (count: number) => void };
const SheetStepsContext = createContext<SheetSteps | null>(null);
export const useSheetSteps = () => useContext(SheetStepsContext);

/** Hueco del centro de la barra de la hoja donde se dibuja «Comprobar» (ver `CheckButton`). */
const CheckSlotContext = createContext<HTMLElement | null>(null);

/**
 * «Comprobar» de los retos: se dibuja abajo, en el centro de la barra de la hoja. Sin barra
 * (cuaderno de una sola hoja sin pasos), queda donde se escribe.
 */
export function CheckButton({
  onClick,
  label = "Comprobar",
}: {
  onClick: () => void;
  label?: string;
}) {
  const slot = useContext(CheckSlotContext);
  const solution = useSolution();
  if (solution?.preview) return null;
  const button = (
    <button
      type="button"
      className="nb-check"
      aria-label="Comprobar construcción"
      data-notebook-interactive="true"
      onClick={onClick}
    >
      <Check size={16} strokeWidth={2.5} aria-hidden />
      {label}
    </button>
  );
  return slot ? createPortal(button, slot) : button;
}

const subscribeReady = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
const interactive = (target: EventTarget | null) =>
  target instanceof Element &&
  Boolean(
    target.closest(
      "input,textarea,select,button,a,[contenteditable=true],[data-notebook-interactive]",
    ),
  );

export function Notebook({
  lessonId,
  title,
  level,
  pages,
  children,
  onReset,
  hidePagination = false,
}: {
  lessonId: string;
  title: string;
  level: string;
  pages: NotebookPage[];
  /** Dibuja la hoja `page` en el paso `beat` (0 si la hoja no tiene pasos). */
  children: (page: number, beat: number) => ReactNode;
  onReset: () => void;
  /** Oculta la columna lateral de puntos de navegación entre hojas (p. ej. en tests largos). */
  hidePagination?: boolean;
}) {
  const solution = useSolution();
  const [reading, setReading] = useNotebookState(
    `reading:${lessonId}`,
    { page: 0, visited: [0] as number[], seen: [] as number[] },
    (raw) => {
      const saved = raw as { page?: number; visited?: unknown; seen?: unknown };
      const page = Number.isFinite(saved?.page)
        ? Math.max(0, Math.min(pages.length - 1, Math.trunc(saved.page!)))
        : 0;
      const visited = Array.isArray(saved?.visited)
        ? saved.visited.filter(
            (n): n is number =>
              Number.isInteger(n) && n >= 0 && n < pages.length,
          )
        : [];
      // Hojas que se han visto hasta su último paso.
      const seen = Array.isArray(saved?.seen)
        ? saved.seen.filter(
            (n): n is number =>
              Number.isInteger(n) && n >= 0 && n < pages.length,
          )
        : [];
      return {
        page,
        visited: visited.includes(page) ? visited : [...visited, page],
        seen,
      };
    },
  );
  const ready = useSyncExternalStore(subscribeReady, clientReady, serverReady);
  const reduced = useReducedMotion();
  const page = Math.min(reading.page, pages.length - 1);
  // Pasos que piden las piezas de cada hoja sin pasos propios (ver `useSheetSteps`).
  const [pieceBeats, setPieceBeats] = useState<Record<number, number>>({});
  const ownBeats = pageBeats(pages[page]);
  const driven = ownBeats === 1;
  const total = driven ? Math.max(1, pieceBeats[page] ?? 1) : ownBeats;
  const registerSteps = useCallback(
    (count: number) =>
      setPieceBeats((all) =>
        all[page] === count ? all : { ...all, [page]: count },
      ),
    [page],
  );
  const spec = pages[page];
  const beatMs =
    spec && typeof spec !== "string" ? (spec.beatMs ?? 2400) : 2400;

  // Paso de cada hoja: vive en memoria; al volver a una hoja se respeta.
  const [beats, setBeats] = useState<Record<number, number>>({});
  const [playing, setPlaying] = useState(false);
  const [instant, setInstant] = useState(false);
  const beat = Math.min(beats[page] ?? 0, total - 1);
  const desk = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const sheetLayout = useSheetLayout();
  const [checkSlot, setCheckSlot] = useState<HTMLElement | null>(null);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);

  const setBeat = (next: number, immediately = false) => {
    setInstant(immediately);
    setBeats((all) => ({
      ...all,
      [page]: Math.max(0, Math.min(total - 1, next)),
    }));
  };

  const go = (next: number, landOn: "start" | "end" = "start") => {
    solution?.show(null);
    const target = Math.min(pages.length - 1, Math.max(0, next));
    setPlaying(false);
    setInstant(false);
    if (landOn === "end")
      setBeats((all) => ({
        ...all,
        [target]:
          (pageBeats(pages[target]) > 1
            ? pageBeats(pages[target])
            : (pieceBeats[target] ?? 1)) - 1,
      }));
    setReading((state) => ({
      ...state,
      page: target,
      visited: state.visited.includes(target)
        ? state.visited
        : [...state.visited, target],
    }));
  };

  // Como una presentación: → avanza primero los pasos y después la hoja.
  const forward = () => {
    if (beat < total - 1) {
      setPlaying(false);
      setBeat(beat + 1);
    } else if (page < pages.length - 1) go(page + 1);
  };
  const backward = () => {
    if (beat > 0) {
      setPlaying(false);
      setBeat(beat - 1);
    } else if (page > 0) go(page - 1, "end");
  };

  const isPlaying = playing && beat < total - 1;
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(
      () =>
        setBeats((all) => ({
          ...all,
          [page]: Math.min(total - 1, (all[page] ?? 0) + 1),
        })),
      reduced ? Math.max(beatMs, 3200) : beatMs,
    );
    return () => window.clearTimeout(timer);
  }, [isPlaying, beat, page, total, beatMs, reduced]);

  // Hoja vista entera: se ha llegado a su último paso. Se espera un momento porque las piezas de la hoja
  // (`useSheetSteps`) dicen cuántos pasos tienen justo después de dibujarse.
  const seenNow = useRef({ page, beat, total });
  useEffect(() => {
    seenNow.current = { page, beat, total };
    if (beat < total - 1 || reading.seen.includes(page)) return;
    const timer = window.setTimeout(() => {
      const now = seenNow.current;
      if (now.page !== page || now.beat < now.total - 1) return;
      setReading((state) =>
        state.seen.includes(page)
          ? state
          : { ...state, seen: [...state.seen, page] },
      );
    }, 350);
    return () => window.clearTimeout(timer);
  }, [page, beat, total, reading.seen, setReading]);

  const togglePlay = () => {
    if (isPlaying) {
      setPlaying(false);
      return;
    }
    if (beat >= total - 1) setBeat(0);
    setPlaying(true);
  };

  const keys = useRef({ forward, backward, togglePlay, total });
  useEffect(() => {
    keys.current = { forward, backward, togglePlay, total };
  });
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        interactive(event.target)
      )
        return;
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        keys.current.forward();
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        keys.current.backward();
      } else if (event.key === " " && keys.current.total > 1) {
        event.preventDefault();
        keys.current.togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    desk.current
      ?.querySelectorAll(".nb-page-content, .nb-columns > :first-child")
      .forEach((el) => el.scrollTo?.({ top: 0, behavior: "instant" }));
  }, [page]);

  // Al salir de la lección (cerrarla, ir a otra página o recargar) la hoja guardada vuelve a la primera: la próxima
  // vez se abre desde el principio. Mientras está abierta, la hoja sigue en el navegador para quien la abre en una hoja
  // concreta a propósito (los test de University, `jumpTo`) y las hojas vistas no se pierden.
  useEffect(() => {
    const reset = () =>
      setReading((state) => (state.page === 0 ? state : { ...state, page: 0 }));
    mountedNotebooks.set(lessonId, (mountedNotebooks.get(lessonId) ?? 0) + 1);
    const onLeave = () => reset();
    window.addEventListener("pagehide", onLeave);
    return () => {
      window.removeEventListener("pagehide", onLeave);
      const left = (mountedNotebooks.get(lessonId) ?? 1) - 1;
      mountedNotebooks.set(lessonId, left);
      // En desarrollo, React desmonta y vuelve a montar al instante (StrictMode): solo se vuelve a la primera hoja si
      // de verdad nadie la ha montado otra vez.
      window.setTimeout(() => {
        if ((mountedNotebooks.get(lessonId) ?? 0) === 0) reset();
      }, 0);
    };
  }, [lessonId, setReading]);

  const course = useNotebookCourse();
  const lessonProgressId = course?.curriculumLessonId;
  /*
   * Estado de cada hoja para su punto: «hecha» (verde) si tiene reto y está conseguido o, si no tiene reto, si se ha
   * visto hasta el último paso; «a medias» (naranja) si se abrió y se dejó sin terminar; si no, sin abrir.
   */
  const sheetState = (index: number): "hecha" | "a-medias" | "sin-abrir" => {
    const entry = pages[index];
    if (solution?.preview && index === page) {
      return solution.preview.wasDone ? "hecha" : "a-medias";
    }
    const hasChallenge = typeof entry !== "string" && entry?.done !== undefined;
    const complete = hasChallenge
      ? entry.done === true
      : reading.seen.includes(index);
    if (complete) return "hecha";
    return reading.visited.includes(index) ? "a-medias" : "sin-abrir";
  };
  // Hecho: todas las hojas en verde.
  const finished = pages.every((_, index) => sheetState(index) === "hecha");
  useEffect(() => {
    if (!lessonProgressId) return;
    const status = readLocalProgress().lessons[lessonProgressId];
    if (!status) setLocalLessonStatus(lessonProgressId, "started");
  }, [lessonProgressId]);
  useEffect(() => {
    if (lessonProgressId && finished)
      setLocalLessonStatus(lessonProgressId, "completed");
  }, [lessonProgressId, finished]);

  const titles = pages.map(pageTitle);
  const current = pages[page]!;
  const tutor = typeof current === "string" ? undefined : current.tutor;

  return (
    // Como las demás lecciones: sin la cabecera ni el aviso de la web.
    <div className="nb-shell" data-testid="interactive-lesson-layout">
      <div
        className="nb-reader"
        data-testid="notebook-reader"
        data-notebook-reader
        data-notebook-ready={ready}
        data-single-page={pages.length <= 1 || undefined}
      >
        <header
          className="nb-lessonbar"
          aria-label={`${title} (${course?.kicker ?? `Matemáticas; ${level}`})`}
        >
          <Link
            href={course?.backHref ?? "/aprender/cuaderno"}
            className="nb-back"
          >
            <ArrowLeft size={16} aria-hidden />
            <span>{course?.backLabel ?? "Cuadernos"}</span>
          </Link>
          <div className="nb-lessonbar-title">
            <h1>{title}</h1>
          </div>
          <button
            className="nb-ghost"
            onClick={solution?.preview ? () => solution.show(null) : onReset}
            title={
              solution?.preview
                ? "Volver a mi intento"
                : "Restablecer las construcciones de este cuaderno"
            }
          >
            <RotateCcw size={14} aria-hidden />
            Restablecer
          </button>
        </header>

        <div ref={desk} className="nb-desk">
          <article
            key={page}
            ref={sheet}
            className="nb-sheet"
            {...layoutSheetProps(sheetLayout)}
            aria-label={`Hoja ${page + 1}: ${titles[page]}`}
            onPointerDown={(event) => {
              if (event.pointerType === "touch" && !interactive(event.target))
                gesture.current = {
                  x: event.clientX,
                  y: event.clientY,
                  id: event.pointerId,
                };
            }}
            onPointerCancel={() => {
              gesture.current = null;
            }}
            onPointerUp={(event) => {
              const start = gesture.current;
              gesture.current = null;
              if (
                !start ||
                start.id !== event.pointerId ||
                interactive(event.target)
              )
                return;
              const dx = event.clientX - start.x,
                dy = event.clientY - start.y;
              if (Math.abs(dx) > 80 && Math.abs(dx) > 2 * Math.abs(dy))
                go(page + (dx < 0 ? 1 : -1));
            }}
          >
            <div
              className="nb-page-content"
              data-solution={solution?.preview ? "true" : undefined}
              data-beat={beat}
              data-instant={instant || undefined}
            >
              <SheetStepsContext.Provider
                value={driven ? { beat, register: registerSteps } : null}
              >
                <CheckSlotContext.Provider value={checkSlot}>
                  <NotebookInstant value={instant}>
                    {children(page, beat)}
                  </NotebookInstant>
                </CheckSlotContext.Provider>
              </SheetStepsContext.Provider>
            </div>
            <SheetLayoutBar sheet={sheet} watch={`${page}:${beat}`} />
            <ModelViewBar sheet={sheet} watch={`${page}:${beat}`} />
            {(total > 1 || pages.length > 1) && (
              <SheetControls
                beat={beat}
                total={total}
                playing={isPlaying}
                onBeat={(n) => {
                  setPlaying(false);
                  setBeat(n);
                }}
                onToggle={togglePlay}
                example={
                  typeof current !== "string" && current.done !== undefined
                    ? solutionFor(lessonId, page, current.done)
                    : null
                }
                checkSlot={setCheckSlot}
                solved={typeof current !== "string" && current.done === true}
                onReset={typeof current === "string" ? onReset : current.resetChallenge ?? onReset}
                onJump={(n) => {
                  // Saltar adelante por la pista (o al último paso) lo muestra ya hecho, sin animar.
                  setPlaying(false);
                  setBeat(n, n > beat + 1 || (n === total - 1 && n > beat));
                }}
                nav={
                  pages.length > 1
                    ? {
                        first: page === 0,
                        last: page === pages.length - 1,
                        nextTitle: titles[page + 1],
                        finishHref: course?.backHref ?? "/aprender/cuaderno",
                        onPrev: () => go(page - 1),
                        onNext: () => go(page + 1),
                      }
                    : undefined
                }
              />
            )}
          </article>
          {/* Puntos de las hojas: en vertical, pegados al lado derecho de la hoja. */}
          {pages.length > 1 && !hidePagination ? (
            <nav className="nb-pagination" aria-label="Hojas del cuaderno">
              <div className="nb-progress">
                <ol className="nb-dots">
                  {pages.map((_, index) => {
                    const state = sheetState(index);
                    const done = state === "hecha";
                    return (
                      <li key={index}>
                        <button
                          className="nb-dot"
                          aria-label={`Hoja ${index + 1}: ${titles[index]}${done ? " (hecha)" : state === "a-medias" && index !== page ? " (a medias)" : ""}`}
                          title={`${index + 1}. ${titles[index]}`}
                          aria-current={index === page ? "page" : undefined}
                          data-visited={
                            reading.visited.includes(index) || undefined
                          }
                          data-done={done || undefined}
                          data-partial={
                            (state === "a-medias" && index !== page) ||
                            undefined
                          }
                          onClick={() => go(index)}
                        />
                      </li>
                    );
                  })}
                </ol>
              </div>
              <span className="nb-sr" aria-live="polite">
                Hoja {page + 1} de {pages.length}: {titles[page]}
                {total > 1 ? `. Paso ${beat + 1} de ${total}` : ""}
              </span>
            </nav>
          ) : (
            <span className="nb-sr" aria-live="polite">
              {pages.length > 1
                ? `Hoja ${page + 1} de ${pages.length}: ${titles[page]}`
                : titles[page]}
              {total > 1 ? `. Paso ${beat + 1} de ${total}` : ""}
            </span>
          )}
        </div>
      </div>
      <NotebookTutorLayer
        page={page}
        pageTitles={titles}
        tutor={tutor}
        atEnd={total > 1 && beat === total - 1}
      />
    </div>
  );
}

type SheetNav = {
  first: boolean;
  last: boolean;
  nextTitle?: string;
  finishHref: string;
  onPrev: () => void;
  onNext: () => void;
};

/**
 * Pie de la hoja: arriba, la pista de pasos de la explicación (pulsar el último
 * tramo la muestra entera, sin animar); debajo, en una
 * sola fila, «Anterior» a la izquierda, el reproductor centrado y «Siguiente»
 * (o «Finalizar») a la derecha.
 */
function SheetControls({
  beat,
  total,
  playing,
  onBeat,
  onToggle,
  onJump,
  checkSlot,
  example,
  solved,
  onReset,
  nav,
}: {
  beat: number;
  total: number;
  playing: boolean;
  onBeat: (beat: number) => void;
  onToggle: () => void;
  onJump: (beat: number) => void;
  /** Recibe el hueco donde los retos ponen su «Comprobar». */
  example: ReturnType<typeof solutionFor>;
  checkSlot: (slot: HTMLElement | null) => void;
  /** El reto de la hoja está conseguido. */
  solved: boolean;
  /** Devuelve las construcciones al estado inicial. */
  onReset: () => void;
  nav?: SheetNav;
}) {
  const solution = useSolution();
  const steps = total > 1;
  return (
    <div
      className="nb-beats"
      role={steps ? "group" : undefined}
      aria-label={steps ? "Explicación paso a paso" : undefined}
      data-notebook-interactive="true"
    >
      {steps && (
        <div className="nb-beats-row">
          <ol className="nb-beats-track">
            {Array.from({ length: total }, (_, index) => (
              <li key={index}>
                <button
                  aria-label={`Ir al paso ${index + 1}`}
                  aria-current={index === beat ? "step" : undefined}
                  data-on={index <= beat || undefined}
                  onClick={() => onJump(index)}
                />
              </li>
            ))}
          </ol>
        </div>
      )}
      <div className="nb-beats-main">
        <div className="nb-beats-side">
          {nav && (
            <button
              className="nb-nav-button"
              aria-label="Hoja anterior"
              disabled={nav.first}
              onClick={nav.onPrev}
            >
              <ArrowLeft size={16} aria-hidden />
              <span>Anterior</span>
            </button>
          )}
        </div>
        <div className="nb-beats-center">
          {steps && (
            <div className="nb-beats-player">
              <button
                className="nb-beats-skip"
                aria-label="Paso anterior"
                disabled={beat === 0}
                onClick={() => onBeat(beat - 1)}
              >
                <SkipBack size={18} />
              </button>
              <button
                className="nb-beats-play"
                aria-label={
                  playing
                    ? "Pausar"
                    : beat === total - 1
                      ? "Repetir"
                      : "Reproducir"
                }
                onClick={onToggle}
              >
                {playing ? (
                  <Pause size={22} fill="currentColor" />
                ) : beat === total - 1 ? (
                  <RotateCcw size={20} />
                ) : (
                  <Play size={22} fill="currentColor" />
                )}
              </button>
              <button
                className="nb-beats-skip"
                aria-label="Paso siguiente"
                disabled={beat === total - 1}
                onClick={() => onBeat(beat + 1)}
              >
                <SkipForward size={18} />
              </button>
            </div>
          )}
          {solved && !solution?.preview ? (
            // Reto conseguido: en lugar de «Resolver», «Reiniciar» deja el ejercicio como al principio.
            <button
              type="button"
              className="nb-solve"
              data-notebook-interactive="true"
              onClick={onReset}
            >
              <RotateCcw size={16} aria-hidden />
              Reiniciar
            </button>
          ) : solution && example && (
            <button
              type="button"
              className="nb-solve"
              data-notebook-interactive="true"
              onClick={() => solution.show(solution.preview ? null : example)}
            >
              {solution.preview ? (
                <RotateCcw size={16} aria-hidden />
              ) : (
                <Lightbulb size={16} aria-hidden />
              )}
              {solution.preview ? "Volver a mi intento" : "Resolver"}
            </button>
          )}
          {solution?.preview && (
            <span className="nb-demo-label" aria-live="polite">
              Solución de ejemplo
            </span>
          )}
          <div className="nb-check-slot" ref={checkSlot} />
        </div>
        <div className="nb-beats-side nb-beats-side-end">
          {nav &&
            (!nav.last ? (
              <button
                className="nb-nav-button nb-nav-next"
                aria-label="Hoja siguiente"
                onClick={nav.onNext}
                title={nav.nextTitle}
              >
                <span>Siguiente</span>
                <ArrowRight size={16} aria-hidden />
              </button>
            ) : (
              // En la última hoja, «Finalizar» sale de la lección y vuelve a donde se entró.
              <Link
                href={nav.finishHref}
                className="nb-nav-button nb-nav-next nb-nav-finish"
                data-testid="notebook-finish"
              >
                <span>Finalizar</span>
                <Check size={16} strokeWidth={2.5} aria-hidden />
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

/** Aparece cuando la explicación llega al paso `at`. Reserva su sitio para no mover el resto. */
export function Reveal({
  at,
  beat,
  children,
  as = "div",
}: {
  at: number;
  beat: number;
  children: ReactNode;
  as?: "div" | "span" | "p" | "tr";
}) {
  const Tag = as;
  const on = beat >= at;
  const ref = useRef<HTMLElement>(null);
  const wasOn = useRef(on);
  // Al aparecer un paso nuevo, la columna del texto (que se desplaza sola) baja lo justo para que se vea entero.
  useEffect(() => {
    const appeared = on && !wasOn.current;
    wasOn.current = on;
    const el = ref.current;
    if (!appeared || !el) return;
    const column = el.closest<HTMLElement>(".nb-columns > :first-child");
    if (!column || column.scrollHeight <= column.clientHeight) return;
    const box = el.getBoundingClientRect();
    const view = column.getBoundingClientRect();
    if (box.bottom > view.bottom)
      column.scrollTo?.({
        top:
          column.scrollTop +
          Math.min(box.bottom - view.bottom + 12, box.top - view.top),
        behavior: "smooth",
      });
  }, [on]);
  return (
    <Tag
      ref={ref as never}
      className="nb-reveal"
      data-on={on || undefined}
      data-current={beat === at || undefined}
      aria-hidden={on ? undefined : true}
    >
      {children}
    </Tag>
  );
}

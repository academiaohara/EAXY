"use client";

import Link from "next/link";
import {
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
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import {
  readLocalProgress,
  setLocalLessonStatus,
} from "@/lib/local-progress/storage";
import { useNotebookCourse } from "./course";
import "./notebook.css";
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
      /** Lo que dice Illi al abrir la hoja y las dudas que sabe resolver. */
      tutor?: NotebookTutor;
    };

const pageTitle = (page: NotebookPage) =>
  typeof page === "string" ? page : page.title;
const pageBeats = (page: NotebookPage | undefined) =>
  page && typeof page !== "string" ? Math.max(1, page.beats ?? 1) : 1;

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
}: {
  lessonId: string;
  title: string;
  level: string;
  pages: NotebookPage[];
  /** Dibuja la hoja `page` en el paso `beat` (0 si la hoja no tiene pasos). */
  children: (page: number, beat: number) => ReactNode;
  onReset: () => void;
}) {
  const [reading, setReading] = useNotebookState(
    `reading:${lessonId}`,
    { page: 0, visited: [0] as number[] },
    (raw) => {
      const saved = raw as { page?: number; visited?: unknown };
      const page = Number.isFinite(saved?.page)
        ? Math.max(0, Math.min(pages.length - 1, Math.trunc(saved.page!)))
        : 0;
      const visited = Array.isArray(saved?.visited)
        ? saved.visited.filter(
            (n): n is number =>
              Number.isInteger(n) && n >= 0 && n < pages.length,
          )
        : [];
      return { page, visited: visited.includes(page) ? visited : [...visited, page] };
    },
  );
  const ready = useSyncExternalStore(subscribeReady, clientReady, serverReady);
  const reduced = useReducedMotion();
  const page = Math.min(reading.page, pages.length - 1);
  const total = pageBeats(pages[page]);
  const spec = pages[page];
  const beatMs =
    spec && typeof spec !== "string" ? (spec.beatMs ?? 2400) : 2400;

  // Paso de cada hoja: vive en memoria; al volver a una hoja se respeta.
  const [beats, setBeats] = useState<Record<number, number>>({});
  const [playing, setPlaying] = useState(false);
  const [instant, setInstant] = useState(false);
  const beat = Math.min(beats[page] ?? 0, total - 1);
  const desk = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);

  const setBeat = (next: number, immediately = false) => {
    setInstant(immediately);
    setBeats((all) => ({
      ...all,
      [page]: Math.max(0, Math.min(total - 1, next)),
    }));
  };

  const go = (next: number, landOn: "start" | "end" = "start") => {
    const target = Math.min(pages.length - 1, Math.max(0, next));
    setPlaying(false);
    setInstant(false);
    if (landOn === "end")
      setBeats((all) => ({ ...all, [target]: pageBeats(pages[target]) - 1 }));
    setReading((state) => ({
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
      ?.querySelector(".nb-page-content")
      ?.scrollTo?.({ top: 0, behavior: "instant" });
  }, [page]);

  const course = useNotebookCourse();
  const lessonProgressId = course?.curriculumLessonId;
  // Hecho: todas las hojas vistas y los retos de la lección conseguidos.
  const finished =
    reading.visited.length >= pages.length &&
    pages.every((entry) => typeof entry === "string" || entry.done !== false);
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
        aria-label={`${title} (${course?.kicker ?? `Matemáticas · ${level}`})`}
      >
        <Link href={course?.backHref ?? "/aprender/cuaderno"} className="nb-back">
          <ArrowLeft size={16} aria-hidden />
          <span>{course?.backLabel ?? "Cuadernos"}</span>
        </Link>
        <div className="nb-lessonbar-title">
          <h1>{title}</h1>
        </div>
        <button
          className="nb-ghost"
          onClick={onReset}
          title="Restablecer las construcciones de este cuaderno"
        >
          <RotateCcw size={14} aria-hidden />
          Restablecer
        </button>
      </header>

      <div ref={desk} className="nb-desk">
        <article
          key={page}
          className="nb-sheet"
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
          <div className="nb-page-content" data-beat={beat} data-instant={instant || undefined}>
            <NotebookInstant value={instant}>{children(page, beat)}</NotebookInstant>
          </div>
          {total > 1 && (
            <BeatControls
              beat={beat}
              total={total}
              playing={isPlaying}
              onBeat={(n) => {
                setPlaying(false);
                setBeat(n);
              }}
              onToggle={togglePlay}
              onShowAll={() => {
                setPlaying(false);
                setBeat(total - 1, true);
              }}
            />
          )}
        </article>
      </div>

      {pages.length > 1 ? (
        <nav className="nb-pagination" aria-label="Hojas del cuaderno">
          <button
            className="nb-nav-button"
            aria-label="Hoja anterior"
            disabled={page === 0}
            onClick={() => go(page - 1)}
          >
            <ArrowLeft size={16} aria-hidden />
            <span>Anterior</span>
          </button>
          <div className="nb-progress">
            <ol className="nb-dots">
              {pages.map((entry, index) => {
                const done = typeof entry !== "string" && entry.done;
                return (
                  <li key={index}>
                    <button
                      className="nb-dot"
                      aria-label={`Hoja ${index + 1}: ${titles[index]}${done ? " (conseguido)" : ""}`}
                      title={`${index + 1}. ${titles[index]}`}
                      aria-current={index === page ? "page" : undefined}
                      data-visited={reading.visited.includes(index) || undefined}
                      data-done={done || undefined}
                      onClick={() => go(index)}
                    >
                      {done ? <Check size={10} strokeWidth={3.5} aria-hidden /> : null}
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="nb-progress-label" aria-hidden>
              <span>
                {page + 1} de {pages.length}
              </span>
              {titles[page]}
            </p>
          </div>
          {page < pages.length - 1 ? (
            <button
              className="nb-nav-button nb-nav-next"
              aria-label="Hoja siguiente"
              onClick={() => go(page + 1)}
              title={titles[page + 1]}
            >
              <span>Siguiente</span>
              <ArrowRight size={16} aria-hidden />
            </button>
          ) : (
            // En la última hoja, «Finalizar» sale de la lección y vuelve a donde se entró.
            <Link
              href={course?.backHref ?? "/aprender/cuaderno"}
              className="nb-nav-button nb-nav-next nb-nav-finish"
              data-testid="notebook-finish"
            >
              <span>Finalizar</span>
              <Check size={16} strokeWidth={2.5} aria-hidden />
            </Link>
          )}
          <span className="nb-sr" aria-live="polite">
            Hoja {page + 1} de {pages.length}: {titles[page]}
            {total > 1 ? `. Paso ${beat + 1} de ${total}` : ""}
          </span>
        </nav>
      ) : (
        <span className="nb-sr" aria-live="polite">
          {titles[page]}
          {total > 1 ? `. Paso ${beat + 1} de ${total}` : ""}
        </span>
      )}
    </div>
    <NotebookTutorLayer page={page} pageTitles={titles} tutor={tutor} atEnd={total > 1 && beat === total - 1} />
    </div>
  );
}

function BeatControls({
  beat,
  total,
  playing,
  onBeat,
  onToggle,
  onShowAll,
}: {
  beat: number;
  total: number;
  playing: boolean;
  onBeat: (beat: number) => void;
  onToggle: () => void;
  onShowAll: () => void;
}) {
  return (
    <div
      className="nb-beats"
      role="group"
      aria-label="Explicación paso a paso"
      data-notebook-interactive="true"
    >
      <button
        aria-label="Paso anterior"
        disabled={beat === 0}
        onClick={() => onBeat(beat - 1)}
      >
        <SkipBack size={15} />
      </button>
      <button
        className="nb-beats-play"
        aria-label={playing ? "Pausar" : beat === total - 1 ? "Repetir" : "Reproducir"}
        onClick={onToggle}
      >
        {playing ? (
          <Pause size={16} />
        ) : beat === total - 1 ? (
          <RotateCcw size={15} />
        ) : (
          <Play size={16} />
        )}
      </button>
      <button
        aria-label="Paso siguiente"
        disabled={beat === total - 1}
        onClick={() => onBeat(beat + 1)}
      >
        <SkipForward size={15} />
      </button>
      <ol className="nb-beats-track">
        {Array.from({ length: total }, (_, index) => (
          <li key={index}>
            <button
              aria-label={`Ir al paso ${index + 1}`}
              aria-current={index === beat ? "step" : undefined}
              data-on={index <= beat || undefined}
              onClick={() => onBeat(index)}
            />
          </li>
        ))}
      </ol>
      <span className="nb-beats-count">
        {beat + 1} / {total}
      </span>
      <button
        className="nb-beats-all"
        disabled={beat === total - 1}
        onClick={onShowAll}
      >
        Ver todo
      </button>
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
  return (
    <Tag
      className="nb-reveal"
      data-on={on || undefined}
      data-current={beat === at || undefined}
      aria-hidden={on ? undefined : true}
    >
      {children}
    </Tag>
  );
}

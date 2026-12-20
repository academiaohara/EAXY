"use client";

import { useCallback, useMemo, useState } from "react";
import { LessonTutorDock } from "@/components/lesson/LessonTutorDock";
import { TutorPanel } from "@/components/lesson/TutorPanel";
import { NotebookDoubtView } from "@/components/tutor/notebook-doubt-view";
import type { HelpNode, HelpOption } from "@/lib/lesson/help-route";
import type { TutorLogEntry } from "@/lib/lesson/tutor-log";

/** Una duda frecuente de la hoja y la explicación con la que responde el tutor. */
export type NotebookDoubt = {
  id: string;
  /** Lo que el alumno pulsa: «No entiendo por qué…». */
  label: string;
  /** Primera frase del tutor. Admite `$…$`. */
  message: string;
  /** Párrafos de apoyo. */
  detail?: string[];
};

/** Lo que el tutor dice y sabe responder en una hoja. */
export type NotebookTutor = {
  /** Frases que dice al abrir la hoja (una a una, en el globo). */
  say?: string[];
  /** Dudas que se pueden preguntar desde su panel. */
  doubts?: readonly NotebookDoubt[];
  /** Frases que dice una sola vez, al llegar al último paso de la hoja. */
  finalSay?: string[];
  /** Si está, pulsar a Illi llama a esto en vez de abrir su panel (la hoja enseña su propio índice de dudas). */
  onOpen?: () => void;
  /** Nombre accesible de Illi cuando `onOpen` abre otra cosa (p. ej. «Dudas de este ejercicio»). */
  openLabel?: string;
  /** Sin Illi en esta hoja. */
  off?: boolean;
};

const ROOT = "root";

function helpNodeFor(id: string, doubts: readonly NotebookDoubt[]): HelpNode | null {
  if (id === ROOT)
    return {
      id: ROOT,
      message: "¿Qué es lo que no ves claro de esta hoja?",
      options: [
        ...doubts.map((doubt) => ({
          id: doubt.id,
          label: doubt.label,
          next: doubt.id,
        })),
        { id: "nada", label: "Nada, ya lo tengo", next: null },
      ],
    };
  const doubt = doubts.find((item) => item.id === id);
  if (!doubt) return null;
  return {
    id: doubt.id,
    message: doubt.message,
    detail: doubt.detail,
    options: [
      { id: "more", label: "Tengo otra duda", next: ROOT },
      { id: "got-it", label: "Entendido", next: null },
    ],
  };
}

/**
 * Illi en el cuaderno: habla al abrir cada hoja y, al pulsarlo, abre el panel
 * con lo que ha dicho y las dudas frecuentes de esa hoja. Cada duda elegida se
 * explica, además, en una pizarra por encima de la hoja (`NotebookDoubtView`).
 */
export function NotebookTutorLayer({
  page,
  pageTitles,
  tutor,
  atEnd = false,
}: {
  page: number;
  pageTitles: string[];
  tutor: NotebookTutor | undefined;
  /** La hoja está en su último paso. */
  atEnd?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<TutorLogEntry[]>([]);
  const [nodePage, setNodePage] = useState<{ page: number; id: string } | null>(null);
  const nodeId = nodePage?.page === page ? nodePage.id : null;
  // Duda elegida: se explica en una pizarra por encima de la hoja, como en los ejercicios resueltos.
  const [board, setBoard] = useState<{ page: number; doubt: NotebookDoubt } | null>(null);
  const boardDoubt = board?.page === page ? board.doubt : null;
  // Habla solo la primera vez que se abre cada hoja; después, todo queda en su panel.
  const [spoken, setSpoken] = useState<number[]>([]);
  const [spokenEnd, setSpokenEnd] = useState<number[]>([]);
  const doubts = useMemo(() => tutor?.doubts ?? [], [tutor]);
  const say = useMemo(() => tutor?.say ?? [], [tutor]);
  const finalSay = useMemo(() => tutor?.finalSay ?? [], [tutor]);
  const stepId = String(page);
  const stepTitles = useMemo(
    () => Object.fromEntries(pageTitles.map((title, index) => [String(index), title])),
    [pageTitles],
  );

  const add = useCallback((entry: TutorLogEntry) => {
    setLog((previous) =>
      previous.some((item) => item.key === entry.key) ? previous : [...previous, entry],
    );
  }, []);

  const firstVisit = !spoken.includes(page);
  // Al llegar al último paso dice `finalSay` una vez (si ya no está diciendo lo de la primera visita).
  const ending = atEnd && finalSay.length > 0 && !spokenEnd.includes(page) && !(firstVisit && say.length > 0);
  const onSpeak = useCallback(
    (index: number, line: string) => {
      add({ key: `say:${stepId}:${ending ? "fin:" : ""}${index}`, author: "tutor", text: line, stepId });
      const mark = (previous: number[]) => (previous.includes(page) ? previous : [...previous, page]);
      if (ending) setSpokenEnd(mark);
      else setSpoken(mark);
    },
    [add, stepId, page, ending],
  );

  const enterNode = (id: string) => {
    const node = helpNodeFor(id, doubts);
    setNodePage(node ? { page, id } : null);
    const doubt = doubts.find((item) => item.id === id);
    if (doubt) setBoard({ page, doubt });
    if (node)
      add({
        key: `help:${stepId}:${id}:${Date.now()}`,
        author: "tutor",
        text: node.message,
        detail: node.detail,
        stepId,
      });
  };

  const choose = (option: HelpOption) => {
    add({
      key: `student:${stepId}:${option.id}:${Date.now()}`,
      author: "student",
      text: option.label,
      stepId,
    });
    if (option.next === null) {
      setNodePage(null);
      add({
        key: `help:${stepId}:fin:${Date.now()}`,
        author: "tutor",
        text: "Perfecto. Si te vuelve a surgir algo, aquí estoy.",
        stepId,
      });
    } else enterNode(option.next);
  };

  const openPanel = () => {
    setOpen(true);
    if (say.length === 0 && doubts.length > 0 && nodeId === null) {
      const root = helpNodeFor(ROOT, doubts);
      if (root) {
        setNodePage({ page, id: ROOT });
        add({ key: `help:${stepId}:${ROOT}`, author: "tutor", text: root.message, stepId });
      }
    }
  };

  const helpNode = nodeId ? helpNodeFor(nodeId, doubts) : null;
  const onOpen = tutor?.onOpen;

  if (tutor?.off) return null;

  return (
    <>
      <div className="nb-tutor-dock">
        <LessonTutorDock
          speechKey={`notebook:${stepId}${ending ? ":fin" : ""}`}
          messages={ending ? finalSay : firstVisit ? say : []}
          onOpenPanel={onOpen ?? openPanel}
          openLabel={onOpen ? tutor?.openLabel : undefined}
          onSpeak={onSpeak}
          panelOpen={open}
        />
      </div>
      <TutorPanel
        open={open && !onOpen}
        log={log}
        stepTitles={stepTitles}
        helpNode={helpNode}
        canAskForHelp={doubts.length > 0}
        reaction={helpNode ? "thinking" : "idle"}
        onClose={() => {
          setOpen(false);
          setNodePage(null);
        }}
        onStartHelp={() => {
          add({
            key: `student:${stepId}:ayuda:${Date.now()}`,
            author: "student",
            text: "Tengo una duda",
            stepId,
          });
          enterNode(ROOT);
        }}
        onChooseOption={choose}
      />
      {boardDoubt && (
        <NotebookDoubtView
          doubt={boardDoubt}
          pageLabel={pageTitles[page] ? `Hoja ${page + 1} · ${pageTitles[page]}` : `Hoja ${page + 1}`}
          onClose={() => setBoard(null)}
        />
      )}
    </>
  );
}

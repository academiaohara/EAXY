"use client";

import type { ReactNode } from "react";
import { Notebook, type NotebookPage } from "../notebook";
import { useNotebookState } from "../state";
import { ChallengeSheet, TheorySheet } from "../tec3/hoja";

/** Armazón de una lección de Tecnología e Ingeniería I: hojas de teoría por pasos y un reto final. */

export type Hoja = {
  eyebrow: string;
  title: string;
  say: string;
  doubt?: readonly [label: string, message: string];
  steps: ReactNode[];
  scene: (beat: number) => ReactNode;
};

export type Reto<S> = {
  eyebrow: string;
  title: string;
  say: string;
  pista: string;
  lead: ReactNode;
  hint: ReactNode;
  action: string;
  scene: (state: S, change: (patch: Partial<S>) => void) => ReactNode;
};

export function Leccion<S extends { checked: boolean }>({ id, title, initial, validate, check, hojas, reto, level = "Tecnología e Ingeniería I; 1.º Bachillerato" }: { id: string; title: string; initial: S; validate: (raw: unknown) => S; check: (s: S) => { ok: boolean; message: string }; hojas: readonly Hoja[]; reto: Reto<S>; level?: string }) {
  const [state, setState] = useNotebookState<S>(id, initial, validate);
  const result = state.checked ? check(state) : null;
  const pages: NotebookPage[] = [
    ...hojas.map((h, i) => ({ title: h.title, beats: h.steps.length, tutor: { say: [h.say], ...(h.doubt ? { doubts: [{ id: `duda-${i}`, label: h.doubt[0], message: h.doubt[1] }] } : {}) } })),
    { title: reto.title, done: result?.ok === true, tutor: { say: [reto.say], doubts: [{ id: "pista", label: "Dame una pista", message: reto.pista }] } },
  ];
  return (
    <Notebook lessonId={id} title={title} level={level} pages={pages} onReset={() => setState(initial)}>
      {(page, beat) => {
        const h = hojas[page];
        if (h)
          return (
            <TheorySheet eyebrow={`Explicar; ${h.eyebrow}`} title={h.title} beat={beat} steps={h.steps}>
              {h.scene(beat)}
            </TheorySheet>
          );
        return (
          <ChallengeSheet eyebrow={reto.eyebrow} title={reto.title} lead={reto.lead} hint={reto.hint} action={reto.action} onCheck={() => setState((s) => ({ ...s, checked: true }))} result={result}>
            {reto.scene(state, (patch) => setState((s) => ({ ...s, ...patch, checked: false })))}
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

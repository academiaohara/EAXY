"use client";

import { useSyncExternalStore, type ReactNode } from "react";

/*
 * Vista de la pizarra de ejercicios, elegida con unos botones junto al título (como las disposiciones de las lecciones,
 * `sheet-layout.tsx`): enunciado arriba y resolución debajo (la de siempre), pantalla partida, solo el enunciado o solo
 * la resolución. Es del alumno, no del ejercicio: vale para todos y se guarda en el navegador.
 */

export const EXERCISE_LAYOUT_KEY = "eaxy:ejercicios:layout";

export const EXERCISE_LAYOUTS = ["arriba", "partida", "solo-enunciado", "solo-resolucion"] as const;
export type ExerciseLayout = (typeof EXERCISE_LAYOUTS)[number];

const DEFAULT: ExerciseLayout = "arriba";
const listeners = new Set<() => void>();
let current: ExerciseLayout = DEFAULT;

const isLayout = (value: unknown): value is ExerciseLayout =>
  typeof value === "string" && (EXERCISE_LAYOUTS as readonly string[]).includes(value);

function read(): ExerciseLayout {
  try {
    const raw = window.localStorage.getItem(EXERCISE_LAYOUT_KEY);
    current = isLayout(raw) ? raw : DEFAULT;
  } catch {
    /* Sin almacenamiento (navegación privada): se queda lo que haya en memoria. */
  }
  return current;
}

export function writeExerciseLayout(layout: ExerciseLayout) {
  current = layout;
  try {
    if (layout === DEFAULT) window.localStorage.removeItem(EXERCISE_LAYOUT_KEY);
    else window.localStorage.setItem(EXERCISE_LAYOUT_KEY, layout);
  } catch {
    /* Ídem. */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === EXERCISE_LAYOUT_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useExerciseLayout(): ExerciseLayout {
  return useSyncExternalStore(subscribe, read, () => DEFAULT);
}

/* Iconos: el enunciado es un bloque relleno y la resolución, renglones. */
const block = (x: number, y: number, w: number, h: number) => (
  <rect x={x} y={y} width={w} height={h} rx={0.8} fill="currentColor" fillOpacity={0.28} />
);
const lines = (x1: number, x2: number, ys: number[]) => (
  <g strokeLinecap="round">
    {ys.map((y, i) => (
      <line key={y} x1={x1} x2={i === ys.length - 1 ? x1 + (x2 - x1) * 0.6 : x2} y1={y} y2={y} />
    ))}
  </g>
);

const ICONS: Record<ExerciseLayout, ReactNode> = {
  arriba: (
    <>
      {block(2.5, 2.4, 13, 3)}
      {lines(2.5, 15.5, [7.6, 9.9])}
    </>
  ),
  partida: (
    <>
      {block(2.5, 2.5, 5.5, 8)}
      {lines(10, 15.5, [4, 6.5, 9])}
    </>
  ),
  "solo-enunciado": block(2.5, 2.5, 13, 8),
  "solo-resolucion": lines(2.5, 15.5, [4, 6.5, 9]),
};

const LABELS: Record<ExerciseLayout, string> = {
  arriba: "Enunciado arriba y resolución debajo",
  partida: "Pantalla partida: enunciado a la izquierda y resolución a la derecha",
  "solo-enunciado": "Solo el enunciado",
  "solo-resolucion": "Solo la resolución",
};

/** Botones de vista de la pizarra (mismo dibujo que los de disposición de las lecciones). */
export function ExerciseLayoutBar() {
  const layout = useExerciseLayout();
  return (
    <div className="nb-layouts pz-layouts" role="group" aria-label="Vista del ejercicio" data-testid="exercise-layouts">
      {EXERCISE_LAYOUTS.map((option) => (
        <button
          key={option}
          type="button"
          className="nb-layout-btn"
          data-option={option}
          data-tooltip={LABELS[option]}
          aria-pressed={layout === option}
          aria-label={LABELS[option]}
          onClick={() => writeExerciseLayout(option)}
          data-notebook-interactive="true"
          data-testid={`exercise-layout-${option}`}
        >
          <svg viewBox="0 0 18 13" width="27" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.2}>
            <rect x={0.6} y={0.6} width={16.8} height={11.8} rx={1.8} />
            {ICONS[option]}
          </svg>
        </button>
      ))}
    </div>
  );
}

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Cientifica, { CIENTIFICA_F2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/fisica2/CientificaEjercicios";
import Materia, { MATERIA_F2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/fisica2/MateriaEjercicios";
import Mezclas, { MEZCLAS_F2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/fisica2/MezclasEjercicios";
import Estructura, { ESTRUCTURA_F2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/fisica2/EstructuraEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["actividad-cientifica", "f2e-cientifica", Cientifica, CIENTIFICA_F2_EJERCICIOS],
  ["materia-propiedades", "f2e-materia", Materia, MATERIA_F2_EJERCICIOS],
  ["sustancias-puras-mezclas", "f2e-mezclas", Mezclas, MEZCLAS_F2_EJERCICIOS],
  ["estructura-materia", "f2e-estructura", Estructura, ESTRUCTURA_F2_EJERCICIOS],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de Física y Química 2.º ESO", () => {
  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("fisica-2-eso", moduleSlug);
    expect(set?.id).toBe(id);
    expect(set?.count).toBe(exercises.length);
    expect(exercises.length).toBeGreaterThanOrEqual(6);
    const levels = exercises.map((e) => e.level);
    expect(levels).toEqual([...levels].sort((a, b) => ["basico", "medio", "reto"].indexOf(a) - ["basico", "medio", "reto"].indexOf(b)));
  });

  it.each(SETS)("%s: notación del libro y texto a mano sin signos que no existan en la letra", (_m, _id, _set, exercises) => {
    for (const e of exercises) {
      const hand = [...e.steps.map((s) => s.say), e.answerTex ? "" : e.answer];
      for (const text of hand) {
        expect(text).not.toMatch(/\d\.\d/);
        expect(text).not.toMatch(NO_HAND_GLYPH);
      }
      for (const s of e.steps) if (s.tex) expect(splitHandMath(s.tex).length).toBeGreaterThan(0);
    }
  });

  it.each(SETS)("%s: cada ejercicio empieza sin solución y termina con su respuesta", (_m, id, Set, exercises) => {
    exercises.forEach((spec, page) => {
      localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
      render(<Set />);
      expect(screen.getByRole("heading", { level: 2, name: spec.title })).toBeTruthy();
      expect(screen.queryByTestId("exercise-steps")).toBeNull();
      expect(screen.queryByTestId("exercise-answer")).toBeNull();
      fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
      expect(within(screen.getByTestId("exercise-steps")).getAllByRole("listitem")).toHaveLength(spec.steps.length);
      expect(screen.getByTestId("exercise-answer")).toBeTruthy();
      cleanup();
      localStorage.clear();
    });
  });
});

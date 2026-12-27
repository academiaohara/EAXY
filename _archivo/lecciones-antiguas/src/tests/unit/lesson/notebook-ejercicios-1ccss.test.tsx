import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Numeros, { NUMEROS1C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss1/NumerosEjercicios";
import Financiera, { FINANCIERA1C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss1/FinancieraEjercicios";
import Derivadas, { DERIVADAS1C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss1/DerivadasEjercicios";
import Combinatoria, { COMBINATORIA1C_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/ccss1/CombinatoriaEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["numeros-reales", "e1c-numeros", Numeros, NUMEROS1C_EJERCICIOS],
  ["matematica-financiera", "e1c-financiera", Financiera, FINANCIERA1C_EJERCICIOS],
  ["derivadas", "e1c-derivadas", Derivadas, DERIVADAS1C_EJERCICIOS],
  ["combinatoria", "e1c-combinatoria", Combinatoria, COMBINATORIA1C_EJERCICIOS],
];

/** Temas iguales a los de 1.º y 2.º de Bachillerato: usan el mismo cuaderno. */
const SHARED: [string, string][] = [
  ["algebra", "e1b-algebra"],
  ["funciones", "e1b-funciones"],
  ["limites-y-continuidad", "e1b-limites"],
  ["estadistica", "e1b-estadistica"],
  ["probabilidad", "e1b-probabilidad"],
  ["distribuciones", "e2b-distribuciones"],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de 1.º Bachillerato CCSS", () => {
  it("los 10 temas del curso tienen ejercicios, propios o compartidos", () => {
    expect(SETS.length + SHARED.length).toBe(10);
  });

  it.each(SHARED)("%s: usa un cuaderno ya existente", (moduleSlug, id) => {
    expect(exerciseSetFor("matematicas-ccss-1-bachillerato", moduleSlug)?.id).toBe(id);
  });

  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("matematicas-ccss-1-bachillerato", moduleSlug);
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

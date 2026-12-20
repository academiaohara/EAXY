import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Reales, { REALES4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/RealesEjercicios";
import Polinomios, { POLINOMIOS4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/PolinomiosEjercicios";
import Ecuaciones, { ECUACIONES4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/EcuacionesEjercicios";
import Trigonometria, { TRIGONOMETRIA4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/TrigonometriaEjercicios";
import Combinatoria, { COMBINATORIA4B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4b/CombinatoriaEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["numeros-reales", "e4b-reales", Reales, REALES4B_EJERCICIOS],
  ["polinomios-y-fracciones-algebraicas", "e4b-polinomios", Polinomios, POLINOMIOS4B_EJERCICIOS],
  ["ecuaciones-inecuaciones-y-sistemas", "e4b-ecuaciones", Ecuaciones, ECUACIONES4B_EJERCICIOS],
  ["trigonometria", "e4b-trigonometria", Trigonometria, TRIGONOMETRIA4B_EJERCICIOS],
  ["combinatoria", "e4b-combinatoria", Combinatoria, COMBINATORIA4B_EJERCICIOS],
];

/** Temas iguales a los de 4.º ESO: usan el mismo cuaderno. */
const SHARED: [string, string][] = [
  ["funciones-caracteristicas", "e4e-funciones"],
  ["funciones-elementales", "e4e-elementales"],
  ["la-semejanza-aplicaciones", "e4e-semejanza"],
  ["geometria-analitica", "e4e-analitica"],
  ["estadistica", "e4e-estadistica"],
  ["calculo-de-probabilidades", "e4e-probabilidad"],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de 4.º ESO B", () => {
  it("los 11 temas del curso tienen ejercicios, propios o compartidos con 4.º ESO", () => {
    expect(SETS.length + SHARED.length).toBe(11);
  });

  it.each(SHARED)("%s: usa el cuaderno de 4.º ESO", (moduleSlug, id) => {
    expect(exerciseSetFor("matematicas-4-eso-b", moduleSlug)?.id).toBe(id);
    expect(exerciseSetFor("matematicas-4-eso", moduleSlug.replace("funciones-elementales", "otras-funciones-elementales"))?.id).toBe(id);
  });

  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("matematicas-4-eso-b", moduleSlug);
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

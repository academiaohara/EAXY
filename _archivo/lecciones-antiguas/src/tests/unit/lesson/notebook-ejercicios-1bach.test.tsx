import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Numeros, { NUMEROS1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/NumerosEjercicios";
import Algebra, { ALGEBRA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/AlgebraEjercicios";
import Sucesiones, { SUCESIONES1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/SucesionesEjercicios";
import Trigonometria, { TRIGONOMETRIA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/TrigonometriaEjercicios";
import Geometria, { GEOMETRIA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/GeometriaEjercicios";
import Funciones, { FUNCIONES1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/FuncionesEjercicios";
import Limites, { LIMITES1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/LimitesEjercicios";
import Derivadas, { DERIVADAS1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/DerivadasEjercicios";
import Probabilidad, { PROBABILIDAD1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/ProbabilidadEjercicios";
import Estadistica, { ESTADISTICA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/EstadisticaEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["numeros-reales-y-complejos", "e1b-numeros", Numeros, NUMEROS1B_EJERCICIOS],
  ["algebra", "e1b-algebra", Algebra, ALGEBRA1B_EJERCICIOS],
  ["sucesiones", "e1b-sucesiones", Sucesiones, SUCESIONES1B_EJERCICIOS],
  ["trigonometria", "e1b-trigonometria", Trigonometria, TRIGONOMETRIA1B_EJERCICIOS],
  ["geometria", "e1b-geometria", Geometria, GEOMETRIA1B_EJERCICIOS],
  ["funciones", "e1b-funciones", Funciones, FUNCIONES1B_EJERCICIOS],
  ["limites-y-continuidad", "e1b-limites", Limites, LIMITES1B_EJERCICIOS],
  ["derivadas", "e1b-derivadas", Derivadas, DERIVADAS1B_EJERCICIOS],
  ["probabilidad", "e1b-probabilidad", Probabilidad, PROBABILIDAD1B_EJERCICIOS],
  ["estadistica", "e1b-estadistica", Estadistica, ESTADISTICA1B_EJERCICIOS],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de 1.º Bachillerato", () => {
  it("los 10 temas del curso tienen ejercicios", () => {
    expect(SETS).toHaveLength(10);
  });

  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("matematicas-1-bachillerato", moduleSlug);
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

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Enteros, { ENTEROS2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/EnterosEjercicios";
import Sexagesimal, { SEXAGESIMAL_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/SexagesimalEjercicios";
import Fracciones, { FRACCIONES2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/FraccionesEjercicios";
import Proporcionalidad, { PROPORCIONALIDAD2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/ProporcionalidadEjercicios";
import Algebra, { ALGEBRA2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/AlgebraEjercicios";
import Ecuaciones, { ECUACIONES2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/EcuacionesEjercicios";
import Sistemas, { SISTEMAS2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/SistemasEjercicios";
import Pitagoras, { PITAGORAS2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/PitagorasEjercicios";
import Cuerpos, { CUERPOS2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/CuerposEjercicios";
import Volumen, { VOLUMEN2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/VolumenEjercicios";
import Funciones, { FUNCIONES2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/FuncionesEjercicios";
import Estadistica, { ESTADISTICA2_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso2/EstadisticaEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["divisibilidad-y-numeros-enteros", "e2e-enteros", Enteros, ENTEROS2_EJERCICIOS],
  ["sistema-decimal-y-sexagesimal", "e2e-sexagesimal", Sexagesimal, SEXAGESIMAL_EJERCICIOS],
  ["las-fracciones", "e2e-fracciones", Fracciones, FRACCIONES2_EJERCICIOS],
  ["proporcionalidad-y-porcentajes", "e2e-proporcionalidad", Proporcionalidad, PROPORCIONALIDAD2_EJERCICIOS],
  ["algebra", "e2e-algebra", Algebra, ALGEBRA2_EJERCICIOS],
  ["ecuaciones", "e2e-ecuaciones", Ecuaciones, ECUACIONES2_EJERCICIOS],
  ["sistemas-de-ecuaciones", "e2e-sistemas", Sistemas, SISTEMAS2_EJERCICIOS],
  ["teorema-de-pitagoras-y-semejanza", "e2e-pitagoras", Pitagoras, PITAGORAS2_EJERCICIOS],
  ["cuerpos-geometricos", "e2e-cuerpos", Cuerpos, CUERPOS2_EJERCICIOS],
  ["medida-del-volumen", "e2e-volumen", Volumen, VOLUMEN2_EJERCICIOS],
  ["funciones", "e2e-funciones", Funciones, FUNCIONES2_EJERCICIOS],
  ["estadistica", "e2e-estadistica", Estadistica, ESTADISTICA2_EJERCICIOS],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de 2.º ESO", () => {
  it("los 12 temas del curso tienen ejercicios", () => {
    expect(SETS).toHaveLength(12);
  });

  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("matematicas-2-eso", moduleSlug);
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

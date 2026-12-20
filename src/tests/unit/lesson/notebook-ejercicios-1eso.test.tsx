import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Naturales, { NATURALES_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/NaturalesEjercicios";
import Potencias, { POTENCIAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/PotenciasEjercicios";
import Divisibilidad, { DIVISIBILIDAD_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/DivisibilidadEjercicios";
import Enteros, { ENTEROS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/EnterosEjercicios";
import Decimales, { DECIMALES_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/DecimalesEjercicios";
import Fracciones, { FRACCIONES_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/FraccionesEjercicios";
import Metrico, { METRICO_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/MetricoEjercicios";
import OpFracciones, { OPFRACCIONES_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/OpFraccionesEjercicios";
import Proporcionalidad, { PROPORCIONALIDAD_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/ProporcionalidadEjercicios";
import Algebra, { ALGEBRA_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/AlgebraEjercicios";
import RectasAngulos, { RECTAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/RectasAngulosEjercicios";
import Figuras, { FIGURAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/FigurasEjercicios";
import Areas, { AREAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/AreasEjercicios";
import Graficas, { GRAFICAS_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/GraficasEjercicios";
import Probabilidad, { PROBABILIDAD_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso1/ProbabilidadEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["numeros-naturales", "e1e-naturales", Naturales, NATURALES_EJERCICIOS],
  ["potencias-y-raices", "e1e-potencias", Potencias, POTENCIAS_EJERCICIOS],
  ["divisibilidad", "e1e-divisibilidad", Divisibilidad, DIVISIBILIDAD_EJERCICIOS],
  ["numeros-enteros", "e1e-enteros", Enteros, ENTEROS_EJERCICIOS],
  ["numeros-decimales", "e1e-decimales", Decimales, DECIMALES_EJERCICIOS],
  ["fracciones", "e1e-fracciones", Fracciones, FRACCIONES_EJERCICIOS],
  ["sistema-metrico-decimal", "e1e-metrico", Metrico, METRICO_EJERCICIOS],
  ["operaciones-con-fracciones", "e1e-opfracciones", OpFracciones, OPFRACCIONES_EJERCICIOS],
  ["proporcionalidad-y-porcentajes", "e1e-proporcionalidad", Proporcionalidad, PROPORCIONALIDAD_EJERCICIOS],
  ["algebra", "e1e-algebra", Algebra, ALGEBRA_EJERCICIOS],
  ["rectas-y-angulos", "e1e-rectas", RectasAngulos, RECTAS_EJERCICIOS],
  ["figuras-geometricas", "e1e-figuras", Figuras, FIGURAS_EJERCICIOS],
  ["areas-y-perimetros", "e1e-areas", Areas, AREAS_EJERCICIOS],
  ["tablas-y-graficas", "e1e-graficas", Graficas, GRAFICAS_EJERCICIOS],
  ["probabilidad", "e1e-probabilidad", Probabilidad, PROBABILIDAD_EJERCICIOS],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√]/;

describe("Ejercicios resueltos de 1.º ESO", () => {
  it("los 15 temas del curso tienen ejercicios", () => {
    expect(SETS).toHaveLength(15);
  });

  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("matematicas-1-eso", moduleSlug);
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

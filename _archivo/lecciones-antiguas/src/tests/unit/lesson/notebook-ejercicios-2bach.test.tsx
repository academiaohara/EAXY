import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Matrices, { MATRICES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/MatricesEjercicios";
import Determinantes, { DETERMINANTES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/DeterminantesEjercicios";
import Sistemas, { SISTEMAS2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/SistemasEjercicios";
import Vectores, { VECTORES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/VectoresEjercicios";
import RectasPlanos, { RECTASPLANOS2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/RectasPlanosEjercicios";
import Metrica, { METRICA2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/MetricaEjercicios";
import Limites, { LIMITES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/LimitesEjercicios";
import Derivadas, { DERIVADAS2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/DerivadasEjercicios";
import Representacion, { REPRESENTACION2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/RepresentacionEjercicios";
import Integrales, { INTEGRALES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/IntegralesEjercicios";
import Probabilidad, { PROBABILIDAD2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/ProbabilidadEjercicios";
import Distribuciones, { DISTRIBUCIONES2B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach2/DistribucionesEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["matrices", "e2b-matrices", Matrices, MATRICES2B_EJERCICIOS],
  ["determinantes", "e2b-determinantes", Determinantes, DETERMINANTES2B_EJERCICIOS],
  ["sistemas-de-ecuaciones", "e2b-sistemas", Sistemas, SISTEMAS2B_EJERCICIOS],
  ["vectores-en-el-espacio", "e2b-vectores", Vectores, VECTORES2B_EJERCICIOS],
  ["rectas-y-planos", "e2b-rectasplanos", RectasPlanos, RECTASPLANOS2B_EJERCICIOS],
  ["geometria-metrica", "e2b-metrica", Metrica, METRICA2B_EJERCICIOS],
  ["limites-y-continuidad", "e2b-limites", Limites, LIMITES2B_EJERCICIOS],
  ["derivadas", "e2b-derivadas", Derivadas, DERIVADAS2B_EJERCICIOS],
  ["representacion-de-funciones", "e2b-representacion", Representacion, REPRESENTACION2B_EJERCICIOS],
  ["integrales", "e2b-integrales", Integrales, INTEGRALES2B_EJERCICIOS],
  ["probabilidad-y-combinatoria", "e2b-probabilidad", Probabilidad, PROBABILIDAD2B_EJERCICIOS],
  ["distribuciones-de-probabilidad", "e2b-distribuciones", Distribuciones, DISTRIBUCIONES2B_EJERCICIOS],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de 2.º Bachillerato", () => {
  it("los 12 temas del curso tienen ejercicios", () => {
    expect(SETS).toHaveLength(12);
  });

  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("matematicas-2-bachillerato", moduleSlug);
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

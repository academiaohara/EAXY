import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Fracciones, { FRACCIONES3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/FraccionesEjercicios";
import Potencias, { POTENCIAS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/PotenciasEjercicios";
import Progresiones, { PROGRESIONES3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/ProgresionesEjercicios";
import Algebra, { ALGEBRA3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/AlgebraEjercicios";
import Ecuaciones, { ECUACIONES3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/EcuacionesEjercicios";
import Sistemas, { SISTEMAS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/SistemasEjercicios";
import Graficas, { GRAFICAS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/GraficasEjercicios";
import Lineales, { LINEALES3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/LinealesEjercicios";
import Metricos, { METRICOS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/MetricosEjercicios";
import Cuerpos, { CUERPOS3_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso3/CuerposEjercicios";


beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["fracciones-y-decimales", "e3e-fracciones", Fracciones, FRACCIONES3_EJERCICIOS],
  ["potencias-y-raices", "e3e-potencias", Potencias, POTENCIAS3_EJERCICIOS],
  ["progresiones", "e3e-progresiones", Progresiones, PROGRESIONES3_EJERCICIOS],
  ["lenguaje-algebraico", "e3e-algebra", Algebra, ALGEBRA3_EJERCICIOS],
  ["ecuaciones", "e3e-ecuaciones", Ecuaciones, ECUACIONES3_EJERCICIOS],
  ["sistemas-de-ecuaciones", "e3e-sistemas", Sistemas, SISTEMAS3_EJERCICIOS],
  ["funciones-y-graficas", "e3e-graficas", Graficas, GRAFICAS3_EJERCICIOS],
  ["funciones-lineales", "e3e-lineales", Lineales, LINEALES3_EJERCICIOS],
  ["problemas-metricos-en-el-plano", "e3e-metricos", Metricos, METRICOS3_EJERCICIOS],
  ["cuerpos-geometricos", "e3e-cuerpos", Cuerpos, CUERPOS3_EJERCICIOS],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de 3.º ESO", () => {
  it("los 10 temas del curso tienen ejercicios", () => {
    expect(SETS).toHaveLength(10);
  });

  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("matematicas-3-eso", moduleSlug);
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

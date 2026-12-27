import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import type { ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import Enteros, { ENTEROS4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/EnterosEjercicios";
import Decimales, { DECIMALES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/DecimalesEjercicios";
import Reales, { REALES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/RealesEjercicios";
import Aritmeticos, { ARITMETICOS4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/AritmeticosEjercicios";
import Expresiones, { EXPRESIONES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/ExpresionesEjercicios";
import Ecuaciones, { ECUACIONES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/EcuacionesEjercicios";
import Sistemas, { SISTEMAS4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/SistemasEjercicios";
import Funciones, { FUNCIONES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/FuncionesEjercicios";
import Lineales, { LINEALES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/LinealesEjercicios";
import Elementales, { ELEMENTALES4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/ElementalesEjercicios";
import Semejanza, { SEMEJANZA4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/SemejanzaEjercicios";
import Analitica, { ANALITICA4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/AnaliticaEjercicios";
import Estadistica, { ESTADISTICA4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/EstadisticaEjercicios";
import Probabilidad, { PROBABILIDAD4_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/eso4/ProbabilidadEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const SETS: [string, string, ComponentType, ExerciseSpec[]][] = [
  ["numeros-enteros-y-racionales", "e4e-enteros", Enteros, ENTEROS4_EJERCICIOS],
  ["numeros-decimales", "e4e-decimales", Decimales, DECIMALES4_EJERCICIOS],
  ["numeros-reales", "e4e-reales", Reales, REALES4_EJERCICIOS],
  ["problemas-aritmeticos", "e4e-aritmeticos", Aritmeticos, ARITMETICOS4_EJERCICIOS],
  ["expresiones-algebraicas", "e4e-expresiones", Expresiones, EXPRESIONES4_EJERCICIOS],
  ["ecuaciones-e-inecuaciones", "e4e-ecuaciones", Ecuaciones, ECUACIONES4_EJERCICIOS],
  ["sistemas-de-ecuaciones", "e4e-sistemas", Sistemas, SISTEMAS4_EJERCICIOS],
  ["funciones-caracteristicas", "e4e-funciones", Funciones, FUNCIONES4_EJERCICIOS],
  ["las-funciones-lineales", "e4e-lineales", Lineales, LINEALES4_EJERCICIOS],
  ["otras-funciones-elementales", "e4e-elementales", Elementales, ELEMENTALES4_EJERCICIOS],
  ["la-semejanza-aplicaciones", "e4e-semejanza", Semejanza, SEMEJANZA4_EJERCICIOS],
  ["geometria-analitica", "e4e-analitica", Analitica, ANALITICA4_EJERCICIOS],
  ["estadistica", "e4e-estadistica", Estadistica, ESTADISTICA4_EJERCICIOS],
  ["calculo-de-probabilidades", "e4e-probabilidad", Probabilidad, PROBABILIDAD4_EJERCICIOS],
];

/** Signos que la letra manuscrita no trae: en el texto a mano no pueden ir sueltos. */
const NO_HAND_GLYPH = /[≈≤≥≠⇒→⇔⁴⁵⁶⁷⁸⁹√′″]/;

describe("Ejercicios resueltos de 4.º ESO", () => {
  it("los 14 temas del curso tienen ejercicios", () => {
    expect(SETS).toHaveLength(14);
  });

  it.each(SETS)("%s: registrado, con su recuento y por niveles", (moduleSlug, id, _set, exercises) => {
    const set = exerciseSetFor("matematicas-4-eso", moduleSlug);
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

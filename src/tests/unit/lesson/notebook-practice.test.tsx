import { cleanup, render, screen } from "@testing-library/react";
import { createElement, type ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { PythagorasLesson } from "@/components/lesson/notebook/PythagorasLesson";
import { MatricesLesson } from "@/components/lesson/notebook/MatricesLesson";
import { DerivativesLesson } from "@/components/lesson/notebook/DerivativesLesson";
import { IntegralsLesson } from "@/components/lesson/notebook/IntegralsLesson";
import { notebookKey } from "@/components/lesson/notebook/state";

/**
 * Regla del formato libreta: en la hoja «Construye y comprueba» la respuesta
 * solo se alcanza manipulando el dibujo, nunca tecleando un número.
 */
const CHALLENGES: [string, string, ComponentType, number][] = [
  ["Pitágoras", "pythagoras", PythagorasLesson, 3],
  ["Matrices", "matrices", MatricesLesson, 4],
  ["Derivadas", "derivadas", DerivativesLesson, 4],
  ["Integrales", "integrales", IntegralsLesson, 5],
];

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("retos del cuaderno", () => {
  it.each(CHALLENGES)(
    "%s: el reto no tiene campos para teclear la respuesta",
    (_, lessonId, Lesson, page) => {
      localStorage.setItem(
        notebookKey(`reading:${lessonId}`),
        JSON.stringify({ page, spread: false }),
      );
      render(createElement(Lesson));
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getAllByRole("button").length).toBeGreaterThan(0);
    },
  );
});

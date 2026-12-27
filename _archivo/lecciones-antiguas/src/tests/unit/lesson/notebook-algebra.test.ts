import { beforeEach, describe, expect, it } from "vitest";
import { createElement } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MatricesLesson } from "@/components/lesson/notebook/MatricesLesson";
import { PythagorasLesson } from "@/components/lesson/notebook/PythagorasLesson";
import { mat, q, qText } from "@/components/lesson/anim/matrices";
import {
  applyRowOperation,
  checkMatrixChallenge,
  checkPythagorasChallenge,
  determinant2,
  matrixProduct2,
  pythagoras,
  validateMatricesState,
  validatePythagorasState,
} from "@/components/lesson/notebook/algebra";

describe("geometría del cuaderno", () => {
  it("conserva las áreas y la perpendicularidad con catetos extremos", () => {
    expect(pythagoras(3, 4)).toEqual({
      a: 3,
      b: 4,
      c: 5,
      areaA: 9,
      areaB: 16,
      areaC: 25,
    });
    const small = pythagoras(0.5, 12);
    expect(small.areaC).toBe(144.25);
    expect(small.c).toBeCloseTo(12.0104121495);
  });

  it("sanea geometría persistida antes de dibujarla", () => {
    const state = validatePythagorasState({
      a: -8,
      b: Infinity,
      challengeA: 50,
      challengeB: "7",
    });
    expect(state.a).toBe(0.5);
    expect(state.b).toBe(4);
    expect(state.challengeA).toBe(12);
    expect(state.challengeB).toBe(4);
    expect(validatePythagorasState(null).a).toBe(3);
  });

  it("comprueba la construcción por hipotenusa y área, sin aceptar un triángulo distinto", () => {
    expect(checkPythagorasChallenge(5, 12).correct).toBe(true);
    expect(checkPythagorasChallenge(12, 5).correct).toBe(true);
    expect(checkPythagorasChallenge(8, Math.sqrt(105)).correct).toBe(false);
    expect(checkPythagorasChallenge(3, 4).correct).toBe(false);
  });
});

describe("álgebra del cuaderno", () => {
  it("multiplica fila por columna incluso con signos y ceros", () => {
    expect(
      matrixProduct2(
        [
          [1, -2],
          [0, 3],
        ],
        [
          [4, 0],
          [-1, 2],
        ],
      ),
    ).toEqual([
      [6, -4],
      [-3, 6],
    ]);
    expect(
      determinant2([
        [1, 2],
        [2, 4],
      ]),
    ).toBe(0);
    expect(
      determinant2([
        [0, 1],
        [1, 0],
      ]),
    ).toBe(-1);
  });

  it("aplica a toda la fila ampliada operaciones equivalentes exactas", () => {
    const original = mat([
      [0, 2, 4],
      [1, 1, 3],
    ]);
    const swapped = applyRowOperation(original, {
      kind: "swap",
      target: 0,
      source: 1,
    })!;
    const scaled = applyRowOperation(swapped, {
      kind: "scale",
      target: 1,
      factor: 0.5,
    })!;
    const reduced = applyRowOperation(scaled, {
      kind: "add",
      target: 0,
      source: 1,
      factor: -1,
    })!;
    expect(reduced.map((row) => row.map(qText))).toEqual([
      ["1", "0", "1"],
      ["0", "1", "2"],
    ]);
    expect(original[0]![0]).toEqual(q(0));
  });

  it("rechaza operaciones que destruyen equivalencia o exceden el cálculo exacto", () => {
    const original = mat([
      [1, 2, 3],
      [2, 3, 4],
    ]);
    expect(
      applyRowOperation(original, { kind: "scale", target: 0, factor: 0 }),
    ).toBeNull();
    expect(
      applyRowOperation(original, {
        kind: "add",
        target: 0,
        source: 0,
        factor: 2,
      }),
    ).toBeNull();
    expect(
      applyRowOperation(original, { kind: "scale", target: 0, factor: NaN }),
    ).toBeNull();
    expect(
      applyRowOperation(
        mat([
          [1_000_000, 1, 1],
          [1, 1, 1],
        ]),
        { kind: "scale", target: 0, factor: 2 },
      ),
    ).toBeNull();
  });

  it("acepta distintas construcciones de área doble y verifica también el semieje", () => {
    expect(
      checkMatrixChallenge([
        [2, 0],
        [0, -1],
      ]).correct,
    ).toBe(true);
    expect(
      checkMatrixChallenge([
        [1, 0],
        [0, -2],
      ]).correct,
    ).toBe(true);
    expect(
      checkMatrixChallenge([
        [-1, 0],
        [0, 2],
      ]).correct,
    ).toBe(false);
    expect(
      checkMatrixChallenge([
        [1, 2],
        [1, 0],
      ]).correct,
    ).toBe(false);
    expect(
      checkMatrixChallenge([
        [2, 0],
        [0, 1],
      ]).correct,
    ).toBe(false);
    expect(
      checkMatrixChallenge([
        [2, 0],
        [0.01, -1],
      ]).correct,
    ).toBe(false);
    expect(
      checkMatrixChallenge([
        [2, 0],
        [0, -1.01],
      ]).correct,
    ).toBe(false);
  });

  it("restaura solo matrices finitas y un historial de Gauss válido", () => {
    const state = validateMatricesState({
      a: [
        [Infinity, 99],
        [null, -99],
      ],
      operations: [
        { kind: "scale", target: 0, factor: 0 },
        { kind: "swap", target: 0, source: 1 },
      ],
    });
    expect(state.a).toEqual([
      [1, 5],
      [0, -5],
    ]);
    expect(state.operations).toEqual([{ kind: "swap", target: 0, source: 1 }]);
    expect(validateMatricesState(null).basis).toEqual([
      [2, 1],
      [0, 1],
    ]);
  });
});

describe("manipulación accesible del cuaderno", () => {
  beforeEach(() => localStorage.clear());

  it("permite escribir una entrada negativa sin perder el signo mientras se edita", () => {
    render(createElement(MatricesLesson));
    const cell = screen.getByLabelText("A, fila 1, columna 1");
    fireEvent.change(cell, { target: { value: "-" } });
    expect(cell).toHaveValue("-");
    fireEvent.change(cell, { target: { value: "-3" } });
    fireEvent.blur(cell);
    expect(
      screen.getByRole("button", { name: "Seguir c11, valor −4" }),
    ).toBeInTheDocument();
  });

  it("mueve el cateto con el teclado en la misma precisión que el arrastre", () => {
    render(createElement(PythagorasLesson));
    fireEvent.keyDown(
      screen.getByRole("button", { name: "A: cambia el cateto a" }),
      { key: "ArrowRight" },
    );
    expect(screen.getByLabelText("Cateto a")).toHaveValue("3,1");
    expect(screen.getByLabelText("Cateto b")).toHaveValue("4");
  });

  it("mueve una columna con flechas normales y conserva la otra columna", () => {
    localStorage.setItem(
      "eaxy:notebook:v1:reading:matrices",
      JSON.stringify({ page: 3, spread: false }),
    );
    render(createElement(MatricesLesson));
    fireEvent.keyDown(
      screen.getByRole("button", { name: "u: primera columna" }),
      { key: "ArrowRight" },
    );
    expect(screen.getByLabelText("M, fila 1, columna 1")).toHaveValue("2,25");
    expect(screen.getByLabelText("M, fila 1, columna 2")).toHaveValue("1");
  });

  it("no confunde una transformación pequeña e invertible con una pérdida de dimensión", () => {
    localStorage.setItem(
      "eaxy:notebook:v1:reading:matrices",
      JSON.stringify({ page: 3, spread: false }),
    );
    localStorage.setItem(
      "eaxy:notebook:v1:matrices",
      JSON.stringify({
        basis: [
          [0.01, 0],
          [0, 0.01],
        ],
      }),
    );
    render(createElement(MatricesLesson));
    expect(
      screen.queryByText(/se pierde una dimensión/),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/El determinante positivo conserva la orientación/),
    ).toBeInTheDocument();
  });

  it("resuelve Gauss con operaciones accesibles y persiste todo el historial", () => {
    localStorage.setItem(
      "eaxy:notebook:v1:reading:matrices",
      JSON.stringify({ page: 2, spread: false }),
    );
    render(createElement(MatricesLesson));
    fireEvent.click(
      screen.getByRole("button", { name: "Intercambiar filas F₁ ↔ F₂" }),
    );
    const factor = screen.getByLabelText("Factor k");
    fireEvent.change(factor, { target: { value: "0.5" } });
    fireEvent.blur(factor);
    fireEvent.click(screen.getByRole("button", { name: "F2 ← k · F2" }));
    fireEvent.change(screen.getByLabelText("Fila que cambia"), {
      target: { value: "0" },
    });
    fireEvent.change(factor, { target: { value: "-1" } });
    fireEvent.blur(factor);
    fireEvent.click(screen.getByRole("button", { name: "F1 ← F1 + k · F2" }));
    expect(screen.getByRole("status")).toHaveTextContent("x = 1 e y = 2");
    expect(
      JSON.parse(localStorage.getItem("eaxy:notebook:v1:matrices")!).operations,
    ).toHaveLength(3);
    fireEvent.change(factor, { target: { value: "0.001" } });
    fireEvent.blur(factor);
    expect(screen.getByRole("status")).toHaveTextContent("hasta dos decimales");
    expect(factor).toHaveValue("-1");
  });
});

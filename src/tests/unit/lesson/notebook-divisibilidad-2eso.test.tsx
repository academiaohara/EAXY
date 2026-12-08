import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01, { checkDivisors, divisors } from "@/components/lesson/notebook/eso2/E01Divisibilidad";
import E02, { checkDigits } from "@/components/lesson/notebook/eso2/E02Criterios";
import E03, { checkFactor, powers, replay } from "@/components/lesson/notebook/eso2/E03FactoresPrimos";
import E04, { checkLcm, valueOf } from "@/components/lesson/notebook/eso2/E04Mcm";
import E05, { checkTiles } from "@/components/lesson/notebook/eso2/E05Mcd";
import E06, { checkSigns, TARGET_SIGNS } from "@/components/lesson/notebook/eso2/E06SumaRestaEnteros";
import E07, { blocks, checkSignsProduct } from "@/components/lesson/notebook/eso2/E07MultDivEnteros";
import E08, { checkSimplify, pickDen, pickNum } from "@/components/lesson/notebook/eso2/E08Potencias";
import E09, { checkRoots } from "@/components/lesson/notebook/eso2/E09Raices";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · Divisibilidad y números enteros", () => {
  it("las nueve lecciones del tema abren su libreta", () => {
    const slugs = ["divisibilidad", "criterios-divisibilidad", "factores-primos", "minimo-comun-multiplo", "maximo-comun-divisor", "suma-resta-enteros", "multiplicacion-division-enteros", "operaciones-potencias", "raices-cuadradas"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-2eso`)).toBe(`n2e-0${i + 1}`));
  });

  it("divisores y criterios", () => {
    expect(divisors(36)).toEqual([1, 2, 3, 4, 6, 9, 12, 18, 36]);
    expect(checkDivisors(Array.from({ length: 36 }, (_, i) => 36 % (i + 1) === 0)).ok).toBe(true);
    expect(checkDivisors(Array.from({ length: 36 }, (_, i) => i === 4)).message).toMatch(/5 no es divisor/);
    expect(checkDigits(8, 8).ok).toBe(true);
    expect(checkDigits(8, 7).message).toMatch(/impar/);
    expect(checkDigits(2, 2).message).toMatch(/múltiplo de 11/);
  });

  it("primos, m.c.m. y m.c.d.", () => {
    expect(replay(1260, [2, 2, 3, 3, 5, 7]).left).toBe(1);
    expect(replay(1260, [7, 7]).steps).toEqual([7]);
    expect(powers([2, 3, 2, 5, 3, 7])).toBe("2² · 3² · 5 · 7");
    expect(checkFactor([2, 2, 3, 3, 5, 7]).ok).toBe(true);
    expect(checkFactor([2, 2]).message).toMatch(/315/);
    expect(valueOf([3, 2, 1, 0])).toBe(360);
    expect(checkLcm([3, 2, 1, 0]).ok).toBe(true);
    expect(checkLcm([2, 2, 1, 0]).message).toMatch(/no es múltiplo de 40/);
    expect(checkLcm([3, 3, 1, 0]).message).toMatch(/no el menor/);
    expect(checkTiles(12).ok).toBe(true);
    expect(checkTiles(6).message).toMatch(/más grandes/);
    expect(checkTiles(10).message).toMatch(/84 cm/);
  });

  it("enteros", () => {
    expect(checkSigns(TARGET_SIGNS).ok).toBe(true);
    expect(checkSigns([1, 1, -1, 1, -1, 1]).message).toMatch(/cambiar de signo/);
    expect(blocks([1, 1, 1, -1, 1]).total).toBe(14);
    expect(checkSignsProduct([-1, -1, 1, 1, -1]).ok).toBe(true);
    expect(checkSignsProduct([1, 1, 1, 1, 1]).message).toMatch(/−6/);
  });

  it("potencias y raíces", () => {
    let s = { num: Array.from({ length: 4 }, () => ({ b: 6, gone: false })), den: [2, 2, 2, 2, 3, 3].map((b) => ({ b, gone: false })), sel: null as number | null, checked: false };
    for (let k = 0; k < 4; k++) s = pickNum(s, s.num.findIndex((c) => c.b === 6));
    for (let j = 0; j < 6; j++) {
      const b = s.den[j]!.b;
      s = pickNum(s, s.num.findIndex((c) => c.b === b && !c.gone));
      s = pickDen(s, j);
    }
    expect(checkSimplify(s).ok).toBe(true);
    expect(checkRoots([4.5, 7.5, 9.5]).ok).toBe(true);
    expect(checkRoots([4.5, 7, 9.5]).message).toMatch(/justo en el 7/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n2e-01", E01, 4],
      ["n2e-02", E02, 5],
      ["n2e-04", E04, 3],
      ["n2e-05", E05, 3],
      ["n2e-06", E06, 4],
      ["n2e-07", E07, 4],
      ["n2e-08", E08, 4],
      ["n2e-09", E09, 4],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n2e-01", 4);
    render(<E01 />);
    for (let k = 0; k < 4; k++) fireEvent.keyDown(screen.getByRole("button", { name: /^Fichas por fila/ }), { key: "ArrowLeft" });
    expect(screen.getByRole("button", { name: "Fichas por fila: 1" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Anotar este rectángulo" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Los 2 divisores anotados son correctos/)).toBeInTheDocument();
    cleanup();
    openAt("n2e-03", 4);
    render(<E03 />);
    for (const p of [2, 2, 3, 3, 5, 7]) fireEvent.click(screen.getByRole("button", { name: `Dividir entre ${p}` }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido: 1 260 = 2² · 3² · 5 · 7/)).toBeInTheDocument();
  });
});

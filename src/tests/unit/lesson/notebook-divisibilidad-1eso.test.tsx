import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N07, { checkDivisors, foundPairs, pairFor } from "@/components/lesson/notebook/naturales-1eso/N07Divisibilidad";
import N08, { checkDigits } from "@/components/lesson/notebook/naturales-1eso/N08Criterios";
import N09, { powerForm, remaining, tryPrime } from "@/components/lesson/notebook/naturales-1eso/N09FactoresPrimos";
import N10, { checkLighthouses } from "@/components/lesson/notebook/naturales-1eso/N10MinimoComunMultiplo";
import N11, { checkCut } from "@/components/lesson/notebook/naturales-1eso/N11MaximoComunDivisor";
import { gcd, lcm } from "@/components/lesson/notebook/naturales-1eso/shared";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Divisibilidad", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("divisibilidad")).toBe("n1e-07");
    expect(notebookTopicForLesson("criterios-divisibilidad")).toBe("n1e-08");
    expect(notebookTopicForLesson("factores-primos")).toBe("n1e-09");
    expect(notebookTopicForLesson("minimo-comun-multiplo")).toBe("n1e-10");
    expect(notebookTopicForLesson("maximo-comun-divisor")).toBe("n1e-11");
  });

  it("divisores de 30 por parejas", () => {
    expect(pairFor(4)).toBeNull();
    expect(pairFor(6)).toBe(5);
    expect(foundPairs([1, 2, 10, 6])).toEqual([1, 2, 3, 5]);
    expect(checkDivisors([1, 2, 10, 6])?.ok).toBe(true);
    expect(checkDivisors([1, 2, 3])).toBeNull();
  });

  it("criterios: 73ab divisible entre 4 y 9", () => {
    for (const [a, b] of [[0, 8], [4, 4], [8, 0]]) expect(checkDigits(a!, b!).ok).toBe(true);
    expect(checkDigits(1, 7).message).toMatch(/no es múltiplo de 4/);
    expect(checkDigits(1, 2).message).toMatch(/no es múltiplo de 9/);
    expect(checkDigits(1, 1).message).toMatch(/los dos criterios/);
  });

  it("factores primos de 84", () => {
    expect(tryPrime([], 2)).toBeNull();
    expect(tryPrime([2, 2], 2)).toMatch(/no es divisible entre 2/);
    expect(remaining([2, 2, 3, 7])).toBe(1);
    expect(powerForm([7, 2, 3, 2])).toBe(String.raw`2^{2} \cdot 3 \cdot 7`);
  });

  it("m.c.m. y m.c.d.", () => {
    expect(lcm(4, 6)).toBe(12);
    expect(lcm(6, 8)).toBe(24);
    expect(gcd(24, 36)).toBe(12);
    expect(checkLighthouses(24).ok).toBe(true);
    expect(checkLighthouses(48).message).toMatch(/antes/);
    expect(checkLighthouses(18).message).toMatch(/solo destella A/);
    expect(checkCut(6).ok).toBe(true);
    expect(checkCut(3).message).toMatch(/más largos/);
    expect(checkCut(4).message).toMatch(/18 y 2 cm en la de 30/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-08", N08],
      ["n1e-10", N10],
      ["n1e-11", N11],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-07", 3);
    render(<N07 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(screen.getByRole("button", { name: "Anotar rectángulo" })).toBeDisabled();
    cleanup();
    openAt("n1e-09", 3);
    render(<N09 />);
    fireEvent.click(screen.getByRole("button", { name: "Dividir entre 5" }));
    expect(screen.getByText(/84 no es divisible entre 5/)).toBeInTheDocument();
    for (const p of [2, 2, 3, 7]) fireEvent.click(screen.getByRole("button", { name: `Dividir entre ${p}` }));
    expect(screen.getByText(/Conseguido: 84 = 2² · 3 · 7/)).toBeInTheDocument();
  });
});

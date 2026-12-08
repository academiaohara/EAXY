import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N29, { checkCommon } from "@/components/lesson/notebook/naturales-1eso/N29ComunDenominador";
import N30, { checkSum } from "@/components/lesson/notebook/naturales-1eso/N30SumaRestaFracciones";
import N31, { checkHalf } from "@/components/lesson/notebook/naturales-1eso/N31MultDivFracciones";
import N32, { checkTrip } from "@/components/lesson/notebook/naturales-1eso/N32ProblemasFracciones";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Operaciones con fracciones", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("operaciones-fracciones-comun-denominador")).toBe("n1e-29");
    expect(notebookTopicForLesson("operaciones-fracciones-suma-resta")).toBe("n1e-30");
    expect(notebookTopicForLesson("operaciones-fracciones-multiplicacion-division")).toBe("n1e-31");
    expect(notebookTopicForLesson("operaciones-fracciones-problemas")).toBe("n1e-32");
  });

  it("común denominador de 1/4 y 1/6", () => {
    expect(checkCommon(12).ok).toBe(true);
    expect(checkCommon(24).message).toMatch(/menor/);
    expect(checkCommon(8).message).toMatch(/1\/6/);
    expect(checkCommon(5).message).toMatch(/ni 1\/4 ni 1\/6/);
  });

  it("1/2 + 1/3 = 5/6", () => {
    expect(checkSum(6, 5).ok).toBe(true);
    expect(checkSum(12, 10).ok).toBe(true);
    expect(checkSum(5, 2).message).toMatch(/no vale/);
    expect(checkSum(6, 4).message).toMatch(/corto/);
  });

  it("producto que vale 1/2", () => {
    expect(checkHalf(3, 2).ok).toBe(true);
    expect(checkHalf(2, 3).ok).toBe(true);
    expect(checkHalf(2, 2).message).toMatch(/faltan 2/);
  });

  it("el camino en tres días", () => {
    expect(checkTrip(4, 7).ok).toBe(true);
    expect(checkTrip(4, 9).message).toMatch(/no es 1\/2 del total/);
    expect(checkTrip(2, 7).message).toMatch(/4\/10/);
    expect(checkTrip(4, 8).message).toMatch(/3\/10/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-29", N29],
      ["n1e-30", N30],
      ["n1e-31", N31],
      ["n1e-32", N32],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-29", 3);
    render(<N29 />);
    for (let i = 0; i < 7; i++) fireEvent.click(screen.getByRole("button", { name: "Un trozo más" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido/)).toBeInTheDocument();
  });
});

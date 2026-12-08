import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E17, { checkIrreducible } from "@/components/lesson/notebook/eso2/E17Equivalentes";
import E18, { checkCake } from "@/components/lesson/notebook/eso2/E18SumaRestaFracciones";
import E19, { checkCancel, pickBottom, pickTop } from "@/components/lesson/notebook/eso2/E19MultFracciones";
import E20, { checkPiece } from "@/components/lesson/notebook/eso2/E20DivFracciones";
import E21, { checkParens, evaluate, OPS, VALS, withParens } from "@/components/lesson/notebook/eso2/E21Combinadas";
import E22, { checkReservoir } from "@/components/lesson/notebook/eso2/E22ProblemasFracciones";
import E23, { checkSquare } from "@/components/lesson/notebook/eso2/E23PotenciasFracciones";
import { show } from "@/components/lesson/notebook/eso2/frac";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · Las fracciones", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    const slugs = ["fracciones-equivalentes", "suma-resta-fracciones", "multiplicacion-fracciones", "division-fracciones", "operaciones-combinadas-fracciones", "problemas-fracciones", "fracciones-potencias"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-2eso`)).toBe(`n2e-${17 + i}`));
  });

  it("equivalentes, tarta y división", () => {
    expect(checkIrreducible(3, 5).ok).toBe(true);
    expect(checkIrreducible(9, 15).message).toMatch(/entre 3/);
    const cake = (n: number, k: number) => Array.from({ length: n }, (_, i) => i < k);
    expect(checkCake(12, cake(12, 7)).ok).toBe(true);
    expect(checkCake(24, cake(24, 14)).ok).toBe(true);
    expect(checkCake(8, cake(8, 3)).message).toMatch(/1\/3/);
    expect(checkCake(12, cake(12, 5)).message).toMatch(/4 \+ 3/);
    expect(checkPiece(3).ok).toBe(true);
    expect(checkPiece(5).message).toMatch(/sobra/);
    expect(checkPiece(6).message).toMatch(/son 3/);
  });

  it("tachar factores", () => {
    let s = { top: [2, 7, 5, 5].map((p) => ({ p, gone: false })), bottom: [3, 5, 3, 7].map((p) => ({ p, gone: false })), sel: null as number | null, checked: false };
    expect(checkCancel(s).ok).toBe(false);
    s = pickBottom(pickTop(s, 1), 3);
    s = pickBottom(pickTop(s, 2), 1);
    expect(checkCancel(s).ok).toBe(true);
  });

  it("paréntesis", () => {
    expect(show(evaluate(VALS, OPS))).toBe("7/10");
    expect(show(withParens(VALS, OPS, 2, 3))).toBe("5/6");
    expect(checkParens(0, 1).ok).toBe(true);
    expect(checkParens(null, null).message).toMatch(/7\/10/);
  });

  it("embalse y potencia", () => {
    expect(checkReservoir([16, 4]).ok).toBe(true);
    expect(checkReservoir([12, 4]).message).toMatch(/4\/7/);
    expect(checkSquare(9, 9).ok).toBe(true);
    expect(checkSquare(8, 8).message).toMatch(/2\/3\)², no \(3\/4\)²/);
    expect(checkSquare(8, 6).message).toMatch(/rectángulo/);
    expect(checkSquare(6, 6).message).toMatch(/1\/2/);
  });

  it("las hojas de explicación se dibujan", () => {
    for (const [id, Lesson] of [
      ["n2e-17", E17],
      ["n2e-18", E18],
      ["n2e-19", E19],
      ["n2e-20", E20],
      ["n2e-21", E21],
      ["n2e-22", E22],
      ["n2e-23", E23],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        expect(container.querySelector("svg.nb-graph")).not.toBeNull();
        cleanup();
      }
    }
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n2e-18", E18, 3],
      ["n2e-19", E19, 3],
      ["n2e-20", E20, 3],
      ["n2e-21", E21, 3],
      ["n2e-22", E22, 3],
      ["n2e-23", E23, 3],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n2e-17", 3);
    render(<E17 />);
    for (const p of [2, 2, 3]) fireEvent.click(screen.getByRole("button", { name: `Dividir entre ${p}` }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido: 3\/5/)).toBeInTheDocument();
  });
});

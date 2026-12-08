import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E33, { applyBalanceOp, balanceEqText, checkEquationBalance, START_33, type BalanceSnap } from "@/components/lesson/notebook/eso2/E33Ecuaciones";
import E34, { checkLinearResolution } from "@/components/lesson/notebook/eso2/E34ResolucionEcuaciones";
import E35, { checkDenominators } from "@/components/lesson/notebook/eso2/E35EcuacionesDenominadores";
import E36, { checkParcel } from "@/components/lesson/notebook/eso2/E36ProblemasEcuaciones";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 06 Ecuaciones", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ecuaciones-2eso")).toBe("n2e-33");
    expect(notebookTopicForLesson("resolucion-ecuaciones-2eso")).toBe("n2e-34");
    expect(notebookTopicForLesson("ecuaciones-denominadores-2eso")).toBe("n2e-35");
    expect(notebookTopicForLesson("problemas-ecuaciones-2eso")).toBe("n2e-36");
  });

  it("validadores puros de los cuatro retos", () => {
    expect(checkEquationBalance(START_33).ok).toBe(false);
    expect(checkEquationBalance(START_33).message).toMatch(/globos/);
    expect(checkEquationBalance({ l: { x: 3, u: 0, g: 0 }, r: { x: 0, u: 12, g: 0 } }).message).toMatch(/grupos iguales/);
    expect(checkEquationBalance({ l: { x: 1, u: 0, g: 0 }, r: { x: 0, u: 4, g: 0 } }).ok).toBe(true);
    let snap: BalanceSnap = START_33;
    for (const op of ["put", "put", "put", "put", "share"] as const) {
      const r = applyBalanceOp(snap, op);
      if ("error" in r) throw new Error(r.error);
      snap = r.snap;
    }
    expect(balanceEqText(snap)).toBe("x = 4");
    expect(applyBalanceOp(START_33, "share")).toHaveProperty("error");

    expect(checkLinearResolution({ expanded: true, lx: 1, lu: 0, rx: 0, ru: 3 }).ok).toBe(true);
    expect(checkLinearResolution({ expanded: false, lx: 3, lu: 1, rx: 1, ru: 9 }).message).toMatch(/paréntesis/);
    expect(checkLinearResolution({ expanded: true, lx: 3, lu: 3, rx: 1, ru: 9 }).message).toMatch(/dos miembros/);
    expect(checkLinearResolution({ expanded: true, lx: 2, lu: 3, rx: 0, ru: 9 }).message).toMatch(/unidades/);
    expect(checkLinearResolution({ expanded: true, lx: 2, lu: 0, rx: 0, ru: 6 }).message).toMatch(/Divide/);

    expect(checkDenominators(12, 12).ok).toBe(true);
    expect(checkDenominators(1, 12).message).toMatch(/múltiplo de 4 y de 6/);
    expect(checkDenominators(6, 12).message).toMatch(/no es múltiplo de 4/);
    expect(checkDenominators(8, 12).message).toMatch(/no es múltiplo de 6/);
    expect(checkDenominators(12, 8).message).toMatch(/2\/3/);

    expect(checkParcel(10, 30).ok).toBe(true);
    expect(checkParcel(8, 16).message).toMatch(/triple/);
    expect(checkParcel(8, 24).message).toMatch(/64 m/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-33", E33],
      ["n2e-34", E34],
      ["n2e-35", E35],
      ["n2e-36", E36],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    openAt("n2e-33", 3);
    render(<E33 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });

  it("E34 permite resolver 3(x + 1) = x + 9 manipulando las operaciones paso a paso", () => {
    openAt("n2e-34", 3);
    render(<E34 />);
    fireEvent.click(screen.getByRole("button", { name: "Quitar paréntesis (×3)" }));
    fireEvent.click(screen.getByRole("button", { name: "Quitar una x de ambos lados" }));
    fireEvent.click(screen.getByRole("button", { name: "Quitar 1 unidad de ambos lados" }));
    fireEvent.click(screen.getByRole("button", { name: "Quitar 1 unidad de ambos lados" }));
    fireEvent.click(screen.getByRole("button", { name: "Quitar 1 unidad de ambos lados" }));
    fireEvent.click(screen.getByRole("button", { name: "Dividir ambos lados entre las x" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});

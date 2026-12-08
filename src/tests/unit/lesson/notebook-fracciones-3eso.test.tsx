import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T01, { checkRationalLine } from "@/components/lesson/notebook/eso3/T01RacionalesEquivalentes";
import T02, { checkSumJumps } from "@/components/lesson/notebook/eso3/T02SumaRestaFracciones";
import T03, {
  checkSignedProduct,
  pickBottomFactor,
  pickTopFactor,
  toggleProductSign,
  type ProductState,
} from "@/components/lesson/notebook/eso3/T03MultFracciones";
import T04, { checkDivisionLine } from "@/components/lesson/notebook/eso3/T04DivFracciones";
import T05, { checkPowersLine } from "@/components/lesson/notebook/eso3/T05FraccionesPotencias";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 01 Fracciones y decimales (lecciones 1–5)", () => {
  it("las cinco primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("racionales-equivalentes-3eso")).toBe("n3e-01");
    expect(notebookTopicForLesson("suma-resta-fracciones-3eso")).toBe("n3e-02");
    expect(notebookTopicForLesson("multiplicacion-fracciones-3eso")).toBe("n3e-03");
    expect(notebookTopicForLesson("division-fracciones-3eso")).toBe("n3e-04");
    expect(notebookTopicForLesson("fracciones-potencias-3eso")).toBe("n3e-05");
  });

  it("validador puro T01: racionales en doceavos", () => {
    expect(checkRationalLine(-9, -4, 10).ok).toBe(true);
    expect(checkRationalLine(-3, -4, 10).ok).toBe(false);
    expect(checkRationalLine(-3, -4, 10).message).toMatch(/−9\/12/);
    expect(checkRationalLine(-9, 2, 10).message).toMatch(/−4\/12/);
    expect(checkRationalLine(-9, -4, 5).message).toMatch(/10\/12/);
  });

  it("validador puro T02: suma y resta encadenada en la recta", () => {
    expect(checkSumJumps(6, -10, 3).ok).toBe(true);
    expect(checkSumJumps(3, -10, 3).ok).toBe(false);
    expect(checkSumJumps(3, -10, 3).message).toMatch(/\+6\/12/);
    expect(checkSumJumps(6, -4, 3).message).toMatch(/−4\/12/);
    expect(checkSumJumps(6, -10, 4).message).toMatch(/\+3\/12/);
  });

  it("validador puro T03: simplificar factores y signo del producto", () => {
    let s: ProductState = {
      top: [2, 5, 2, 2, 3].map((p) => ({ p, gone: false })),
      bottom: [3, 3, 5, 5].map((p) => ({ p, gone: false })),
      sel: null,
      sign: 1,
      checked: false,
    };
    expect(checkSignedProduct(s).ok).toBe(false);
    expect(checkSignedProduct(s).message).toMatch(/signo/);
    s = toggleProductSign(s);
    expect(checkSignedProduct(s).ok).toBe(false);
    expect(checkSignedProduct(s).message).toMatch(/tachar/);
    // Tacha 5 (top[1], bottom[2]) y 3 (top[4], bottom[0])
    s = pickBottomFactor(pickTopFactor(s, 1), 2);
    s = pickBottomFactor(pickTopFactor(s, 4), 0);
    expect(checkSignedProduct(s).ok).toBe(true);
    expect(checkSignedProduct(s).message).toMatch(/−8\/15/);
  });

  it("validador puro T04: división con signos en la recta", () => {
    expect(checkDivisionLine(3, -6).ok).toBe(true);
    expect(checkDivisionLine(-2, -6).ok).toBe(false);
    expect(checkDivisionLine(-2, -6).message).toMatch(/positivo/);
    expect(checkDivisionLine(2, -6).message).toMatch(/3\/4/);
    expect(checkDivisionLine(3, 2).message).toMatch(/negativo/);
    expect(checkDivisionLine(3, -4).message).toMatch(/−3\/2/);
  });

  it("validador puro T05: potencias con signos y regla del cociente", () => {
    expect(checkPowersLine(9, -2).ok).toBe(true);
    expect(checkPowersLine(-9, -2).ok).toBe(false);
    expect(checkPowersLine(-9, -2).message).toMatch(/positiva/);
    expect(checkPowersLine(6, -2).message).toMatch(/9\/16/);
    expect(checkPowersLine(9, 2).message).toMatch(/negativo/);
    expect(checkPowersLine(9, -4).message).toMatch(/−1\/8/);
  });

  it("las cinco hojas de reto carecen de textbox y muestran «Comprobar construcción»", () => {
    for (const [id, Lesson] of [
      ["n3e-01", T01],
      ["n3e-02", T02],
      ["n3e-03", T03],
      ["n3e-04", T04],
      ["n3e-05", T05],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const checkBtn = screen.getByRole("button", { name: "Comprobar construcción" });
      expect(checkBtn).toBeInTheDocument();
      fireEvent.click(checkBtn);
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("el reto T03 se resuelve manipulando signo y fichas sin escribir", () => {
    openAt("n3e-03", 3);
    render(<T03 />);
    fireEvent.click(screen.getByRole("button", { name: "Signo del producto: +" }));
    fireEvent.click(screen.getByRole("button", { name: "Arriba 5" }));
    fireEvent.click(screen.getAllByRole("button", { name: "Abajo 5" })[0]!);
    fireEvent.click(screen.getByRole("button", { name: "Arriba 3" }));
    fireEvent.click(screen.getAllByRole("button", { name: "Abajo 3" })[0]!);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A05, {
  checkSimplificarOperador,
  INITIAL_SIMPLIFICAR_OPERADOR,
  pickBottomChip,
  pickTopChip,
} from "@/components/lesson/notebook/eso4a/A05SimplificarOperador";
import A06, { checkOperacionCombinada } from "@/components/lesson/notebook/eso4a/A06OperacionesFracciones";
import A07, { checkPotenciasRecta } from "@/components/lesson/notebook/eso4a/A07PotenciasExpEntero";
import A08, { checkPostePintado } from "@/components/lesson/notebook/eso4a/A08ProblemasFracciones";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 01 Números enteros y racionales (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("simplificar-equivalentes-operador-4eso")).toBe("n4a-05");
    expect(notebookTopicForLesson("operaciones-fracciones-4eso")).toBe("n4a-06");
    expect(notebookTopicForLesson("potencias-exponente-entero-4eso")).toBe("n4a-07");
    expect(notebookTopicForLesson("problemas-fracciones-4eso")).toBe("n4a-08");
  });

  it("validador puro A05: simplificación 12/28 y operador sobre 2 380 €", () => {
    let s = INITIAL_SIMPLIFICAR_OPERADOR;
    expect(checkSimplificarOperador(s).ok).toBe(false);
    expect(checkSimplificarOperador(s).message).toMatch(/3\/7/);
    // Cancelamos los dos factores 2
    s = pickBottomChip(pickTopChip(s, 0), 0);
    s = pickBottomChip(pickTopChip(s, 1), 1);
    expect(checkSimplificarOperador(s).ok).toBe(false);
    expect(checkSimplificarOperador(s).message).toMatch(/1[\s\u202f]020/);
    expect(checkSimplificarOperador({ ...s, gasto: 1360 }).message).toMatch(/lo que queda/);
    expect(checkSimplificarOperador({ ...s, gasto: 1020, resto: 1000 }).message).toMatch(/1[\s\u202f]360/);
    expect(checkSimplificarOperador({ ...s, gasto: 1020, resto: 1360 }).ok).toBe(true);
  });

  it("validador puro A06: operación combinada en doceavos", () => {
    expect(checkOperacionCombinada(-8, 10).ok).toBe(true);
    expect(checkOperacionCombinada(8, 10).ok).toBe(false);
    expect(checkOperacionCombinada(8, 10).message).toMatch(/negativo/);
    expect(checkOperacionCombinada(-4, 10).message).toMatch(/−8\/12/);
    expect(checkOperacionCombinada(-8, -6).message).toMatch(/restar un negativo/);
    expect(checkOperacionCombinada(-8, 4).message).toMatch(/10\/12/);
  });

  it("validador puro A07: potencias de exponente entero en dieciseisavos", () => {
    expect(checkPotenciasRecta(-2, 9, 8).ok).toBe(true);
    expect(checkPotenciasRecta(2, 9, 8).ok).toBe(false);
    expect(checkPotenciasRecta(2, 9, 8).message).toMatch(/negativo/);
    expect(checkPotenciasRecta(-4, 9, 8).message).toMatch(/−2\/16/);
    expect(checkPotenciasRecta(-2, -9, 8).message).toMatch(/no la hace negativa/);
    expect(checkPotenciasRecta(-2, 6, 8).message).toMatch(/9\/16/);
    expect(checkPotenciasRecta(-2, 9, 4).message).toMatch(/8\/16/);
  });

  it("validador puro A08: poste pintado en tres tramos y longitud total", () => {
    expect(checkPostePintado(3, 6, 5).ok).toBe(true);
    expect(checkPostePintado(2, 6, 5).ok).toBe(false);
    expect(checkPostePintado(2, 6, 5).message).toMatch(/3\/8/);
    expect(checkPostePintado(3, 8, 5).message).toMatch(/3\/5 de esos 5\/8/);
    expect(checkPostePintado(3, 5, 5).message).toMatch(/6\/8/);
    expect(checkPostePintado(3, 6, 4).message).toMatch(/5 m/);
  });

  it("las cuatro hojas de reto carecen de textbox y muestran «Comprobar construcción»", () => {
    for (const [id, Lesson] of [
      ["n4a-05", A05],
      ["n4a-06", A06],
      ["n4a-07", A07],
      ["n4a-08", A08],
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
});

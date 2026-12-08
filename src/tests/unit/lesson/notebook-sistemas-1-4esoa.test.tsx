import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A49, { checkLinearEquationLine } from "@/components/lesson/notebook/eso4a/A49EcuacionesLinealesDos";
import A50, { checkSystemIntersection4Eso } from "@/components/lesson/notebook/eso4a/A50SistemasGrafica";
import A51, { checkSubstitution4Eso } from "@/components/lesson/notebook/eso4a/A51MetodoSustitucion";
import A52, { checkEqualization4Eso } from "@/components/lesson/notebook/eso4a/A52MetodoIgualacion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 07 Sistemas de ecuaciones (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ecuaciones-lineales-dos-incognitas-4eso")).toBe("n4a-49");
    expect(notebookTopicForLesson("sistemas-lineales-grafica-4eso")).toBe("n4a-50");
    expect(notebookTopicForLesson("metodo-sustitucion-4eso")).toBe("n4a-51");
    expect(notebookTopicForLesson("metodo-igualacion-4eso")).toBe("n4a-52");
  });

  it("validador puro A49: dos puntos enteros distintos sobre 3x + y = 5", () => {
    expect(checkLinearEquationLine(0, 5, 1, 2).ok).toBe(true);
    expect(checkLinearEquationLine(2, -1, 3, -4).ok).toBe(true);
    expect(checkLinearEquationLine(1, 2, 1, 2).ok).toBe(false);
    expect(checkLinearEquationLine(1, 2, 1, 2).message).toMatch(/coinciden/);
    expect(checkLinearEquationLine(0, 1, 1, 2).ok).toBe(false);
    expect(checkLinearEquationLine(0, 1, 1, 2).message).toMatch(/A\(0, 1\)/);
    expect(checkLinearEquationLine(0, 5, 2, 2).ok).toBe(false);
    expect(checkLinearEquationLine(0, 5, 2, 2).message).toMatch(/B\(2, 2\)/);
  });

  it("validador puro A50: punto de corte (1, 3) de 2x + y = 5 y x + y = 4", () => {
    expect(checkSystemIntersection4Eso(1, 3).ok).toBe(true);
    expect(checkSystemIntersection4Eso(0, 0).ok).toBe(false);
    expect(checkSystemIntersection4Eso(0, 0).message).toMatch(/cruce/);
    expect(checkSystemIntersection4Eso(2, 2).ok).toBe(false);
    expect(checkSystemIntersection4Eso(2, 2).message).toMatch(/cumple x \+ y = 4/);
    expect(checkSystemIntersection4Eso(2, 1).ok).toBe(false);
    expect(checkSystemIntersection4Eso(2, 1).message).toMatch(/cumple 2x \+ y = 5/);
  });

  it("validador puro A51: sustitución en 2x − 3y = 9 y 3x − y = 10", () => {
    expect(checkSubstitution4Eso(3, -1).ok).toBe(true);
    expect(checkSubstitution4Eso(1, 0).ok).toBe(false);
    expect(checkSubstitution4Eso(1, 0).message).toMatch(/y = 3x − 10/);
    expect(checkSubstitution4Eso(2, -4).ok).toBe(false);
    expect(checkSubstitution4Eso(2, -4).message).toMatch(/16/);
  });

  it("validador puro A52: igualación en y = 2x − 1 e y = x + 3", () => {
    expect(checkEqualization4Eso(4, 7).ok).toBe(true);
    expect(checkEqualization4Eso(1, 2).ok).toBe(false);
    expect(checkEqualization4Eso(1, 2).message).toMatch(/no son iguales/);
    expect(checkEqualization4Eso(4, 2).ok).toBe(false);
    expect(checkEqualization4Eso(4, 2).message).toMatch(/coinciden en 7/);
  });

  it("las cuatro hojas de reto carecen de textbox y muestran corrección negativa inicial", () => {
    for (const [id, Lesson] of [
      ["n4a-49", A49],
      ["n4a-50", A50],
      ["n4a-51", A51],
      ["n4a-52", A52],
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

  it("las cuatro lecciones renderizan sus tres páginas de teoría sin errores", () => {
    for (const [id, Lesson] of [
      ["n4a-49", A49],
      ["n4a-50", A50],
      ["n4a-51", A51],
      ["n4a-52", A52],
    ] as const) {
      for (const p of [0, 1, 2]) {
        openAt(id, p);
        render(<Lesson />);
        expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
        cleanup();
      }
    }
  });

  it("A49, A50, A51 y A52 se resuelven manipulando los puntos arrastrables con teclado", () => {
    // A49: desde A(0, 1) -> (0, 5) y B(2, 2) -> (2, -1)
    openAt("n4a-49", 3);
    render(<A49 />);
    const handleA = screen.getByRole("button", { name: "Punto A" });
    const handleB = screen.getByRole("button", { name: "Punto B" });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(handleA, { key: "ArrowUp" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(handleB, { key: "ArrowDown" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();

    // A50: desde P(0, 0) -> (1, 3)
    openAt("n4a-50", 3);
    render(<A50 />);
    const handleP = screen.getByRole("button", { name: "Punto P solución del sistema" });
    fireEvent.keyDown(handleP, { key: "ArrowRight" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(handleP, { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();

    // A51: desde x = 1, y = 0 -> x = 3, y = -1
    openAt("n4a-51", 3);
    render(<A51 />);
    const x51 = screen.getByRole("button", { name: "Valor de x" });
    const y51 = screen.getByRole("button", { name: "Valor de y" });
    fireEvent.keyDown(x51, { key: "ArrowRight" });
    fireEvent.keyDown(x51, { key: "ArrowRight" });
    fireEvent.keyDown(y51, { key: "ArrowLeft" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();

    // A52: desde x = 1, y = 2 -> x = 4, y = 7
    openAt("n4a-52", 3);
    render(<A52 />);
    const x52 = screen.getByRole("button", { name: "Valor de x" });
    const y52 = screen.getByRole("button", { name: "Valor de y" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(x52, { key: "ArrowRight" });
    for (let i = 0; i < 5; i += 1) fireEvent.keyDown(y52, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});

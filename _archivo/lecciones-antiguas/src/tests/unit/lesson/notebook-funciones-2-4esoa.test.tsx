import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A61, {
  checkCrecimientoExtremos4,
} from "@/components/lesson/notebook/eso4a/A61FuncionCrecimiento";
import A62, {
  checkTendenciaPeriodicidad4,
} from "@/components/lesson/notebook/eso4a/A62FuncionTendencia";
import A63, {
  checkInterpretarGraficas4,
} from "@/components/lesson/notebook/eso4a/A63FuncionInterpretar";
import A64, {
  checkCiclistaRepaso4,
} from "@/components/lesson/notebook/eso4a/A64FuncionRepaso";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(
    notebookKey(`reading:${id}`),
    JSON.stringify({ page, visited: [page] }),
  );

describe("4.º ESO A · 08 Funciones y sus características (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema y sus gemelas de 4.º B abren su libreta", () => {
    expect(notebookTopicForLesson("funcion-crecimiento-extremos-4eso")).toBe("n4a-61");
    expect(notebookTopicForLesson("funcion-tendencia-periodicidad-4eso")).toBe("n4a-62");
    expect(notebookTopicForLesson("funcion-interpretar-graficas-4eso")).toBe("n4a-63");
    expect(notebookTopicForLesson("funcion-repaso-4eso")).toBe("n4a-64");
    expect(notebookTopicForLesson("funcion-crecimiento-extremos-4esob")).toBe("n4a-61");
    expect(notebookTopicForLesson("funcion-tendencia-periodicidad-4esob")).toBe("n4a-62");
    expect(notebookTopicForLesson("funcion-interpretar-graficas-4esob")).toBe("n4a-63");
    expect(notebookTopicForLesson("funcion-repaso-4esob")).toBe("n4a-64");
  });

  it("validadores puros de las cuatro lecciones", () => {
    expect(checkCrecimientoExtremos4(3, -3, 2, 2).ok).toBe(true);
    expect(checkCrecimientoExtremos4(1, -3, 2, 2).message).toMatch(
      /máximo relativo en \(−2, 3\)/,
    );
    expect(checkCrecimientoExtremos4(3, 0, 2, 2).message).toMatch(
      /mínimo relativo en \(0, −3\)/,
    );
    expect(checkCrecimientoExtremos4(3, -3, 4, 2).message).toMatch(
      /altura 2/,
    );
    expect(checkCrecimientoExtremos4(3, -3, 2, 0).message).toMatch(
      /constante en 2/,
    );

    expect(checkTendenciaPeriodicidad4(9, 4, 1, 4).ok).toBe(true);
    expect(checkTendenciaPeriodicidad4(5, 4, 1, 4).message).toMatch(
      /f\(2\) = 9/,
    );
    expect(checkTendenciaPeriodicidad4(9, 6, 1, 4).message).toMatch(
      /f\(4\) = 4/,
    );
    expect(checkTendenciaPeriodicidad4(9, 4, 3, 4).message).toMatch(
      /f\(6\) = 1/,
    );
    expect(checkTendenciaPeriodicidad4(9, 4, 1, 6).message).toMatch(
      /f\(0\) = 4/,
    );

    expect(checkInterpretarGraficas4(250, 500, 1000, 1500).ok).toBe(true);
    expect(checkInterpretarGraficas4(200, 500, 1000, 1500).message).toMatch(
      /250 m/,
    );
    expect(checkInterpretarGraficas4(250, 400, 1000, 1500).message).toMatch(
      /500 m/,
    );
    expect(checkInterpretarGraficas4(250, 500, 800, 1500).message).toMatch(
      /1 000 m/,
    );
    expect(checkInterpretarGraficas4(250, 500, 1000, 1200).message).toMatch(
      /\[0, 1 500\]/,
    );

    expect(checkCiclistaRepaso4(15, 15, 30, 30, 0).ok).toBe(true);
    expect(checkCiclistaRepaso4(10, 15, 30, 30, 0).message).toMatch(
      /15 km/,
    );
    expect(checkCiclistaRepaso4(15, 20, 30, 30, 0).message).toMatch(
      /mantiene en 15 km/,
    );
    expect(checkCiclistaRepaso4(15, 15, 25, 30, 0).message).toMatch(
      /30 km/,
    );
    expect(checkCiclistaRepaso4(15, 15, 30, 25, 0).message).toMatch(
      /sigue a 30 km/,
    );
    expect(checkCiclistaRepaso4(15, 15, 30, 30, 10).message).toMatch(
      /0 km/,
    );
  });

  it("las cuatro hojas de reto carecen de textbox y muestran corrección negativa inicial", () => {
    for (const [id, Lesson] of [
      ["n4a-61", A61],
      ["n4a-62", A62],
      ["n4a-63", A63],
      ["n4a-64", A64],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const checkBtn = screen.getByRole("button", {
        name: "Comprobar construcción",
      });
      expect(checkBtn).toBeInTheDocument();
      fireEvent.click(checkBtn);
      expect(screen.getByRole("status")).toHaveAttribute(
        "data-correct",
        "false",
      );
      cleanup();
    }
  });

  it("las cuatro lecciones renderizan sus tres páginas de teoría sin errores", () => {
    for (const [id, Lesson] of [
      ["n4a-61", A61],
      ["n4a-62", A62],
      ["n4a-63", A63],
      ["n4a-64", A64],
    ] as const) {
      for (const p of [0, 1, 2]) {
        openAt(id, p);
        render(<Lesson />);
        expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
        cleanup();
      }
    }
  });

  it("A61 y A62 se resuelven manipulando los puntos del gráfico con teclado", () => {
    openAt("n4a-61", 3);
    render(<A61 />);
    const hM2 = screen.getByRole("button", { name: "Altura en x = −2" });
    const h0 = screen.getByRole("button", { name: "Altura en x = 0" });
    const h2 = screen.getByRole("button", { name: "Altura en x = 2" });
    const h4 = screen.getByRole("button", { name: "Altura en x = 4" });
    // Desde y = 0, ArrowUp sube 1 unidad en y (coord SVG disminuye)
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(hM2, { key: "ArrowUp" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(h0, { key: "ArrowDown" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(h2, { key: "ArrowUp" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(h4, { key: "ArrowUp" });
    fireEvent.click(
      screen.getByRole("button", { name: "Comprobar construcción" }),
    );
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();

    openAt("n4a-62", 3);
    render(<A62 />);
    const p10 = screen.getByRole("button", { name: "Altura en x = 10" });
    const p12 = screen.getByRole("button", { name: "Altura en x = 12" });
    const p14 = screen.getByRole("button", { name: "Altura en x = 14" });
    const p16 = screen.getByRole("button", { name: "Altura en x = 16" });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(p10, { key: "ArrowUp" });
    fireEvent.keyDown(p12, { key: "ArrowDown" });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(p14, { key: "ArrowDown" });
    fireEvent.keyDown(p16, { key: "ArrowDown" });
    fireEvent.click(
      screen.getByRole("button", { name: "Comprobar construcción" }),
    );
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});

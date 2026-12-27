import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkFilaColumna, checkValorMedio } from "@/components/lesson/notebook/bach2/piloto2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["producto-matrices", "Pt163Producto", true],
  ["integral-definida-tfc", "Pt164Integral", true],
] as const;
const key = (i: number) => `n2b-${163 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bach y CCSS II; lecciones que abrían los pilotos", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkFilaColumna(2, 1).ok).toBe(true);
    expect(checkFilaColumna(1, 2).message).toMatch(/cambiadas/);
    expect(checkFilaColumna(0, 1).ok).toBe(false);
    expect(checkFilaColumna(1, 1).message).toMatch(/= 20/);
    expect(checkValorMedio(4).ok).toBe(true);
    expect(checkValorMedio(8).message).toMatch(/32/);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [i, [, file]] of LESSONS.entries()) {
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(key(i), page);
        render(<Lesson />);
        if (page < 3) fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        else {
          expect(screen.queryByRole("textbox")).toBeNull();
          expect(screen.queryByRole("spinbutton")).toBeNull();
          comprobar();
          expect(correct()).toBe("false");
        }
        cleanup();
      }
    }
  }, 60_000);

  it("muestra la dimensión de C después de comparar las dimensiones interiores", async () => {
    openAt(key(0), 1);
    const Lesson = await load("Pt163Producto");
    render(<Lesson />);
    const drawing = screen.getByRole("img", { name: "Dimensiones del producto de A por B" });
    const step = screen.getAllByRole("button", { name: /^Ir al paso/ });
    fireEvent.click(step[1]!);
    expect(drawing.textContent).toContain("3 columnas y 3 filas");
    expect(drawing.textContent).not.toContain("2 filas × 2 columnas");
    fireEvent.click(step[2]!);
    expect(drawing.textContent).toContain("2 filas × 2 columnas");
  });

  it("mantiene los factores visibles en ambos órdenes", async () => {
    openAt(key(0), 2);
    const Lesson = await load("Pt163Producto");
    render(<Lesson />);
    fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
    const drawing = screen.getByRole("img", { name: "Comparación de AB y BA" });
    const labels = Array.from(drawing.querySelectorAll("text"), (node) => node.textContent);
    expect(labels.filter((v) => v && /^[AB]+$/.test(v))).toEqual(["A", "B", "AB", "B", "A", "BA"]);
    expect(drawing.textContent).toContain("2×2");
    expect(drawing.textContent).toContain("3×3");
  });

  it("los retos se resuelven manipulando el dibujo", async () => {
    const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    const solve: Record<string, () => void> = {
      Pt163Producto: () => {
        tap("Fila 2 de A (elemento 21)");
        tap("Columna 1 de B (elemento 11)");
      },
      Pt164Integral: () => press("Altura del rectángulo", "ArrowLeft", 3),
    };
    for (const [i, [, file]] of LESSONS.entries()) {
      openAt(key(i), 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});

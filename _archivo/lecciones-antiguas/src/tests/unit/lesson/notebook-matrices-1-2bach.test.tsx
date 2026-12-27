import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkConmuta, checkEscalar, checkIndices, checkPotencia, checkTriangular } from "@/components/lesson/notebook/bach2/mat2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["concepto-matriz", "M01Concepto", "n2b-01"],
  ["tipos-matrices", "M02Tipos", "n2b-02"],
  ["suma-escalar", "M03Suma", "n2b-03"],
  ["propiedades-producto", "M05Propiedades", "n2b-05"],
  ["potencias-matrices", "M06Potencias", "n2b-06"],
] as const;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 01 Matrices (1, 2, 3, 5 y 6)", () => {
  it("cada lección y su gemela de CCSS II abren su libreta; el producto sigue en «matrices»", () => {
    LESSONS.forEach(([slug, , k]) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(k);
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(k);
    });
    expect(notebookTopicForLesson("producto-matrices-2bach")).toBe("n2b-163");
  });

  it("correcciones", () => {
    expect(checkIndices(["32", "13", "21"]).ok).toBe(true);
    expect(checkIndices(["31"]).message).toMatch(/Primero va la fila/);
    expect(checkTriangular(["21", "31", "32", "41", "42", "43"]).ok).toBe(true);
    expect(checkTriangular(["12"]).message).toMatch(/debajo/);
    expect(checkTriangular(["11"]).message).toMatch(/diagonal principal/);
    expect(checkEscalar(-2).ok).toBe(true);
    expect(checkEscalar(1).message).toMatch(/−1/);
    expect(checkConmuta(2, 2).ok).toBe(true);
    expect(checkConmuta(2, 1).ok).toBe(false);
    expect(checkPotencia(4).ok).toBe(true);
    expect(checkPotencia(2).message).toMatch(/180/);
    expect(checkPotencia(8)).toMatchObject({ ok: false, message: expect.stringMatching(/dos vueltas/) });
  });

  it("enseña primero el producto de matrices para calcular A² y A³", async () => {
    const Lesson = await load("M06Potencias");
    const { container } = render(<Lesson />);
    expect(screen.getByRole("heading", { name: "Calcular potencias con productos de matrices" })).toBeTruthy();

    const steps = screen.getAllByRole("button", { name: /^Ir al paso/ });
    fireEvent.click(steps[1]!);
    expect(container.querySelector(".nb-graph")?.textContent).toContain("1 · 1 + 2 · 3 = 7");

    fireEvent.click(steps[2]!);
    expect(container.querySelector(".nb-graph")?.textContent).toContain("1 · 7 + 2 · 15 = 37");
    fireEvent.click(screen.getByRole("button", { name: "Resultado, fila 2, columna 2" }));
    expect(container.querySelector(".nb-graph")?.textContent).toContain("3 · 10 + 4 · 22 = 118");
    expect(container.querySelector('.nb-formula annotation')?.textContent).toBe("A^2=A\\cdot A");
    expect(container.querySelectorAll('.nb-formula annotation')[1]?.textContent).toBe("A^3=A\\cdot A^2");
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [, file, k] of LESSONS) {
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(k, page);
        render(<Lesson />);
        if (page < 3) fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        else {
          if (file !== "M06Potencias") expect(screen.queryByRole("textbox")).toBeNull();
          expect(screen.queryByRole("spinbutton")).toBeNull();
          comprobar();
          expect(correct()).toBe("false");
        }
        cleanup();
      }
    }
  }, 60_000);

  it("permite explorar una casilla y cambiar k sin perder la selección", async () => {
    openAt("n2b-03", 3);
    const Lesson = await load("M03Suma");
    render(<Lesson />);
    tap("Resultado, fila 2, columna 2");
    expect(screen.getByText(/esta casilla siempre vale 2/)).toBeTruthy();
    tap("Resultado, fila 2, columna 1");
    tap("Elegir k igual a -2");
    expect(screen.getByText("−2 · (−1) + 3 = 5")).toBeTruthy();
    comprobar();
    tap("Resultado, fila 1, columna 2");
    expect(correct()).toBe("true");
    expect(screen.getByText("−2 · 2 + 0 = −4")).toBeTruthy();
  });

  it("actualiza las dos cuentas al modificar la diagonal de B", async () => {
    openAt("n2b-05", 3);
    const Lesson = await load("M05Propiedades");
    render(<Lesson />);
    const graph = screen.getByRole("group", { name: "Reto: producto que conmuta" });
    tap("Elegir a igual a -1");
    expect(graph.textContent).toContain("(−1) · 1 + 0 · 1 = −1");
    comprobar();
    expect(correct()).toBe("false");
    press("Elemento d", "ArrowLeft", 2);
    expect(graph.textContent).toContain("1 · 0 + 1 · (−1) = −1");
    comprobar();
    expect(correct()).toBe("true");
  });

  it("explora exponentes escritos con la matriz y un dibujo a escala fija", async () => {
    openAt("n2b-06", 3);
    const Lesson = await load("M06Potencias");
    const { container } = render(<Lesson />);
    const exponent = screen.getByRole("textbox", { name: "Exponente n" });
    const graph = screen.getByRole("group", { name: "Reto: potencias de un giro" });
    const matrix = () => container.querySelector(".nb-editable-power [aria-live] annotation")?.textContent;
    expect(exponent.closest("sup")?.parentElement?.classList.contains("nb-editable-power")).toBe(true);
    const flag = () => graph.querySelectorAll("polyline")[1]?.getAttribute("points");
    const edgeLength = () => {
      const [x0, y0, x1, y1] = flag()!.split(/[ ,]+/).map(Number);
      return Math.hypot(x1! - x0!, y1! - y0!);
    };
    const initialLength = edgeLength();

    fireEvent.change(exponent, { target: { value: "97" } });
    expect(matrix()).toBe("=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}");
    fireEvent.change(exponent, { target: { value: "50" } });
    expect(matrix()).toBe("=\\begin{pmatrix}-1&0\\\\0&-1\\end{pmatrix}");
    expect(edgeLength()).toBeCloseTo(initialLength);

    fireEvent.change(exponent, { target: { value: "4" } });
    expect(matrix()).toBe("=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}");
    comprobar();
    expect(correct()).toBe("true");
    expect(screen.getByRole("status").querySelectorAll("annotation")[1]?.textContent)
      .toBe("A^{50}=(A^4)^{12}\\cdot A^2=A^2=-I");

    fireEvent.change(exponent, { target: { value: "4.5" } });
    expect(exponent.getAttribute("aria-invalid")).toBe("true");
    expect(matrix()).toBe("=\\cdots");
    comprobar();
    expect(correct()).toBe("false");
  });

  it("los retos se resuelven manipulando el dibujo", async () => {
    const solve: Record<string, () => void> = {
      M01Concepto: () => ["Fila 1, columna 3", "Fila 2, columna 1", "Fila 3, columna 2"].forEach(tap),
      M02Tipos: () => ["21", "31", "32", "41", "42", "43"].forEach((c) => tap(`Fila ${c[0]}, columna ${c[1]}`)),
      M03Suma: () => press("Número k", "ArrowLeft", 3),
      M05Propiedades: () => press("Elemento a", "ArrowLeft", 1),
    };
    for (const [, file, k] of LESSONS) {
      if (file === "M06Potencias") continue;
      openAt(k, 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A77, { checkHiperbolaDesplazada4Eso } from "@/components/lesson/notebook/eso4a/A77InversaAplicaciones";
import A78, { checkRadical4Eso } from "@/components/lesson/notebook/eso4a/A78RadicalesFuncion";
import A79, { checkExponencial4Eso } from "@/components/lesson/notebook/eso4a/A79ExponencialFuncion";
import A80, { checkCrecimiento4Eso } from "@/components/lesson/notebook/eso4a/A80ExponencialCrecimiento";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 10 Otras funciones elementales (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema y sus gemelas de 4.º B abren su libreta", () => {
    expect(notebookTopicForLesson("inversa-aplicaciones-4eso")).toBe("n4a-77");
    expect(notebookTopicForLesson("radicales-funcion-4eso")).toBe("n4a-78");
    expect(notebookTopicForLesson("exponencial-funcion-4eso")).toBe("n4a-79");
    expect(notebookTopicForLesson("exponencial-crecimiento-4eso")).toBe("n4a-80");
    expect(notebookTopicForLesson("inversa-aplicaciones-4esob")).toBe("n4a-77");
    expect(notebookTopicForLesson("radicales-funcion-4esob")).toBe("n4a-78");
    expect(notebookTopicForLesson("exponencial-funcion-4esob")).toBe("n4a-79");
    expect(notebookTopicForLesson("exponencial-crecimiento-4esob")).toBe("n4a-80");
  });

  it("validador puro A77: hipérbola y = 4/(x − 2) + 1", () => {
    expect(checkHiperbolaDesplazada4Eso(2, 1, 3).ok).toBe(true);
    expect(checkHiperbolaDesplazada4Eso(-1, 1, 3).ok).toBe(false);
    expect(checkHiperbolaDesplazada4Eso(-1, 1, 3).message).toMatch(/x = 2/);
    expect(checkHiperbolaDesplazada4Eso(2, -1, 3).message).toMatch(/y = 1/);
    expect(checkHiperbolaDesplazada4Eso(2, 1, 5).message).toMatch(/3/);
  });

  it("validador puro A78: función radical y = √(x + 1) + 1", () => {
    expect(checkRadical4Eso(-1, 1, 3, 4).ok).toBe(true);
    expect(checkRadical4Eso(1, 1, 3, 4).ok).toBe(false);
    expect(checkRadical4Eso(1, 1, 3, 4).message).toMatch(/x = −1/);
    expect(checkRadical4Eso(-1, -1, 3, 4).message).toMatch(/1/);
    expect(checkRadical4Eso(-1, 1, 1, 4).message).toMatch(/3/);
    expect(checkRadical4Eso(-1, 1, 3, 2).message).toMatch(/4/);
  });

  it("validador puro A79: exponencial y = 2ˣ", () => {
    expect(checkExponencial4Eso(0.5, 1, 2, 8).ok).toBe(true);
    expect(checkExponencial4Eso(0.5, 1.5, 2, 8).ok).toBe(false);
    expect(checkExponencial4Eso(0.5, 1.5, 2, 8).message).toMatch(/A\(0, 1\)/);
    expect(checkExponencial4Eso(0.5, 1, 3, 8).message).toMatch(/\(1, 2\)/);
    expect(checkExponencial4Eso(1, 1, 2, 8).message).toMatch(/0,5/);
    expect(checkExponencial4Eso(0.5, 1, 2, 5).message).toMatch(/8/);
  });

  it("validador puro A80: crecimiento exponencial y = 8 · 1,5ˣ", () => {
    expect(checkCrecimiento4Eso(12, 18, 27, 3).ok).toBe(true);
    expect(checkCrecimiento4Eso(10, 18, 27, 3).ok).toBe(false);
    expect(checkCrecimiento4Eso(10, 18, 27, 3).message).toMatch(/12/);
    expect(checkCrecimiento4Eso(12, 14, 27, 3).message).toMatch(/18/);
    expect(checkCrecimiento4Eso(12, 18, 20, 3).message).toMatch(/27/);
    expect(checkCrecimiento4Eso(12, 18, 27, 2).message).toMatch(/x = 3/);
  });

  it("las cuatro hojas de reto no tienen textbox y suspenden la construcción inicial", () => {
    for (const [id, Lesson] of [
      ["n4a-77", A77],
      ["n4a-78", A78],
      ["n4a-79", A79],
      ["n4a-80", A80],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const btn = screen.getByRole("button", { name: "Comprobar construcción" });
      expect(btn).toBeInTheDocument();
      fireEvent.click(btn);
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("las cuatro lecciones renderizan sus tres páginas de teoría con nivel 4.º de ESO A", () => {
    for (const [id, Lesson] of [
      ["n4a-77", A77],
      ["n4a-78", A78],
      ["n4a-79", A79],
      ["n4a-80", A80],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
        expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        cleanup();
      }
    }
  });

  it("A77 se resuelve ajustando V(2, 0), H(0, 1) y P(4, 3) con teclado", () => {
    openAt("n4a-77", 3);
    render(<A77 />);
    const v = screen.getByRole("button", { name: "Asíntota vertical V" });
    const h = screen.getByRole("button", { name: "Asíntota horizontal H" });
    const p = screen.getByRole("button", { name: "Punto P en x = 4" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(v, { key: "ArrowRight" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(h, { key: "ArrowUp" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(p, { key: "ArrowDown" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A78 se resuelve ajustando A(−1, 1), P(3, 3) y Q(8, 4) con teclado", () => {
    openAt("n4a-78", 3);
    render(<A78 />);
    const a = screen.getByRole("button", { name: "Origen A de la función radical" });
    const p = screen.getByRole("button", { name: "Punto P en x = 3" });
    const q = screen.getByRole("button", { name: "Punto Q en x = 8" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(a, { key: "ArrowLeft" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(a, { key: "ArrowUp" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(p, { key: "ArrowUp" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(q, { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A79 se resuelve ajustando D(−1; 0,5), A(0, 1), B(1, 2) y C(3, 8) con teclado", () => {
    openAt("n4a-79", 3);
    render(<A79 />);
    const d = screen.getByRole("button", { name: "Punto D en x = −1" });
    const a = screen.getByRole("button", { name: "Punto A en x = 0" });
    const b = screen.getByRole("button", { name: "Punto B en x = 1" });
    const c = screen.getByRole("button", { name: "Punto C en x = 3" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(d, { key: "ArrowDown" });
    fireEvent.keyDown(a, { key: "ArrowDown" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(b, { key: "ArrowDown" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(c, { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A80 se resuelve ajustando P1, P2, P3 y T con teclado", () => {
    openAt("n4a-80", 3);
    render(<A80 />);
    const p1 = screen.getByRole("button", { name: "Punto P1 en x = 1" });
    const p2 = screen.getByRole("button", { name: "Punto P2 en x = 2" });
    const p3 = screen.getByRole("button", { name: "Punto P3 en x = 3" });
    const t = screen.getByRole("button", { name: "Año umbral T" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(p1, { key: "ArrowUp" });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(p2, { key: "ArrowUp" });
    for (let i = 0; i < 7; i += 1) fireEvent.keyDown(p3, { key: "ArrowUp" });
    fireEvent.keyDown(t, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});

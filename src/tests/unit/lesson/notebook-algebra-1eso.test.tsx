import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N37, { checkMachine } from "@/components/lesson/notebook/naturales-1eso/N37LetrasNumeros";
import N38, { checkDouble } from "@/components/lesson/notebook/naturales-1eso/N38Monomios";
import N39, { checkBox } from "@/components/lesson/notebook/naturales-1eso/N39Ecuaciones";
import N40 from "@/components/lesson/notebook/naturales-1eso/N40TecnicasEcuaciones";
import N41 from "@/components/lesson/notebook/naturales-1eso/N41PrimerGrado";
import N42, { checkConsecutive } from "@/components/lesson/notebook/naturales-1eso/N42ProblemasEcuaciones";
import { applyOp, eqText, solvedValue, type Eq } from "@/components/lesson/notebook/naturales-1eso/balanza";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Álgebra", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("algebra-letras-numeros")).toBe("n1e-37");
    expect(notebookTopicForLesson("algebra-expresiones-monomios")).toBe("n1e-38");
    expect(notebookTopicForLesson("algebra-ecuaciones")).toBe("n1e-39");
    expect(notebookTopicForLesson("algebra-tecnicas-ecuaciones")).toBe("n1e-40");
    expect(notebookTopicForLesson("algebra-resolucion-primer-grado")).toBe("n1e-41");
    expect(notebookTopicForLesson("algebra-problemas-ecuaciones")).toBe("n1e-42");
  });

  it("balanza: operaciones en los dos platos", () => {
    const e: Eq = { l: { x: 2, u: 3 }, r: { x: 0, u: 11 } };
    expect(eqText(e)).toBe("2x + 3 = 11");
    expect("error" in applyOp(e, "divide")).toBe(true);
    expect("error" in applyOp(e, "box")).toBe(true);
    let cur = e;
    for (let i = 0; i < 3; i++) {
      const r = applyOp(cur, "cube");
      if ("eq" in r) cur = r.eq;
    }
    expect(eqText(cur)).toBe("2x = 8");
    const d = applyOp(cur, "divide");
    expect("eq" in d && solvedValue(d.eq)).toBe(4);
  });

  it("retos de máquina, fichas, caja y consecutivos", () => {
    expect(checkMachine(7).ok).toBe(true);
    expect(checkMachine(5).message).toMatch(/13/);
    expect(checkDouble(2, 6).ok).toBe(true);
    expect(checkDouble(2, 3).message).toMatch(/no el 3/);
    expect(checkBox(6).ok).toBe(true);
    expect(checkBox(5).message).toMatch(/15/);
    expect(checkConsecutive(27).ok).toBe(true);
    expect(checkConsecutive(26).message).toMatch(/81/);
  });

  it("los retos de balanza se resuelven quitando piezas de los platos", () => {
    // Quitar una pieza: pulsar (sin arrastrar) equivale a sacarla del plato.
    const take = (name: string) => {
      const piece = screen.getAllByRole("button", { name })[0]!;
      fireEvent.pointerDown(piece, { pointerId: 1, clientX: 0, clientY: 0 });
      fireEvent.pointerUp(piece, { pointerId: 1, clientX: 0, clientY: 0 });
    };
    openAt("n1e-40", 3);
    render(<N40 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    // 2x + 3 = 11: quitar una pesa solo de un lado inclina la balanza y no deja repartir.
    take("Quitar una pesa del plato izquierdo");
    expect(screen.getByText(/se ha inclinado/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Repartir en grupos iguales" }));
    expect(screen.getByText(/está inclinada/)).toBeInTheDocument();
    take("Quitar una pesa del plato derecho");
    for (let i = 0; i < 2; i++) {
      take("Quitar una pesa del plato izquierdo");
      take("Quitar una pesa del plato derecho");
    }
    expect(screen.queryByText(/Conseguido/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Repartir en grupos iguales" }));
    expect(screen.getByText(/Conseguido: x = 4/)).toBeInTheDocument();
    cleanup();
    openAt("n1e-41", 3);
    render(<N41 />);
    // 4x + 1 = x + 10
    fireEvent.click(screen.getByRole("button", { name: "Repartir en grupos iguales" }));
    expect(screen.getByText(/Hay cajas en los dos platos/)).toBeInTheDocument();
    take("Quitar una caja del plato izquierdo");
    take("Quitar una caja del plato derecho");
    take("Quitar una pesa del plato izquierdo");
    take("Quitar una pesa del plato derecho");
    fireEvent.click(screen.getByRole("button", { name: "Repartir en grupos iguales" }));
    expect(screen.getByText(/Conseguido: x = 3/)).toBeInTheDocument();
    // Deshacer no existe una vez conseguido, pero sí «Empezar de nuevo».
    fireEvent.click(screen.getByRole("button", { name: "Empezar de nuevo" }));
    expect(screen.queryByText(/Conseguido/)).not.toBeInTheDocument();
  });

  it("los demás retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-37", N37],
      ["n1e-38", N38],
      ["n1e-39", N39],
      ["n1e-42", N42],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });
});

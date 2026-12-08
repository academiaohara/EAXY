import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N12, { checkOpposites } from "@/components/lesson/notebook/naturales-1eso/N12Enteros";
import N13, { checkJumps } from "@/components/lesson/notebook/naturales-1eso/N13SumaRestaEnteros";
import N14, { checkUnbracket } from "@/components/lesson/notebook/naturales-1eso/N14ParentesisEnteros";
import N15, { checkShare } from "@/components/lesson/notebook/naturales-1eso/N15MultDivEnteros";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Números enteros", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("numeros-enteros")).toBe("n1e-12");
    expect(notebookTopicForLesson("suma-resta-enteros")).toBe("n1e-13");
    expect(notebookTopicForLesson("parentesis-enteros")).toBe("n1e-14");
    expect(notebookTopicForLesson("multiplicacion-division-enteros")).toBe("n1e-15");
  });

  it("opuestos a 10 unidades", () => {
    expect(checkOpposites(-5, 5).ok).toBe(true);
    expect(checkOpposites(5, -5).ok).toBe(true);
    expect(checkOpposites(-3, 3).message).toMatch(/a 6 unidades/);
    expect(checkOpposites(-2, 8).message).toMatch(/no son opuestos/);
    expect(checkOpposites(-2, 7).ok).toBe(false);
  });

  it("saltos de −4 + 9 − 7", () => {
    expect(checkJumps([-4, 5, -2]).ok).toBe(true);
    expect(checkJumps([4, 13, 6]).message).toMatch(/salto 1/);
    expect(checkJumps([-4, 5, -12]).message).toMatch(/salto 3/);
  });

  it("quitar el paréntesis con − delante", () => {
    expect(checkUnbracket([true, true, true]).ok).toBe(true);
    expect(checkUnbracket([true, false, false]).message).toMatch(/error típico/);
    expect(checkUnbracket([false, false, false]).ok).toBe(false);
  });

  it("repartir −24 entre 4", () => {
    expect(checkShare(-6).ok).toBe(true);
    expect(checkShare(6).message).toMatch(/izquierda/);
    expect(checkShare(-5).message).toMatch(/no alcanzan/);
    expect(checkShare(-7).message).toMatch(/se pasan/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-12", N12],
      ["n1e-13", N13],
      ["n1e-15", N15],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-14", 3);
    render(<N14 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    for (const i of [1, 2, 3]) fireEvent.click(screen.getByRole("button", { name: `Cambiar el signo del término ${i}` }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido/)).toBeInTheDocument();
  });
});
